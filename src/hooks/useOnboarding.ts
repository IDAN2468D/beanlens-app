import { useState, useRef, useEffect } from 'react';
import { ViewToken, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { useUserStore } from '../store/userStore';

export function useOnboarding(totalSlides: number) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollX = useSharedValue(0);
    const flatListRef = useRef<FlatList>(null);
    const router = useRouter();

    // Store
    const isAuthenticated = useUserStore(state => state.isAuthenticated);
    const completeOnboarding = useUserStore(state => state.completeOnboarding);

    // Animations
    const isFinalSlide = useSharedValue(0);

    useEffect(() => {
        isFinalSlide.value = withSpring(currentIndex === totalSlides - 1 ? 1 : 0);
    }, [currentIndex, totalSlides, isFinalSlide]);

    const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index || 0);
        }
    }).current;

    const handleComplete = (screen: 'login' | 'register' = 'login') => {
        completeOnboarding();
        if (isAuthenticated) {
            router.replace('/(tabs)');
        } else {
            router.replace(`/${screen}` as any);
        }
    };

    const handleNext = () => {
        if (currentIndex < totalSlides - 1) {
            flatListRef.current?.scrollToIndex({
                index: currentIndex + 1,
                animated: true,
            });
        } else {
            handleComplete('login');
        }
    };

    return {
        currentIndex,
        scrollX,
        flatListRef,
        isFinalSlide,
        onViewableItemsChanged,
        handleNext,
        handleComplete,
    };
}
