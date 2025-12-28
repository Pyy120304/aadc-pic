import { create } from 'zustand';

interface PromptState {
    // Map of featureId -> valueId
    selections: Record<string, string>;

    // Actions
    setSelection: (featureId: string, valueId: string) => void;
    clearSelection: (featureId: string) => void;
    resetAll: () => void;
}

export const usePromptStore = create<PromptState>((set) => ({
    selections: {},

    setSelection: (featureId, valueId) => set((state) => ({
        selections: {
            ...state.selections,
            [featureId]: valueId,
        }
    })),

    clearSelection: (featureId) => set((state) => {
        const newSelections = { ...state.selections };
        delete newSelections[featureId];
        return { selections: newSelections };
    }),

    resetAll: () => set({ selections: {} }),
}));
