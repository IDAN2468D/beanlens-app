import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Trophy, Map, Star, Globe, Clock, Coffee } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useCoffeeStore } from '../src/store/coffeeStore';

const BADGES = [
    { id: 'first-sip', name: 'לגימה ראשונה', description: 'סרקת את כוס הקפה הראשונה שלך', icon: Coffee, color: '#A67B5B' },
    { id: 'enthusiast', name: 'חובב מושבע', description: 'סרקת 5 סוגי קפה שונים', icon: Star, color: '#ECB176' },
    { id: 'africa-explorer', name: 'חוקר אפריקה', description: 'גילית פולים מיבשת אפריקה', icon: Map, color: '#E97451' },
    { id: 'south-america-pioneer', name: 'חלוץ דרום אמריקה', description: 'טעמת קפה מדרום אמריקה', icon: Globe, color: '#4F7942' },
    { id: 'asia-master', name: 'מאסטר אסיה', description: 'חקרת את טעמי אסיה', icon: Trophy, color: '#FFD700' },
    { id: 'night-owl', name: 'ציפור לילה', description: 'סרקת קפה בשעות הלילה המאוחרות', icon: Clock, color: '#6F8FAF' },
];

export default function PassportScreen() {
    const router = useRouter();
    const { earnedBadges, history, getUserLevel } = useCoffeeStore();
    const levelInfo = getUserLevel();

    const badgeProgress = (earnedBadges.length / BADGES.length) * 100;

    return (
        <View className="flex-1 bg-stone-950">
            <LinearGradient
                colors={['#1C1917', '#0C0A09']}
                className="absolute inset-0"
            />

            <SafeAreaView className="flex-1">
                {/* Header */}
                <View className="flex-row items-center justify-between px-6 py-4">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 items-center justify-center"
                    >
                        <ChevronLeft color="white" size={24} />
                    </TouchableOpacity>
                    <Text className="text-white text-xl font-black">דרכון קפה דיגיטלי</Text>
                    <View className="w-12" />
                </View>

                <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6">
                    {/* Career Card */}
                    <Animated.View entering={FadeInUp.delay(200)} className="mb-10">
                        <BlurView intensity={20} tint="dark" className="p-8 rounded-[40px] border border-[#ECB176]/20 bg-[#ECB176]/5 overflow-hidden">
                            <View className="flex-row items-center justify-between mb-6">
                                <View>
                                    <Text className="text-[#ECB176] font-bold uppercase tracking-widest text-[10px] mb-1">XP: {levelInfo.xp} / {levelInfo.nextLevelXp}</Text>
                                    <Text className="text-white text-3xl font-black">{levelInfo.title}</Text>
                                    <View className="flex-row items-center mt-1">
                                        <View className="bg-[#ECB176] px-2 py-0.5 rounded-md mr-2">
                                            <Text className="text-[#1C1917] text-[10px] font-black">LEVEL {levelInfo.level}</Text>
                                        </View>
                                        <Text className="text-stone-500 text-[10px] font-bold">BARISTA CAREER</Text>
                                    </View>
                                </View>
                                <View className="w-16 h-16 bg-[#ECB176]/20 rounded-2xl items-center justify-center border border-[#ECB176]/30">
                                    <Trophy color="#ECB176" size={32} />
                                </View>
                            </View>

                            <View className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <Animated.View
                                    className="h-full bg-[#ECB176]"
                                    style={{ width: `${levelInfo.progress}%` }}
                                />
                            </View>

                            <View className="flex-row justify-between mt-4">
                                <Text className="text-stone-400 text-xs text-right">סרקת {history.length} כוסות קפה</Text>
                                <Text className="text-stone-400 text-xs text-right">{earnedBadges.length} הישגים</Text>
                            </View>
                        </BlurView>
                    </Animated.View>

                    {/* Badges Grid */}
                    <View className="flex-row flex-wrap justify-between">
                        {BADGES.map((badge, index) => {
                            const isEarned = earnedBadges.includes(badge.id);
                            const Icon = badge.icon;

                            return (
                                <Animated.View
                                    key={badge.id}
                                    entering={FadeInUp.delay(300 + index * 100)}
                                    className="w-[48%] mb-6"
                                >
                                    <BlurView
                                        intensity={isEarned ? 40 : 10}
                                        tint="dark"
                                        className={`p-6 rounded-[32px] items-center justify-center border ${isEarned ? 'border-[#ECB176]/40 bg-[#ECB176]/5' : 'border-white/5 bg-white/5'}`}
                                    >
                                        <View
                                            className={`w-16 h-16 rounded-full items-center justify-center mb-4 ${isEarned ? '' : 'opacity-20 grey-scale'}`}
                                            style={{ backgroundColor: isEarned ? `${badge.color}20` : '#333' }}
                                        >
                                            <Icon color={isEarned ? badge.color : '#666'} size={32} />
                                        </View>
                                        <Text className={`font-black text-center mb-1 ${isEarned ? 'text-white' : 'text-stone-600'}`}>{badge.name}</Text>
                                        <Text className="text-[10px] text-stone-500 text-center leading-3">{badge.description}</Text>

                                        {!isEarned && (
                                            <View className="absolute top-4 right-4 bg-black/40 rounded-full p-1">
                                                <Clock size={10} color="#666" />
                                            </View>
                                        )}
                                    </BlurView>
                                </Animated.View>
                            );
                        })}
                    </View>

                    <View className="h-20" />
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
