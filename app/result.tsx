import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Coffee, Star, Flame, Globe, Share2, Sparkles, Zap, Volume2, Square, GitCompare, MessageCircle } from 'lucide-react-native';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import FlavorDNA from '../src/components/features/FlavorDNA';
import { useAnalysis } from '../src/hooks/useAnalysis';
import { SpeechService } from '../src/services/speechService';
import { useCoffeeStore } from '../src/store/coffeeStore';
import { useRouter } from 'expo-router';
import ViewShot from 'react-native-view-shot';

const { width } = Dimensions.get('window');

export default function ResultScreen() {
    const {
        scannedCoffee,
        handleRate,
        handleShareSnap,
        navigateBack,
        navigateToScanner
    } = useAnalysis();

    const viewShotRef = React.useRef<ViewShot>(null);
    const { setCompareSlot } = useCoffeeStore();
    const router = useRouter();
    const [isSpeaking, setIsSpeaking] = React.useState(false);

    if (!scannedCoffee) {
        return (
            <View className="flex-1 bg-stone-950 items-center justify-center">
                <Text className="text-white text-lg font-black mb-4">לא נמצאו נתוני קפה</Text>
                <TouchableOpacity onPress={navigateBack} className="bg-accent px-6 py-3 rounded-2xl">
                    <Text className="text-[#1C1917] font-black">חזור לדף הבית</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const captureSnap = async () => {
        try {
            const uri = await viewShotRef.current?.capture?.();
            if (uri) {
                await handleShareSnap(uri);
            }
        } catch (error) {
            console.error("Capture Error:", error);
        }
    };

    const toggleSpeech = async () => {
        if (isSpeaking) {
            SpeechService.stop();
            setIsSpeaking(false);
        } else {
            setIsSpeaking(true);
            SpeechService.readCoffeeResult(
                scannedCoffee.brand,
                scannedCoffee.fullDescription,
                scannedCoffee.brewingGuide || ""
            );

            const checkInterval = setInterval(async () => {
                const speaking = await SpeechService.isSpeaking();
                if (!speaking) {
                    setIsSpeaking(false);
                    clearInterval(checkInterval);
                }
            }, 1000);
        }
    };

    return (
        <View className="flex-1 bg-stone-950">
            <StatusBar style="light" />
            <LinearGradient
                colors={['#0C0A09', '#1C1917', '#0C0A09']}
                className="absolute inset-0"
            />

            <SafeAreaView className="flex-1">
                {/* Header */}
                <View className="flex-row items-center justify-between px-6 py-4">
                    <TouchableOpacity
                        onPress={navigateBack}
                        className="w-11 h-11 bg-white/5 rounded-2xl border border-white/10 items-center justify-center"
                    >
                        <ChevronLeft color="white" size={24} className="rotate-180" />
                    </TouchableOpacity>

                    <Text className="text-white text-xl font-black text-right">ניתוח מקצועי</Text>

                    <View className="flex-row gap-3">
                        <TouchableOpacity
                            onPress={toggleSpeech}
                            className={`w-11 h-11 ${isSpeaking ? 'bg-accent' : 'bg-white/5'} rounded-2xl border border-white/10 items-center justify-center`}
                        >
                            {isSpeaking ? (
                                <Square color="#1C1917" size={18} fill="#1C1917" />
                            ) : (
                                <Volume2 color="white" size={18} />
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={captureSnap}
                            className="w-11 h-11 bg-accent/10 rounded-2xl border border-accent/20 items-center justify-center"
                        >
                            <Share2 color="#ECB176" size={18} />
                        </TouchableOpacity>
                    </View>
                </View>

                <ScrollView
                    className="flex-1"
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 160 }}
                >
                    <ViewShot ref={viewShotRef} options={{ format: 'jpg', quality: 0.9 }}>
                        <LinearGradient
                            colors={['#0C0A09', '#1C1917']}
                            className="rounded-[40px] p-5 mb-5 shadow-2xl"
                        >
                            {/* Visual Hero */}
                            <Animated.View entering={FadeInUp.duration(1000)} className="items-center py-10">
                                <View className="relative">
                                    <View className="bg-accent/15 p-10 rounded-[50px] border border-accent/20">
                                        <Coffee size={80} color="#ECB176" strokeWidth={1} />
                                    </View>
                                    <Animated.View
                                        entering={FadeInDown.delay(600)}
                                        className="absolute -bottom-2 -right-2 bg-accent p-3 rounded-full border-4 border-[#1C1917]"
                                    >
                                        <Sparkles size={20} color="#1C1917" />
                                    </Animated.View>
                                </View>
                                <Text className="text-white text-3xl font-black mt-8 text-center">{scannedCoffee.brand}</Text>
                                <View className="flex-row-reverse items-center mt-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                                    <Globe size={14} color="#ECB176" />
                                    <Text className="text-accent text-sm font-black mr-2 text-right">{scannedCoffee.originCountry}</Text>
                                </View>
                            </Animated.View>

                            {/* Visual Hero DNA */}
                            <Animated.View entering={FadeInUp.delay(300)} className="items-center mb-10 bg-stone-900/40 rounded-[48px] border border-white/5 py-10 relative overflow-hidden">
                                <View className="absolute top-0 right-0 p-6">
                                    <Sparkles size={16} color="rgba(236,177,118,0.2)" />
                                </View>

                                <Text className="text-stone-500 text-[10px] font-black uppercase tracking-[6px] mb-8 text-center ml-2">Flavor Vision DNA</Text>

                                <FlavorDNA
                                    intensities={scannedCoffee.intensities || {
                                        acidity: 5,
                                        body: 5,
                                        sweetness: 5,
                                        aroma: 5,
                                        bitterness: 5
                                    }}
                                    size={width - 48}
                                />

                                <View className="flex-row gap-8 mt-10">
                                    <View className="items-center">
                                        <Text className="text-white text-xs font-black">PREMIUM</Text>
                                        <Text className="text-stone-600 text-[8px] font-bold">ANALYTICS</Text>
                                    </View>
                                    <View className="w-[1px] h-6 bg-white/10" />
                                    <View className="items-center">
                                        <Text className="text-accent text-xs font-black">ACTIVE</Text>
                                        <Text className="text-stone-600 text-[8px] font-bold">DNA MODE</Text>
                                    </View>
                                </View>
                            </Animated.View>

                            {/* Main Description */}
                            <Animated.View entering={FadeInDown.delay(400)} className="rounded-[40px] border border-white/10 overflow-hidden mb-6 bg-stone-900/20">
                                <BlurView intensity={20} tint="dark" className="p-8">
                                    <View className="items-end mb-6">
                                        <View className="flex-row-reverse items-center mb-4 gap-3">
                                            <View className="bg-accent/20 p-2.5 rounded-2xl">
                                                <Zap size={18} color="#ECB176" />
                                            </View>
                                            <Text className="text-white text-xl font-black text-right">פרופיל טעמים</Text>
                                        </View>
                                        <Text className="text-stone-400 text-lg leading-7 text-right">
                                            {scannedCoffee.fullDescription}
                                        </Text>
                                    </View>

                                    {/* Taste Notes */}
                                    <View className="flex-row-reverse flex-wrap gap-2 mb-8 justify-start">
                                        {scannedCoffee.notes.split(',').map((note, i) => (
                                            <View key={i} className="bg-white/5 border border-white/10 px-4 py-2 rounded-2xl">
                                                <Text className="text-accent text-sm font-bold">{note.trim()}</Text>
                                            </View>
                                        ))}
                                    </View>

                                    {/* Rating */}
                                    <View className="border-t border-white/5 pt-8 items-center">
                                        <Text className="text-stone-500 text-[10px] font-black uppercase tracking-widest mb-5 text-right">דירוג חוויה</Text>
                                        <View className="flex-row gap-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <TouchableOpacity
                                                    key={star}
                                                    onPress={() => handleRate(star)}
                                                    activeOpacity={0.7}
                                                >
                                                    <Star
                                                        size={32}
                                                        color={star <= (scannedCoffee.rating || 0) ? "#ECB176" : "#262626"}
                                                        fill={star <= (scannedCoffee.rating || 0) ? "#ECB176" : "transparent"}
                                                    />
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    </View>
                                </BlurView>
                            </Animated.View>

                            {/* Brewing Guide */}
                            {scannedCoffee.brewingGuide && (
                                <Animated.View entering={FadeInDown.delay(600)} className="rounded-[32px] border border-accent/10 mb-6 overflow-hidden">
                                    <LinearGradient
                                        colors={['rgba(236,177,118,0.1)', 'rgba(236,177,118,0.02)']}
                                        className="p-7"
                                    >
                                        <View className="flex-row-reverse items-center justify-between mb-4">
                                            <Flame size={24} color="#ECB176" />
                                            <Text className="text-white text-lg font-black text-right">המלצת חליטה</Text>
                                        </View>
                                        <Text className="text-stone-300 text-base leading-6 text-right italic font-medium">
                                            "{scannedCoffee.brewingGuide}"
                                        </Text>
                                    </LinearGradient>
                                </Animated.View>
                            )}

                            {/* Recipe Section */}
                            {scannedCoffee.recipe && (
                                <Animated.View entering={FadeInDown.delay(700)} className="mb-6">
                                    <BlurView intensity={20} tint="dark" className="rounded-[32px] border border-white/5 p-8 overflow-hidden bg-stone-900/20">
                                        <View className="flex-row-reverse items-center justify-between mb-8">
                                            <View className="bg-accent/20 p-2.5 rounded-2xl">
                                                <Sparkles size={20} color="#ECB176" />
                                            </View>
                                            <Text className="text-white text-xl font-black text-right">הבריסטה האישי</Text>
                                        </View>

                                        <View className="flex-row-reverse justify-between mb-8">
                                            <View className="items-center flex-1">
                                                <Text className="text-accent text-xl font-black">{scannedCoffee.recipe.temperature}</Text>
                                                <Text className="text-stone-500 text-[10px] uppercase font-black mt-1 text-center">טמפרטורה</Text>
                                            </View>
                                            <View className="w-[1px] h-10 bg-white/10 mx-2" />
                                            <View className="items-center flex-1">
                                                <Text className="text-accent text-xl font-black">{scannedCoffee.recipe.ratio}</Text>
                                                <Text className="text-stone-500 text-[10px] uppercase font-black mt-1 text-center">יחס מים-קפה</Text>
                                            </View>
                                            <View className="w-[1px] h-10 bg-white/10 mx-2" />
                                            <View className="items-center flex-1">
                                                <Text className="text-accent text-sm font-black text-center" numberOfLines={1}>{scannedCoffee.recipe.grindSize}</Text>
                                                <Text className="text-stone-500 text-[10px] uppercase font-black mt-1 text-center">רמת טחינה</Text>
                                            </View>
                                        </View>

                                        <View className="bg-white/5 border border-white/10 rounded-2xl p-4 flex-row-reverse items-center gap-4">
                                            <View className="bg-accent/10 p-3 rounded-xl">
                                                <Star size={18} color="#ECB176" />
                                            </View>
                                            <View className="flex-1">
                                                <Text className="text-stone-500 text-[10px] font-black uppercase mb-1 text-right">התאמת קינוח</Text>
                                                <Text className="text-white text-sm font-black text-right">{scannedCoffee.recipe.pairing}</Text>
                                            </View>
                                        </View>
                                    </BlurView>
                                </Animated.View>
                            )}

                            {/* Action Buttons */}
                            <Animated.View entering={FadeInDown.delay(800)} className="mt-8 gap-4">
                                <View className="flex-row-reverse gap-3">
                                    <TouchableOpacity
                                        onPress={() => {
                                            setCompareSlot(null);
                                            router.push('/compare');
                                        }}
                                        className="flex-1 h-16 bg-blue-500/10 rounded-[24px] flex-row-reverse items-center justify-center gap-3 border border-blue-500/20"
                                    >
                                        <GitCompare color="#60A5FA" size={20} />
                                        <Text className="text-blue-400 font-black text-base">השוואה</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => router.push('/coffee-chat')}
                                        className="flex-1 h-16 bg-emerald-500/10 rounded-[24px] flex-row-reverse items-center justify-center gap-3 border border-emerald-500/20"
                                    >
                                        <MessageCircle color="#34D399" size={20} />
                                        <Text className="text-emerald-400 font-black text-base">שאל AI</Text>
                                    </TouchableOpacity>
                                </View>

                                <TouchableOpacity
                                    onPress={navigateToScanner}
                                    activeOpacity={0.9}
                                    className="rounded-[24px] overflow-hidden"
                                >
                                    <LinearGradient
                                        colors={['#ECB176', '#CC935B']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        className="h-16 items-center justify-center flex-row-reverse gap-3"
                                    >
                                        <Sparkles size={22} color="#1C1917" />
                                        <Text className="text-[#1C1917] text-xl font-black">סריקה חדשה</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </Animated.View>
                        </LinearGradient>
                    </ViewShot>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
