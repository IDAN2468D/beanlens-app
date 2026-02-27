import { useEffect } from 'react';
import { useCoffeeStore } from '../store/coffeeStore';
import { useRouter } from 'expo-router';

export const useHistory = () => {
    const router = useRouter();
    const { fetchHistory, history } = useCoffeeStore();

    useEffect(() => {
        fetchHistory();
    }, []);

    const navigateBack = () => router.back();
    const navigateToScanner = () => router.push('/(tabs)/scanner');

    return {
        history,
        navigateBack,
        navigateToScanner
    };
};
