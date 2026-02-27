import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface CartItem {
    id: string;
    quantity: number;
}

interface ShopState {
    cart: CartItem[];
    addToCart: (productId: string) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
}

export const useShopStore = create<ShopState>()(
    persist(
        (set) => ({
            cart: [],
            addToCart: (productId) => set((state) => {
                const existing = state.cart.find(item => item.id === productId);
                if (existing) {
                    return {
                        cart: state.cart.map(item =>
                            item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
                        )
                    };
                }
                return { cart: [...state.cart, { id: productId, quantity: 1 }] };
            }),
            removeFromCart: (productId) => set((state) => ({
                cart: state.cart.filter(item => item.id !== productId)
            })),
            clearCart: () => set({ cart: [] }),
        }),
        {
            name: 'shop-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
