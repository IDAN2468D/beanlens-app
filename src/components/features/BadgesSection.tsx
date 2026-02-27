import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useCoffeeStore } from '../../store/coffeeStore';
import { Award, Coffee, Globe, Moon, Sparkles, Zap } from 'lucide-react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

const BADGE_DEFINITIONS = [
    {
        id: 'first-sip',
        title: 'לגימה ראשונה',
        description: 'סרקת את כוס הקפה הראשונה שלך!',
        icon: Coffee,
        color: '#ECB176'
    },
    {
        id: 'enthusiast',
        title: 'חובב מושבע',
        description: '5 סריקות של פולי קפה שונים.',
        icon: Zap,
        color: '#ECB176'
    },
    {
        id: 'african-explorer',
        title: 'חוקר אפריקה',
        description: 'טעמת 3 סוגי קפה מאפריקה.',
        icon: Globe,
        color: '#ECB176'
    },
    {
        id: 'night-owl',
        title: 'ציפור לילה',
        description: 'שתית קפה בשעות הקטנות.',
        icon: Moon,
        color: '#ECB176'
    }
];

export default function BadgesSection() {
    const { earnedBadges } = useCoffeeStore();

    return (
        <View className="mb-10">
            <View className="flex-row-reverse items-center px-6 mb-6 justify-between">
                <Text style={{ textAlign: 'right', writingDirection: 'rtl' }} className="text-white font-black text-xl flex-1 pr-2">הישגי הקיסר</Text>
                <View className="bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                    <Text style={{ writingDirection: 'rtl' }} className="text-accent font-black text-[10px] uppercase tracking-widest">{earnedBadges.length}/{BADGE_DEFINITIONS.length}</Text>
                </View>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingRight: 24, paddingLeft: 8, flexDirection: 'row-reverse' }}
                className="overflow-visible"
            >
                {BADGE_DEFINITIONS.map((badge, index) => {
                    const isEarned = earnedBadges.includes(badge.id);
                    const Icon = badge.icon;

                    return (
                        <Animated.View
                            key={badge.id}
                            entering={FadeInRight.delay(index * 100)}
                            className="ml-4 mr-0"
                        >
                            <View className={`w-36 h-44 rounded-[32px] overflow-hidden border ${isEarned ? 'border-accent/40' : 'border-white/5 opacity-40'}`}>
                                <BlurView intensity={isEarned ? 20 : 10} tint="dark" className="flex-1 p-5 items-center justify-center">
                                    <View
                                        className={`w-14 h-14 rounded-2xl items-center justify-center mb-4 ${isEarned ? 'bg-accent/20' : 'bg-white/5'}`}
                                    >
                                        <Icon size={28} color={isEarned ? '#ECB176' : '#525252'} />
                                    </View>
                                    <Text
                                        style={{ textAlign: 'center', writingDirection: 'rtl' }}
                                        className={`text-sm font-black text-center mb-1 ${isEarned ? 'text-white' : 'text-stone-600'}`}
                                        numberOfLines={1}
                                    >
                                        {badge.title}
                                    </Text>
                                    <Text
                                        style={{ textAlign: 'center', writingDirection: 'rtl' }}
                                        className={`text-[10px] text-center leading-tight ${isEarned ? 'text-stone-400' : 'text-stone-700'}`}
                                        numberOfLines={2}
                                    >
                                        {badge.description}
                                    </Text>
                                    {isEarned && (
                                        <View className="absolute top-2 right-2">
                                            <Sparkles size={12} color="#ECB176" />
                                        </View>
                                    )}
                                </BlurView>
                            </View>
                        </Animated.View>
                    );
                })}
            </ScrollView>
        </View>
    );
}
