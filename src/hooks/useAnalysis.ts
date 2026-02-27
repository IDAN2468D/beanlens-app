import { useCoffeeStore } from '../store/coffeeStore';
import { useRouter } from 'expo-router';
import { Share } from 'react-native';

export const useAnalysis = () => {
    const { scannedCoffee, updateHistoryItem } = useCoffeeStore();
    const router = useRouter();

    const handleRate = (rating: number) => {
        if (scannedCoffee) {
            updateHistoryItem(scannedCoffee.id, { rating });
        }
    };

    const handleShare = async () => {
        if (!scannedCoffee) return;
        try {
            const message = `☕ גיליתי קפה חדש ב-BeanLens!\n\nמותג: ${scannedCoffee.brand}\nטעמים: ${scannedCoffee.notes}\nמקור: ${scannedCoffee.originCountry}\n\nחוות דעת: ${scannedCoffee.fullDescription}\n\nהורידו את BeanLens וגלו גם אתם!`;
            await Share.share({ message });
        } catch (error) {
            console.error("Share Error:", error);
        }
    };

    const handleShareSnap = async (uri: string) => {
        try {
            const Sharing = await import('expo-sharing');
            if (await Sharing.isAvailableAsync()) {
                await Sharing.shareAsync(uri);
            }
        } catch (error) {
            console.error("Share Snap Error:", error);
        }
    };

    const navigateBack = () => router.back();
    const navigateToHome = () => router.replace('/(tabs)');
    const navigateToScanner = () => router.replace('/(tabs)/scanner');

    return {
        scannedCoffee,
        handleRate,
        handleShare,
        handleShareSnap,
        navigateBack,
        navigateToHome,
        navigateToScanner
    };
};
