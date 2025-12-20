import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const BLEND_FACTOR = 0.3;

export const useTasteProfile = create(
    persist(
        (set, get) => ({
            spiceTolerance: 50,
            vegAffinity: 50,
            budgetTier: 2,
            likedFoods: [],
            dislikedFoods: [],
            swipeCount: 0,
            onboardingComplete: false,
            animatingStats: {
                spice: false,
                veg: false,
                budget: false,
            },

            setOnboardingComplete: (value) => set({ onboardingComplete: value }),

            setInitialPreferences: (prefs) => set({
                spiceTolerance: prefs.spiceTolerance ?? 50,
                vegAffinity: prefs.vegAffinity ?? 50,
                budgetTier: prefs.budgetTier ?? 2,
                onboardingComplete: true,
            }),

            swipeRight: (food) => {
                const state = get();
                const newSwipeCount = state.swipeCount + 1;

                const newSpiceTolerance = Math.round(
                    state.spiceTolerance * (1 - BLEND_FACTOR) + food.spiceLevel * BLEND_FACTOR
                );

                const vegValue = food.isVeg ? 100 : 0;
                const newVegAffinity = Math.round(
                    state.vegAffinity * (1 - BLEND_FACTOR) + vegValue * BLEND_FACTOR
                );

                const tierValue = food.priceTier * 33.33;
                const newBudgetRaw = state.budgetTier * 33.33 * (1 - BLEND_FACTOR) + tierValue * BLEND_FACTOR;
                const newBudgetTier = Math.max(1, Math.min(3, Math.round(newBudgetRaw / 33.33)));

                set({
                    spiceTolerance: Math.max(0, Math.min(100, newSpiceTolerance)),
                    vegAffinity: Math.max(0, Math.min(100, newVegAffinity)),
                    budgetTier: newBudgetTier,
                    likedFoods: [...state.likedFoods, food],
                    swipeCount: newSwipeCount,
                    animatingStats: { spice: true, veg: true, budget: true },
                });

                setTimeout(() => {
                    set({ animatingStats: { spice: false, veg: false, budget: false } });
                }, 300);
            },

            swipeLeft: (food) => {
                const state = get();
                set({
                    dislikedFoods: [...state.dislikedFoods, food],
                    swipeCount: state.swipeCount + 1,
                });
            },

            resetProfile: () => set({
                spiceTolerance: 50,
                vegAffinity: 50,
                budgetTier: 2,
                likedFoods: [],
                dislikedFoods: [],
                swipeCount: 0,
                onboardingComplete: false,
                animatingStats: { spice: false, veg: false, budget: false },
            }),

            removeLikedFood: (foodId) => {
                const state = get();
                set({
                    likedFoods: state.likedFoods.filter(f => f.id !== foodId),
                });
            },
        }),
        {
            name: 'snackswipe-taste-profile',
            partialize: (state) => ({
                spiceTolerance: state.spiceTolerance,
                vegAffinity: state.vegAffinity,
                budgetTier: state.budgetTier,
                likedFoods: state.likedFoods,
                dislikedFoods: state.dislikedFoods,
                swipeCount: state.swipeCount,
                onboardingComplete: state.onboardingComplete,
            }),
        }
    )
);
