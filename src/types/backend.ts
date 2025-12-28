export type PromptConfig = Record<string, string>; // featureId -> valueId

export interface PromptEntity {
    id: string; // UUID
    createdAt: string; // ISO String
    config: PromptConfig;
    isFavorite: boolean;
}

export interface ImageEntity {
    id: string; // UUID
    url: string;
    batchId: string; // Grouping ID for 4/6 images
    promptId: string;
    profileId?: string;
    referenceImageIds: string[];
    createdAt: string;
    metadata: {
        resolution: string;
        style: string;
        // Add other technical metadata as needed
    };
    editCount: number; // Max 2
}

export interface ProfileEntity {
    id: string;
    name: string;
    avatarUrl: string; // Can be a local blob URL or placeholder
    identityImageIds: string[]; // Images defining this identity
    generatedImageIds: string[]; // History of images generated with this profile
    createdAt: string;
}

export interface UserAccount {
    credits: number;
    isPro: boolean;
    lifetimeGenerations: number;
}

// API Response Wrappers
export interface GenerateResponse {
    success: boolean;
    batchId?: string;
    images?: ImageEntity[];
    error?: string;
    remainingCredits?: number;
}
