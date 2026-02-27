import { useState } from 'react';
import { useShopStore } from '../store/shopStore';
import { COFFEE_PRODUCTS } from '../types/shop';
import { useRouter } from 'expo-router';

export const useShop = () => {
    const router = useRouter();
    const { cart, addToCart } = useShopStore();
    const [category, setCategory] = useState<string>('all');

    const filteredProducts = category === 'all'
        ? COFFEE_PRODUCTS
        : COFFEE_PRODUCTS.filter(p => p.category === category);

    const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

    const navigateBack = () => router.back();

    return {
        filteredProducts,
        category,
        setCategory,
        cartCount,
        addToCart,
        navigateBack
    };
};
