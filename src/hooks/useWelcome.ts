import { useEffect } from 'react';
import { useUserStore } from '../store/userStore';
import { useCoffeeStore } from '../store/coffeeStore';
import { useRouter } from 'expo-router';

export const useWelcome = () => {
    const router = useRouter();
    const { user, fetchProfile } = useUserStore();
    const { history, fetchHistory, setScannedCoffee } = useCoffeeStore();

    useEffect(() => {
        fetchProfile();
        fetchHistory();
    }, []);

    const recentCaptures = history.slice(0, 5);

    const handleResultSelect = (item: any) => {
        setScannedCoffee(item);
        router.push('/result');
    };

    const navigateToScanner = () => router.push('/(tabs)/scanner');
    const navigateToHistory = () => router.push('/(tabs)/history');
    const navigateToProfile = () => router.push('/(tabs)/profile');

    return {
        user,
        history,
        recentCaptures,
        handleResultSelect,
        navigateToScanner,
        navigateToHistory,
        navigateToProfile
    };
};
