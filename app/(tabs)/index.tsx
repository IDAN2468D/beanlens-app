import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Coffee, Sparkles, ArrowRight, User as UserIcon, Timer, Globe, Zap, Search } from "lucide-react-native";
import Animated, { FadeInUp, FadeInRight, FadeInDown, FadeIn, ZoomIn } from "react-native-reanimated";
import { useRouter } from "expo-router";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useWelcome } from "../../src/hooks/useWelcome";
import { useCoffeeStore } from "../../src/store/coffeeStore";
import { ScanHistory } from "../../src/components/ScanHistory";

const MOOD_RECOMMENDATIONS: Record<string, { title: string, type: string, desc: string, icon: any }> = {
    tired: {
        title: "בוסט של אנרגיה",
        type: "Double Espresso",
        desc: "המנה המושלמת להתחלת היום או להתעוררות באמצע היום. חזק, מרוכז וקולע.",
        icon: <Zap size={22} color="#ECB176" />
    },
    energetic: {
        title: "רעננות טהורה",
        type: "Cold Brew / V60",
        desc: "קפה קליל בקלייה בהירה ידגיש את הטעמים הפירותיים והמרעננים שאתה אוהב.",
        icon: <Sparkles size={22} color="#ECB176" />
    },
    relaxed: {
        title: "רגע של רוגע",
        type: "Oat Milk Latte",
        desc: "חלב קטיפתי משתלב בצורה מושלמת עם פולי ערביקה עדינים לחוויה מרגיעה.",
        icon: <Coffee size={22} color="#ECB176" />
    },
    creative: {
        title: "השראה בכוס",
        type: "Aeropress Special",
        desc: "טכניקת חליטה ידנית שמוציאה את כל המורכבות והארומה מהפולים המיוחדים שלך.",
        icon: <Globe size={22} color="#ECB176" />
    },
    night: {
        title: "לילה שקט",
        type: "Decaf Flat White",
        desc: "כל הטעם העשיר של הקפה, בלי הקפאין שיפריע לך לישון. פינוק מושלם לערב.",
        icon: <Timer size={22} color="#ECB176" />
    }
};

function MoodRecommendation() {
    const selectedMood = useCoffeeStore(state => state.selectedMood);
    const router = useRouter();

    if (!selectedMood || !MOOD_RECOMMENDATIONS[selectedMood]) return null;
    const rec = MOOD_RECOMMENDATIONS[selectedMood];

    return (
        <Animated.View entering={FadeInUp.duration(600)} className="bg-white/[0.02] rounded-[32px] p-6 border-[1.5px] border-white/5 mb-8 overflow-hidden">
            <View className="flex-row-reverse items-center mb-5">
                <View className="ml-4 items-end">
                    <Text className="text-accent text-[10px] font-black tracking-widest mb-1 text-right">המלצת ה-AI להיום</Text>
                    <Text className="text-white text-lg font-black text-right">{rec.title}</Text>
                </View>
                <View className="w-12 h-12 rounded-2xl bg-accent/10 items-center justify-center">
                    {rec.icon}
                </View>
            </View>
            <View className="mb-6 items-end">
                <Text className="text-accent text-2xl font-black mb-2 text-right">{rec.type}</Text>
                <Text className="text-stone-400 text-sm text-right leading-5">{rec.desc}</Text>
            </View>
            <TouchableOpacity
                onPress={() => router.push('/timer')}
                className="bg-accent h-14 rounded-2xl flex-row-reverse items-center justify-center gap-3"
            >
                <ArrowRight size={18} color="#1C1917" strokeWidth={3} className="rotate-180" />
                <Text className="text-[#1C1917] text-base font-black">התחל להכין</Text>
            </TouchableOpacity>
        </Animated.View>
    );
}

