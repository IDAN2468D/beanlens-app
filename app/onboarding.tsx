import React from 'react';
import {
    View,
    Text,
    Dimensions,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Animated, {
    useAnimatedStyle,
    interpolate,
    interpolateColor,
    Extrapolate,
    SharedValue,
} from 'react-native-reanimated';
import { ArrowRight, Coffee, Scan, Bookmark } from 'lucide-react-native';
import { useOnboarding } from '../src/hooks/useOnboarding';

const { width } = Dimensions.get('window');

const SLIDES = [
    {
        id: '1',
        title: 'Discover Your Perfect Brew',
        subtitle: 'Your personal AI barista in your pocket.',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop',
        icon: <Coffee size={40} color="#A67B5B" />,
    },
    {
        id: '2',
        title: 'Scan & Identify',
        subtitle: 'Snap a photo of any bean or capsule, and our AI will reveal its flavor profile.',
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=1000&auto=format&fit=crop',
        icon: <Scan size={40} color="#A67B5B" />,
    },
    {
        id: '3',
        title: 'Build Your Collection',
        subtitle: 'Save your favorite roasts and track your tastings.',
        image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1000&auto=format&fit=crop',
        icon: <Bookmark size={40} color="#A67B5B" />,
    },
];

const OnboardingItem = ({ item }: { item: typeof SLIDES[0] }) => {
    return (
        <View className="flex-1 justify-end" style={{ width }}>
            <Image
                source={{ uri: item.image }}
                className="absolute inset-0 w-full h-full"
                contentFit="cover"
                transition={1000}
            />
            {/* Overlay */}
            <View className="absolute inset-0 bg-black/45" />

            <View className="p-8 pb-[25%]">
                <View className="w-20 h-20 rounded-full bg-[#A67B5B]/15 justify-center items-center mb-6 border border-[#A67B5B]/30">
                    {item.icon}
                </View>
                <Text className="text-[34px] font-black text-white mb-4 leading-10">{item.title}</Text>
                <Text className="text-lg text-white/70 leading-7">{item.subtitle}</Text>
            </View>
        </View>
    );
};

const Pagination = ({ scrollX }: { scrollX: SharedValue<number> }) => {
    return (
        <View className="flex-row items-center">
            {SLIDES.map((_, index) => {
                const dotStyle = useAnimatedStyle(() => {
                    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];

                    const dotWidth = interpolate(
                        scrollX.value,
                        inputRange,
                        [8, 24, 8],
                        Extrapolate.CLAMP
                    );

                    const opacity = interpolate(
                        scrollX.value,
                        inputRange,
                        [0.3, 1, 0.3],
                        Extrapolate.CLAMP
                    );

                    const backgroundColor = interpolateColor(
                        scrollX.value,
                        inputRange,
                        ['rgba(255, 255, 255, 0.3)', '#A67B5B', 'rgba(255, 255, 255, 0.3)']
                    );

                    return {
                        width: dotWidth,
                        opacity: opacity,
                        backgroundColor: backgroundColor,
                    };
                });

                return (
                    <Animated.View
                        key={index}
                        className="h-2 rounded-full mx-1"
                        style={dotStyle}
                    />
                );
            })}
        </View>
    );
};

export default function Onboarding() {
    const {
        currentIndex,
        scrollX,
        flatListRef,
        isFinalSlide,
        onViewableItemsChanged,
        handleNext,
        handleComplete,
    } = useOnboarding(SLIDES.length);

    const buttonStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: 1 + (isFinalSlide.value * 0.05) }],
        };
    });

    return (
        <View className="flex-1 bg-black">
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <Animated.FlatList
                ref={flatListRef as any}
                data={SLIDES}
                renderItem={({ item }) => <OnboardingItem item={item} />}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                keyExtractor={(item) => item.id}
                onScroll={(e) => {
                    scrollX.value = e.nativeEvent.contentOffset.x;
                }}
                scrollEventThrottle={16}
            />

            <SafeAreaView className="absolute inset-0 pointer-events-none justify-between">
                <View className="px-5 pt-2 flex-row justify-end pointer-events-auto">
                    <TouchableOpacity onPress={() => handleComplete('login')} className="p-2">
                        <Text className="text-white/60 text-base font-semibold">Skip</Text>
                    </TouchableOpacity>
                </View>

                <View className="px-8 pb-10 flex-row items-center justify-between pointer-events-auto w-full">
                    <Pagination scrollX={scrollX} />

                    <Animated.View style={buttonStyle}>
                        {currentIndex === SLIDES.length - 1 ? (
                            <View className="flex-row gap-3">
                                <TouchableOpacity
                                    onPress={() => handleComplete('login')}
                                    className="bg-transparent border border-white/30 px-6 py-3.5 rounded-full flex-row items-center justify-center min-w-[100px]"
                                    activeOpacity={0.8}
                                >
                                    <Text className="text-white text-lg font-bold">Sign In</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => handleComplete('register')}
                                    className="bg-[#A67B5B] px-8 py-3.5 rounded-full shadow-lg shadow-[#A67B5B]/30 flex-row items-center justify-center"
                                    activeOpacity={0.8}
                                >
                                    <Text className="text-white text-lg font-bold">Register</Text>
                                    <ArrowRight size={20} color="#fff" style={{ marginLeft: 8 }} />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <TouchableOpacity
                                onPress={handleNext}
                                className="bg-[#A67B5B] px-6 py-3.5 rounded-full flex-row items-center justify-center min-w-[100px]"
                                activeOpacity={0.8}
                            >
                                <Text className="text-white text-lg font-bold">Next</Text>
                                <ArrowRight size={20} color="#fff" style={{ marginLeft: 8 }} />
                            </TouchableOpacity>
                        )}
                    </Animated.View>
                </View>
            </SafeAreaView>
        </View>
    );
}

