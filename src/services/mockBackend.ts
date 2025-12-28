import { type ImageEntity, type ProfileEntity, type PromptEntity, type UserAccount, type GenerateResponse, type PromptConfig } from '../types/backend';
// import { PROMPT_FRAMES } from '../data/promptConfig';

// random uuid generator
const uuid = () => crypto.randomUUID();

const STORAGE_KEYS = {
    PROMPTS: 'aadc_prompts',
    IMAGES: 'aadc_images',
    PROFILES: 'aadc_profiles',
    ACCOUNT: 'aadc_account',
};

// Default Initial State
const INITIAL_ACCOUNT: UserAccount = {
    credits: 50, // Free tier start
    isPro: false,
    lifetimeGenerations: 0,
};

class MockBackendService {
    private getStorage<T>(key: string, defaultVal: T): T {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultVal;
        } catch {
            return defaultVal;
        }
    }

    private setStorage<T>(key: string, value: T): void {
        localStorage.setItem(key, JSON.stringify(value));
    }

    // --- Account Logic ---
    getAccount(): UserAccount {
        return this.getStorage(STORAGE_KEYS.ACCOUNT, INITIAL_ACCOUNT);
    }

    private updateAccount(update: Partial<UserAccount>) {
        const current = this.getAccount();
        this.setStorage(STORAGE_KEYS.ACCOUNT, { ...current, ...update });
    }

    // --- Prompt Logic ---
    savePrompt(config: PromptConfig): PromptEntity {
        const prompts = this.getStorage<PromptEntity[]>(STORAGE_KEYS.PROMPTS, []);

        // Check if identical prompt exists to avoid dups? 
        // Spec says "latest prompt", implying we just append new ones or just use the logic.
        // Let's create a new one for every generation request to track history accurately.

        const newPrompt: PromptEntity = {
            id: uuid(),
            createdAt: new Date().toISOString(),
            config,
            isFavorite: false,
        };

        this.setStorage(STORAGE_KEYS.PROMPTS, [newPrompt, ...prompts]);
        return newPrompt;
    }

    getPrompts(): PromptEntity[] {
        return this.getStorage<PromptEntity[]>(STORAGE_KEYS.PROMPTS, []);
    }

    toggleFavoritePrompt(id: string) {
        const prompts = this.getPrompts();
        const updated = prompts.map(p => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p);
        this.setStorage(STORAGE_KEYS.PROMPTS, updated);
    }

    deletePrompt(id: string) {
        const prompts = this.getPrompts();
        const updated = prompts.filter(p => p.id !== id);
        this.setStorage(STORAGE_KEYS.PROMPTS, updated);
    }

    // --- Image Logic ---
    getImages(): ImageEntity[] {
        return this.getStorage<ImageEntity[]>(STORAGE_KEYS.IMAGES, []);
    }

    calculateCost(batchSize: number, refCount: number): number {
        return (batchSize * 1) + (refCount * 2);
    }

    async generateImages(
        config: PromptConfig,
        batchSize: 1 | 4 | 6,
        refImageIds: string[] = [],
        profileId?: string
    ): Promise<GenerateResponse> {

        // 1. Validation
        // Check if required fields are present (basic check: do we have at least 5 selections?)
        if (Object.keys(config).length < 5) {
            return { success: false, error: "Prompt is too incomplete. Please select more options." };
        }

        // 2. Credit Calculation
        const totalCost = this.calculateCost(batchSize, refImageIds.length);

        const account = this.getAccount();
        if (account.credits < totalCost) {
            return { success: false, error: `Insufficient credits. Need ${totalCost}, have ${account.credits}.` };
        }

        // 3. Simulate Inference Delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // 4. Create Entities
        this.updateAccount({
            credits: account.credits - totalCost,
            lifetimeGenerations: account.lifetimeGenerations + batchSize
        });

        const prompt = this.savePrompt(config);
        const batchId = uuid();
        const newImages: ImageEntity[] = [];

        for (let i = 0; i < batchSize; i++) {
            // Generate a random color for the placeholder
            const randomColor = Math.floor(Math.random() * 16777215).toString(16);
            // const resolution = config['resolution'] || '1024x1024'; // Simplified mapping

            const image: ImageEntity = {
                id: uuid(),
                url: `https://placehold.co/600x600/${randomColor}/FFF?text=AI+${i + 1}`, // Placeholder service
                batchId,
                promptId: prompt.id,
                profileId,
                referenceImageIds: refImageIds,
                createdAt: new Date().toISOString(),
                metadata: {
                    resolution: '1024x1024', // Mock
                    style: config['style'] || 'Standard',
                },
                editCount: 0
            };
            newImages.push(image);
        }

        const currentImages = this.getImages();
        this.setStorage(STORAGE_KEYS.IMAGES, [...newImages, ...currentImages]);

        return {
            success: true,
            batchId,
            images: newImages,
            remainingCredits: account.credits - totalCost
        };
    }

    deleteBatch(batchId: string) {
        const images = this.getImages();
        const filtered = images.filter(img => img.batchId !== batchId);
        this.setStorage(STORAGE_KEYS.IMAGES, filtered);
    }

    deleteImage(id: string) {
        const images = this.getImages();
        const filtered = images.filter(img => img.id !== id);
        this.setStorage(STORAGE_KEYS.IMAGES, filtered);
    }

    // --- Profile Logic ---
    getProfiles(): ProfileEntity[] {
        return this.getStorage<ProfileEntity[]>(STORAGE_KEYS.PROFILES, []);
    }

    createProfile(identityImageUrls: string[], name?: string): ProfileEntity {
        if (identityImageUrls.length === 0) {
            throw new Error("Profile must have at least one identity image.");
        }

        const profiles = this.getProfiles();
        const newProfile: ProfileEntity = {
            id: uuid(),
            name: name || `profile_${profiles.length + 1}`,
            avatarUrl: identityImageUrls[0], // Use first image as avatar
            identityImageIds: identityImageUrls, // In a real app, these would be IDs after upload
            generatedImageIds: [],
            createdAt: new Date().toISOString()
        };
        this.setStorage(STORAGE_KEYS.PROFILES, [newProfile, ...profiles]);
        return newProfile;
    }

    updateProfile(id: string, updates: Partial<ProfileEntity>) {
        const profiles = this.getProfiles();
        const updated = profiles.map(p => p.id === id ? { ...p, ...updates } : p);
        this.setStorage(STORAGE_KEYS.PROFILES, updated);
    }

    deleteProfile(id: string) {
        const profiles = this.getProfiles();
        const filtered = profiles.filter(p => p.id !== id);
        this.setStorage(STORAGE_KEYS.PROFILES, filtered);
    }
}

export const mockBackend = new MockBackendService();
