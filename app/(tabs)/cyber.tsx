import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { Bot, ExternalLink, Zap, ShieldCheck, Activity, Target, Cpu, HardDrive, Award, DollarSign } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as WebBrowser from 'expo-web-browser';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeIn, FadeInDown, useAnimatedStyle, useSharedValue, withRepeat, withTiming, withSequence } from 'react-native-reanimated';
import { useCoffeeStore } from '../../src/store/coffeeStore';

const CYBER_BARISTA_URL = 'https://coffee-ai-app.onrender.com/';

export default function CyberBaristaScreen() {
    const { getDailyCaffeine, getUserLevel, history } = useCoffeeStore();
    const caffeine = getDailyCaffeine();
    const levelInfo = getUserLevel();

    const totalSavings = history.length * 15;

    const pulse = useSharedValue(1);
    useEffect(() => {
        pulse.value = withRepeat(
            withSequence(
                withTiming(1.1, { duration: 1500 }),
                withTiming(1, { duration: 1500 })
            ),
            -1,
            true
        );
    }, []);

    const coreStyle = useAnimatedStyle(() => ({
        transform: [{ scale: pulse.value }],
        opacity: 0.8 + (pulse.value - 1) * 2
    }));

    const openCyberBarista = async () => {
        await WebBrowser.openBrowserAsync(CYBER_BARISTA_URL);
    };

    return (
        <View className="flex-1 bg-stone-950">
            <StatusBar style="light" />

            <View className="absolute inset-0">
                <LinearGradient
                    colors={['#0C0A09', '#1C1917', '#0C0A09']}
                    className="flex-1"
                />
            </View>

            <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
                {/* Header */}
                <Animated.View entering={FadeInDown.delay(100)} className="mt-14 flex-row justify-between items-center mb-8">
                    <BlurView intensity={20} tint="dark" className="flex-row items-center px-3 py-1.5 rounded-lg border border-green-500/20 bg-green-500/5 overflow-hidden">
                        <View className="w-1 h-1 rounded-full bg-green-500 mr-2" />
                        <Text className="text-green-500 text-[9px] font-bold tracking-widest uppercase">BEANS_OS v2.5 פעיל</Text>
                    </BlurView>
                    <View className="flex-row items-center">
                        <Cpu size={14} color="#ECB176" className="mr-2" />
                        <Text className="text-white/30 text-[10px] font-black tracking-widest uppercase">ליבת AI</Text>
                    </View>
                </Animated.View>

                {/* Hero Section */}
                <Animated.View entering={FadeIn.delay(300)} className="items-center mb-10">
                    <View className="w-32 h-32 items-center justify-center mb-5">
                        <Animated.View
                            style={coreStyle}
                            className="absolute w-28 h-28 rounded-full bg-accent/15 border border-accent/30"
                        />
                        <BlurView intensity={20} tint="dark" className="w-24 h-24 rounded-full overflow-hidden border border-white/10 items-center justify-center">
                            <LinearGradient
                                colors={['#ECB176', '#D9802E']}
                                className="w-20 h-20 rounded-full items-center justify-center"
                            >
                                <Bot size={44} color="#1C1917" strokeWidth={1.5} />
                            </LinearGradient>
                        </BlurView>
                    </View>
                    <Text className="text-white text-3xl font-black tracking-tighter text-center">סייבר בריסטה</Text>
                    <View className="w-10 h-0.5 bg-accent mt-2 rounded-full" />
                </Animated.View>

                {/* Stats Grid */}
                <View className="gap-3">
                    {/* Caffeine Meter */}
                    <Animated.View entering={FadeInDown.delay(400)} className="w-full rounded-3xl border border-white/5 overflow-hidden">
                        <BlurView intensity={20} tint="dark" className="p-5">
                            <View className="flex-row items-center mb-4 gap-2.5">
                                <Activity size={18} color="#ECB176" />
                                <Text className="text-white/40 text-[10px] font-black tracking-widest uppercase">מהירות_קפאין</Text>
                            </View>
                            <View className="gap-2.5">
                                <View className="flex-row items-baseline justify-end gap-1.5">
                                    <Text className="text-white text-2xl font-black">{caffeine.amount}mg</Text>
                                    <Text className="text-white/30 text-[10px] font-bold">/ מגבלה {caffeine.limit}mg</Text>
                                </View>
                                <View className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                    <View
                                        className="h-full rounded-full"
                                        style={{
                                            width: `${caffeine.percentage}%`,
                                            backgroundColor: caffeine.percentage > 80 ? '#ef4444' : '#ECB176'
                                        }}
                                    />
                                </View>
                            </View>
                        </BlurView>
                    </Animated.View>

                    {/* Small Stats */}
                    <View className="flex-row gap-3">
                        <Animated.View entering={FadeInDown.delay(500)} className="flex-1 rounded-3xl border border-white/5 overflow-hidden">
                            <BlurView intensity={15} tint="dark" className="p-5">
                                <Award size={18} color="#60A5FA" />
                                <Text className="text-white/30 text-[9px] font-black mt-3 text-right">דרגת.בריסטה</Text>
                                <Text className="text-white text-xl font-black text-right my-0.5">L{levelInfo.level}</Text>
                                <Text className="text-white/30 text-[9px] font-bold text-right">{levelInfo.title}</Text>
                            </BlurView>
                        </Animated.View>

                        <Animated.View entering={FadeInDown.delay(600)} className="flex-1 rounded-3xl border border-white/5 overflow-hidden">
                            <BlurView intensity={15} tint="dark" className="p-5">
                                <Target size={18} color="#34D399" />
                                <Text className="text-white/30 text-[9px] font-black mt-3 text-right">סריקות.סה"כ</Text>
                                <Text className="text-white text-xl font-black text-right my-0.5">{history.length}</Text>
                                <Text className="text-white/30 text-[9px] font-bold text-right">התאמות_נוירונים</Text>
                            </BlurView>
                        </Animated.View>
                    </View>

                    {/* Savings Card */}
                    <Animated.View entering={FadeInDown.delay(700)} className="w-full rounded-3xl border border-white/5 overflow-hidden">
                        <BlurView intensity={20} tint="dark" className="p-5">
                            <View className="flex-row items-center justify-between mb-4">
                                <View className="flex-row items-center gap-2.5">
                                    <DollarSign size={18} color="#FACC15" />
                                    <Text className="text-white/40 text-[10px] font-black tracking-widest uppercase">רווח_נחסך</Text>
                                </View>
                                <HardDrive size={14} color="rgba(255,255,255,0.2)" />
                            </View>
                            <View className="flex-row-reverse items-baseline justify-start gap-1">
                                <Text className="text-yellow-400 text-lg font-bold">₪</Text>
                                <Text className="text-white text-3xl font-black">{totalSavings}</Text>
                                <Text className="text-white/30 text-[10px] font-bold ml-auto">מניעת הוצאות צד ג'</Text>
                            </View>
                        </BlurView>
                    </Animated.View>
                </View>

                {/* System Logs */}
                <Animated.View entering={FadeInDown.delay(800)} className="mt-10 mb-5">
                    <Text className="text-white/30 text-[10px] font-black tracking-widest mb-4 text-right">לוג סריקות אחרון</Text>
                    <View className="bg-white/[0.02] rounded-2xl p-4 border border-white/5">
                        {history.slice(0, 3).map((item, index) => (
                            <View key={item.id} className="flex-row-reverse items-center py-2.5 border-b border-white/5">
                                <View className="w-1.5 h-1.5 rounded-full bg-accent ml-3" />
                                <Text className="text-white/60 text-[11px] flex-1 text-right">
                                    סריקה מוצלחת: {item.brand} | דירוג: {item.rating || 'N/A'}
                                </Text>
                                <Text className="text-white/20 text-[10px] font-mono">{new Date(item.timestamp).toLocaleTimeString('he-IL')}</Text>
                            </View>
                        ))}
                    </View>
                </Animated.View>

                {/* Redesigned Launch Button */}
                <Animated.View entering={FadeInDown.delay(900)} className="mt-7 mb-10 items-center">
                    <TouchableOpacity
                        onPress={openCyberBarista}
                        activeOpacity={0.8}
                        className="w-full group"
                    >
                        <View className="relative h-20 w-full rounded-[32px] overflow-hidden border border-accent/30 bg-stone-900/40">
                            {/* Inner Background Glow */}
                            <LinearGradient
                                colors={['rgba(236,177,118,0.05)', 'rgba(236,177,118,0)']}
                                className="absolute inset-0"
                            />

                            <View className="flex-1 flex-row items-center justify-center px-8">
                                <View className="flex-1 items-end mr-4">
                                    <View className="flex-row items-center gap-2 mb-1">
                                        <Text className="text-accent text-[10px] font-black tracking-wider uppercase">מערכת ענן פעילה</Text>
                                        <View className="w-1 h-1 rounded-full bg-accent animate-pulse" />
                                    </View>
                                    <Text className="text-white text-lg font-black tracking-tighter">שיגור ממשק CLODE_AI</Text>
                                </View>

                                <View className="w-12 h-12 bg-accent rounded-2xl items-center justify-center shadow-lg shadow-accent/50">
                                    <Bot size={24} color="#1C1917" strokeWidth={2} />
                                </View>
                            </View>

                            {/* Decorative Elements */}
                            <View className="absolute bottom-0 left-0 w-full h-[1px] bg-accent/20" />
                            <View className="absolute top-4 left-4">
                                <Zap size={10} color="rgba(236,177,118,0.3)" />
                            </View>
                        </View>
                    </TouchableOpacity>

                    <View className="flex-row items-center mt-5 gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                        <ShieldCheck size={12} color="#22C55E" />
                        <Text className="text-white/30 text-[9px] font-bold tracking-widest uppercase">פרוטוקול ענן מאובטח v3.0</Text>
                    </View>
                </Animated.View>

                <View className="items-center py-5">
                    <Text className="text-white/10 text-[8px] font-bold tracking-widest uppercase">BEANS_OS // בבעלות BEANLENS INC.</Text>
                </View>

                <View className="h-24" />
            </ScrollView>
        </View>
    );
}
