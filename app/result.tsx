import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions, Share, Platform } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import {
    ChevronRight,
    Share2,
    ArrowRight,
    Globe,
    Sparkles,
    Zap,
    Flame,
    Star,
    Coffee,
    ShieldCheck,
    Info,
    ChevronLeft
} from "lucide-react-native";
import Animated, {
    FadeInUp,
    FadeInDown,
    FadeIn,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    interpolate,
    useAnimatedScrollHandler
} from "react-native-reanimated";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import ViewShot from 'react-native-view-shot';

import { useAnalysis } from '../src/hooks/useAnalysis';
import { SpeechService } from '../src/services/speechService';
import { FlavorDNA } from '../src/components/features/FlavorDNA';

const { width, height } = Dimensions.get('window');

export default function ResultScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { scannedCoffee, handleRate, navigateToHome } = useAnalysis();
    const viewShotRef = useRef<any>(null);
    const scrollY = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler((event) => {
        scrollY.value = event.contentOffset.y;
    });

    const headerStyle = useAnimatedStyle(() => {
        return {
            opacity: interpolate(scrollY.value, [0, 100], [1, 0]),
            transform: [{ translateY: interpolate(scrollY.value, [0, 100], [0, -20]) }]
        };
    });

    const imageStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: interpolate(scrollY.value, [-100, 0, 300], [1.2, 1, 1.1]) },
                { translateY: interpolate(scrollY.value, [0, 300], [0, 50]) }
            ]
        };
    });

    if (!scannedCoffee) {
        return (
            <View className="flex-1 bg-stone-950 items-center justify-center">
                <Text className="text-white text-lg font-black italic">מעבד נתונים...</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-stone-950">
            <StatusBar style="light" />

            {/* Background Image Layer (The Hero) */}
            <Animated.View style={[imageStyle, { height: height * 0.45, width: '100%', position: 'absolute', top: 0 }]}>
                {scannedCoffee.imageUri ? (
                    <Image
                        source={{ uri: scannedCoffee.imageUri }}
                        className="w-full h-full"
                        contentFit="cover"
                        transition={1000}
                    />
                ) : (
                    <LinearGradient
                        colors={['#1C1917', '#0C0A09']}
                        className="w-full h-full items-center justify-center"
                    >
                        <Coffee size={120} color="#ECB176" strokeWidth={0.5} opacity={0.2} />
                    </LinearGradient>
                )}

                {/* HUD Decorative Grid Layer */}
                <View className="absolute inset-0 opacity-20 pointer-events-none">
                    <View className="flex-1 flex-row justify-between">
                        {[0, 1, 2, 3, 4, 5, 6].map(i => (
                            <View key={`v-${i}`} className="h-full w-px bg-white/10" />
                        ))}
                    </View>
                    <View className="absolute inset-0 justify-between">
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <View key={`h-${i}`} className="w-full h-px bg-white/10" />
                        ))}
                    </View>
                </View>

                <LinearGradient
                    colors={['transparent', 'rgba(12, 10, 9, 0.4)', '#0C0A09']}
                    className="absolute inset-0"
                />
            </Animated.View>

            {/* Floating Top Controls */}
            <SafeAreaView className="absolute top-0 left-0 right-0 z-50 pointer-events-none" edges={['top']}>
                <Animated.View style={headerStyle} className="px-6 flex-row-reverse justify-between items-center h-16 pointer-events-auto">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="w-12 h-12 rounded-2xl bg-black/40 items-center justify-center border border-white/10"
                    >
                        <ChevronRight color="white" size={24} />
                    </TouchableOpacity>

                    <BlurView intensity={30} tint="dark" className="px-4 py-2 rounded-2xl border border-accent/30 overflow-hidden flex-row-reverse items-center">
                        <ShieldCheck size={14} color="#ECB176" />
                        <Text className="text-accent font-black mr-2 text-[10px] uppercase tracking-widest">Verified Analysis</Text>
                    </BlurView>

                    <TouchableOpacity
                        onPress={navigateToHome}
                        className="w-12 h-12 rounded-2xl bg-black/40 items-center justify-center border border-white/10"
                    >
                        <ArrowRight color="white" size={24} className="rotate-180" />
                    </TouchableOpacity>
                </Animated.View>
            </SafeAreaView>

            <Animated.ScrollView
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingTop: height * 0.25, paddingBottom: 160 }}
            >
                <ViewShot ref={viewShotRef} options={{ format: 'jpg', quality: 0.9 }}>
                    <View>
                        {/* 1. Cinematic Title Overlay */}
                        <Animated.View entering={FadeIn.duration(1000)} className="px-6 -mt-10 mb-12 pointer-events-none">
                            <View className="flex-row-reverse items-center gap-2 mb-2">
                                <View className="w-1.5 h-5 bg-accent rounded-full shadow-lg shadow-accent" />
                                <Text
                                    style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                    className="text-accent text-[10px] font-black uppercase tracking-[3px]"
                                >
                                    הדגימה זוהתה
                                </Text>
                            </View>

                            <Text
                                style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                className="text-white text-4xl font-black leading-[44px] mb-4"
                            >
                                {scannedCoffee.brand}
                            </Text>

                            <View className="flex-row-reverse items-center bg-white/5 border border-white/10 self-end px-4 py-2 rounded-xl">
                                <Globe size={14} color="#ECB176" />
                                <Text
                                    style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                    className="text-white text-xs font-black mr-2"
                                >
                                    {scannedCoffee.originCountry || 'מקור לא ידוע'}
                                </Text>
                            </View>
                        </Animated.View>

                        {/* 2. Visual DNA Lab Section - Full Width */}
                        <Animated.View entering={FadeInUp.delay(200)} className="mb-12">
                            <View className="bg-white/5 border-y border-white/5 py-12 items-center relative">
                                <View className="absolute top-0 left-8 w-px h-full bg-white/5" />
                                <View className="absolute top-0 right-8 w-px h-full bg-white/5" />

                                <View className="flex-row-reverse justify-between items-center w-full px-8 mb-8">
                                    <View>
                                        <Text
                                            style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                            className="text-white text-xl font-black"
                                        >
                                            פרופיל טעמים
                                        </Text>
                                        <Text className="text-stone-600 text-[8px] font-black uppercase tracking-[2px] text-right">Aromatic Spectrum Scan</Text>
                                    </View>
                                    <View className="w-12 h-12 rounded-2xl bg-accent/15 items-center justify-center border border-accent/20">
                                        <Info size={20} color="#ECB176" />
                                    </View>
                                </View>

                                {scannedCoffee.intensities && (
                                    <FlavorDNA size={width - 120} intensities={scannedCoffee.intensities} />
                                )}
                            </View>
                        </Animated.View>

                        {/* 3. Expert Sensory Evaluation */}
                        <Animated.View entering={FadeInDown.delay(400)} className="px-6 mb-12">
                            <View className="flex-row-reverse items-center gap-5 mb-8">
                                <View className="w-14 h-14 bg-accent p-3.5 rounded-2xl items-center justify-center shadow-xl shadow-accent/40">
                                    <Zap size={24} color="#1C1917" strokeWidth={2.5} />
                                </View>
                                <View className="items-end">
                                    <Text
                                        style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                        className="text-white text-2xl font-black"
                                    >
                                        דוח סנסורי
                                    </Text>
                                    <Text className="text-stone-600 text-[9px] font-black uppercase tracking-[4px]">Expert Findings</Text>
                                </View>
                            </View>

                            <View className="relative pr-6">
                                <View className="absolute right-0 top-0 bottom-0 w-1 bg-accent/30 rounded-full" />
                                <Text
                                    style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                    className="text-stone-200 text-xl leading-8 font-medium italic"
                                >
                                    "{scannedCoffee.fullDescription}"
                                </Text>
                            </View>

                            <View className="flex-row-reverse flex-wrap gap-2 mt-6">
                                {(scannedCoffee.notes || "").split(',').map((note, i) => (
                                    note.trim() ? (
                                        <View key={i} className="bg-accent/10 border border-accent/20 px-3.5 py-1.5 rounded-lg">
                                            <Text
                                                style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                                className="text-accent text-[11px] font-black tracking-wide"
                                            >
                                                {note.trim()}
                                            </Text>
                                        </View>
                                    ) : null
                                ))}
                            </View>
                        </Animated.View>

                        {/* 4. Brewing Protocol - Professional Master Card */}
                        {scannedCoffee.recipe && (
                            <Animated.View entering={FadeInUp.delay(600)} className="mb-16 px-6">
                                <View className="bg-stone-900/40 border border-white/10 rounded-[40px] overflow-hidden">
                                    <BlurView intensity={20} tint="dark" className="p-8">
                                        {/* Header with Stamp */}
                                        <View className="flex-row-reverse justify-between items-start mb-10">
                                            <View>
                                                <Text
                                                    style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                                    className="text-white text-2xl font-black"
                                                >
                                                    מפרט חליטה מקצועי
                                                </Text>
                                                <View className="flex-row-reverse items-center gap-1.5 mt-1">
                                                    <View className="w-1.5 h-1.5 rounded-full bg-accent" />
                                                    <Text className="text-stone-500 text-[9px] font-black uppercase tracking-[3px]">Certified Protocol</Text>
                                                </View>
                                            </View>
                                            <View className="bg-accent/10 border border-accent/30 rotate-12 px-3 py-1 rounded-lg">
                                                <Text className="text-accent text-[8px] font-black">AI VERIFIED</Text>
                                            </View>
                                        </View>

                                        {/* The "Three Pod" Specifications Layout */}
                                        <View className="flex-row-reverse items-start justify-between mb-10">
                                            {/* Temperature Pod */}
                                            <View className="flex-1 items-center">
                                                <View className="bg-white/5 w-14 h-14 rounded-2xl items-center justify-center mb-3 border border-white/5">
                                                    <Flame size={24} color="#ECB176" strokeWidth={1.5} />
                                                </View>
                                                <Text className="text-white text-xl font-black">{scannedCoffee.recipe.temperature.replace('°C', '')}°C</Text>
                                                <Text
                                                    style={{ textAlign: 'center', writingDirection: 'rtl' }}
                                                    className="text-stone-500 text-[10px] font-black uppercase mt-1"
                                                >
                                                    טמפרטורה
                                                </Text>
                                            </View>

                                            {/* Central Vertical Divider */}
                                            <View className="w-px h-16 bg-white/10 mx-2" />

                                            {/* Ratio Pod */}
                                            <View className="flex-1 items-center">
                                                <View className="bg-white/5 w-14 h-14 rounded-2xl items-center justify-center mb-3 border border-white/5">
                                                    <Zap size={24} color="#ECB176" strokeWidth={1.5} />
                                                </View>
                                                <Text
                                                    style={{ textAlign: 'center' }}
                                                    className="text-white text-xl font-black leading-7"
                                                >
                                                    {scannedCoffee.recipe.ratio}
                                                </Text>
                                                <Text
                                                    style={{ textAlign: 'center', writingDirection: 'rtl' }}
                                                    className="text-stone-500 text-[10px] font-black uppercase mt-1"
                                                >
                                                    יחס חליטה
                                                </Text>
                                            </View>
                                        </View>

                                        {/* Expert Tip / Grind Size Bar */}
                                        <View className="bg-accent/5 border border-accent/10 p-4 rounded-2xl flex-row-reverse items-center justify-between mb-8">
                                            <View className="flex-row-reverse items-center gap-3">
                                                <Info size={16} color="#ECB176" />
                                                <Text
                                                    style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                                    className="text-accent text-[11px] font-black"
                                                >
                                                    המלצת טחינה: {scannedCoffee.recipe.grindSize || 'Medium-Fine'}
                                                </Text>
                                            </View>
                                            <ChevronLeft size={14} color="#ECB176" />
                                        </View>

                                        {/* Flavor Harmony / Pairing Section */}
                                        <View>
                                            <View className="flex-row-reverse items-center gap-2 mb-4">
                                                <View className="w-6 h-px bg-accent/30" />
                                                <Text className="text-stone-400 text-[10px] font-black uppercase tracking-[3px]">הרמוניית טעמים</Text>
                                            </View>

                                            <LinearGradient
                                                colors={['#262626', '#171717']}
                                                className="p-6 rounded-3xl border border-white/5"
                                            >
                                                <View className="flex-row-reverse gap-4">
                                                    <View className="bg-accent w-10 h-10 rounded-xl items-center justify-center">
                                                        <Star size={20} color="#1C1917" fill="#1C1917" />
                                                    </View>
                                                    <View className="flex-1">
                                                        <Text
                                                            style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                                            className="text-white text-lg font-bold leading-6"
                                                        >
                                                            {scannedCoffee.recipe.pairing}
                                                        </Text>
                                                    </View>
                                                </View>
                                            </LinearGradient>
                                        </View>
                                    </BlurView>

                                    {/* Bottom Technical Grid Decoration */}
                                    <View className="bg-accent h-1.5 flex-row">
                                        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
                                            <View key={i} className="flex-1 border-r border-black/10" />
                                        ))}
                                    </View>
                                </View>
                            </Animated.View>
                        )}

                        {/* Rating Component */}
                        <Animated.View entering={FadeInDown.delay(800)} className="mb-8 px-6">
                            <Text className="text-white text-base font-black text-right mb-4">דרג את החוויה</Text>
                            <View className="flex-row-reverse justify-between gap-2">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <TouchableOpacity
                                        key={s}
                                        onPress={() => handleRate(s)}
                                        className={`w-12 h-12 rounded-xl items-center justify-center border-2 ${s <= (scannedCoffee.rating || 0) ? 'bg-accent border-accent' : 'bg-white/5 border-white/10'}`}
                                    >
                                        <Star size={20} color={s <= (scannedCoffee.rating || 0) ? "#1C1917" : "#444"} fill={s <= (scannedCoffee.rating || 0) ? "#1C1917" : "transparent"} />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </Animated.View>
                    </View>
                </ViewShot>
            </Animated.ScrollView>

            {/* Bottom Floating Bar */}
            <View className="absolute bottom-10 left-6 right-6 z-50">
                <BlurView intensity={30} tint="dark" className="rounded-[32px] border border-white/10 overflow-hidden shadow-2xl">
                    <View className="flex-row-reverse p-3 gap-2">
                        <TouchableOpacity
                            onPress={() => SpeechService.speak(scannedCoffee.fullDescription)}
                            className="bg-accent h-16 rounded-[24px] flex-row-reverse items-center justify-center flex-1 gap-3"
                        >
                            <Sparkles size={20} color="#1C1917" />
                            <Text className="text-[#1C1917] text-base font-black">הקרא ניתוח AI</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            className="w-16 h-16 bg-white/10 rounded-[24px] items-center justify-center border border-white/10"
                        >
                            <Share2 size={24} color="white" />
                        </TouchableOpacity>
                    </View>
                </BlurView>
            </View>
        </View>
    );
}