function MoodItem({ emoji, label, mood }: { emoji: string, label: string, mood: string }) {
    const selectedMood = useCoffeeStore(state => state.selectedMood);
    const setSelectedMood = useCoffeeStore(state => state.setSelectedMood);
    const isSelected = selectedMood === mood;

    const handlePress = async () => {
        if (Platform.OS !== 'web') {
            const Haptics = await import('expo-haptics');
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        setSelectedMood(isSelected ? null : mood);
    };

    return (
        <TouchableOpacity onPress={handlePress} className="items-center w-[75px] gap-2.5" activeOpacity={0.8}>
            <View className={`w-[68px] h-[68px] rounded-3xl bg-white/[0.02] items-center justify-center border-[1.5px] border-white/[0.06] ${isSelected ? 'bg-accent/15 border-accent shadow-accent shadow-sm' : ''}`}>
                <Text className="text-[28px]">{emoji}</Text>
            </View>
            <Text className={`text-stone-500 text-[11px] font-extrabold text-center ${isSelected ? 'text-accent' : ''}`}>{label}</Text>
            {isSelected && <Animated.View entering={ZoomIn} className="w-1.5 h-1.5 rounded-full bg-accent mt-1" />}
        </TouchableOpacity>
    );
}

export default function WelcomeScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const {
        user,
        recentCaptures,
        handleResultSelect,
        navigateToScanner,
        navigateToHistory,
        navigateToProfile
    } = useWelcome();

    return (
        <View className="flex-1 bg-stone-950">
            <StatusBar style="light" />

            <LinearGradient
                colors={['#0C0A09', '#1C1917', '#0C0A09']}
                className="absolute inset-0"
            />

            <SafeAreaView className="flex-1">
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: insets.bottom + 100 }}
                >
                    {/* Header */}
                    <Animated.View entering={FadeInDown.duration(1000).springify()} className="flex-row justify-between items-center mb-7 pt-3">
                        <View className="flex-row-reverse items-center gap-3.5">
                            <TouchableOpacity onPress={navigateToProfile} activeOpacity={0.7} className="relative">
                                <View className="w-11 h-11 rounded-full bg-accent/5 border-[1.5px] border-accent/20 items-center justify-center">
                                    <UserIcon size={22} color="#ECB176" />
                                </View>
                                <View className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0C0A09]" />
                            </TouchableOpacity>
                            <View className="items-end">
                                <Text className="text-stone-500 text-[10px] font-black tracking-widest uppercase mb-0.5">היי, ברוך השב</Text>
                                <Text className="text-white text-2xl font-black">{user?.name?.split(' ')[0] || 'חובב קפה'}</Text>
                            </View>
                        </View>

                        <View className="flex-row items-center gap-3">
                            <TouchableOpacity activeOpacity={0.7} className="w-11 h-11">
                                <BlurView intensity={10} tint="light" className="w-full h-full rounded-2xl items-center justify-center bg-white/[0.03] border border-white/[0.05]">
                                    <Search size={18} color="#FFF" opacity={0.6} />
                                </BlurView>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={navigateToProfile} activeOpacity={0.7} className="w-11 h-11 relative">
                                <BlurView intensity={15} tint="light" className="w-full h-full rounded-2xl items-center justify-center bg-white/[0.03] border border-white/[0.05]">
                                    <Sparkles size={18} color="#ECB176" />
                                </BlurView>
                                <View className="absolute top-3 right-3 w-2 h-2 rounded-full bg-accent border-2 border-[#0C0A09]" />
                            </TouchableOpacity>
                        </View>
                    </Animated.View>

                    {/* Hero Scan Card */}
                    <Animated.View entering={FadeInUp.delay(300).duration(1000).springify()} className="mb-7">
                        <TouchableOpacity
                            activeOpacity={0.92}
                            onPress={navigateToScanner}
                            className="h-[110px] rounded-[30px] overflow-hidden shadow-accent shadow-md"
                        >
                            <LinearGradient
                                colors={['#ECB176', '#D9802E']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                className="absolute inset-0"
                            />
                            <View className="flex-1 flex-row-reverse items-center px-6">
                                <View className="w-14 h-14 rounded-[22px] bg-stone-900/15 items-center justify-center">
                                    <Search size={28} color="#1C1917" strokeWidth={2.5} />
                                </View>
                                <View className="flex-1 mr-5 items-end">
                                    <Text className="text-[#1C1917] text-xl font-black text-right">זהה את הקפה שלך</Text>
                                    <View className="flex-row-reverse items-center gap-1.5 mt-1">
                                        <Sparkles size={12} color="rgba(28,25,23,0.6)" />
                                        <Text className="text-[#1C1917]/60 text-xs font-extrabold text-right">ניתוח AI בלחיצת כפתור</Text>
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </Animated.View>

                    {/* Mood Bubbles */}
                    <View className="flex-row-reverse justify-between items-center mb-4">
                        <Text className="text-white text-lg font-black text-right">איך אתה מרגיש?</Text>
                    </View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ flexDirection: 'row-reverse', gap: 14, paddingBottom: 15 }}
                    >
                        <MoodItem emoji="😴" label="עייף" mood="tired" />
                        <MoodItem emoji="⚡" label="פעיל" mood="energetic" />
                        <MoodItem emoji="🧘" label="רגוע" mood="relaxed" />
                        <MoodItem emoji="💡" label="יצירתי" mood="creative" />
                        <MoodItem emoji="🌙" label="לילה" mood="night" />
                    </ScrollView>

                    <MoodRecommendation />

                    {/* Stats Slider */}
                    <View className="flex-row-reverse justify-between items-center mb-4">
                        <Text className="text-white text-lg font-black text-right">המרכז האישי</Text>
                    </View>
                    <View className="mb-9">
                        <BlurView intensity={20} tint="dark" className="flex-row-reverse py-6 rounded-[32px] border-[1.5px] border-white/[0.06] overflow-hidden">
                            <View className="flex-1 items-center gap-1.5">
                                <Coffee size={20} color="#ECB176" />
                                <Text className="text-stone-500 text-[10px] font-extrabold text-center">סריקות</Text>
                                <Text className="text-white text-xl font-black text-center">{user?.scans || 0}</Text>
                            </View>
                            <View className="w-[1.5px] h-3.5 bg-white/[0.04] self-center" />
                            <View className="flex-1 items-center gap-1.5">
                                <Sparkles size={20} color="#ECB176" />
                                <Text className="text-stone-500 text-[10px] font-extrabold text-center">דירוג AI</Text>
                                <Text className="text-white text-xl font-black text-center">Gold</Text>
                            </View>
                            <View className="w-[1.5px] h-3.5 bg-white/[0.04] self-center" />
                            <View className="flex-1 items-center gap-1.5">
                                <Globe size={20} color="#ECB176" />
                                <Text className="text-stone-500 text-[10px] font-extrabold text-center">מקורות</Text>
                                <Text className="text-white text-xl font-black text-center">12</Text>
                            </View>
                        </BlurView>
                    </View>

                    {/* Scan History */}
                    <ScanHistory
                        data={recentCaptures}
                        onItemPress={handleResultSelect}
                        onViewAll={navigateToHistory}
                    />

                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
