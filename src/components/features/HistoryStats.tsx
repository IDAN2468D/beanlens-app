import React from 'react';
import { View, Text } from 'react-native';
import { useCoffeeStore } from '../../store/coffeeStore';
import { Award, Globe, Zap, Star } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function HistoryStats() {
    const { history } = useCoffeeStore();

    if (history.length === 0) return null;

    const totalScans = history.length;
    const avgRating = (history.reduce((acc, curr) => acc + (curr.rating || 0), 0) / totalScans).toFixed(1);

    // Find most frequent origin
    const countries = history.map(h => h.originCountry).filter(Boolean);
    const mostCommonCountry = countries.length > 0
        ? countries.sort((a, b) => countries.filter(v => v === a).length - countries.filter(v => v === b).length).pop()
        : 'טרם זוהה';

    return (
        <Animated.View
            entering={FadeInDown.delay(100)}
            className="flex-row-reverse justify-between px-6 py-6 mb-4"
        >
            <View className="bg-stone-900/40 rounded-3xl p-5 flex-1 ml-3 border border-white/5 items-center">
                <Zap size={18} color="#ECB176" className="mb-2" />
                <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-white font-black text-2xl">{totalScans}</Text>
                <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-stone-500 text-[9px] uppercase font-black tracking-widest mt-1">סריקות</Text>
            </View>

            <View className="bg-stone-900/40 rounded-3xl p-5 flex-1 ml-3 border border-white/5 items-center">
                <Star size={18} color="#ECB176" fill="#ECB176" className="mb-2" />
                <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-white font-black text-2xl">{avgRating}</Text>
                <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-stone-500 text-[9px] uppercase font-black tracking-widest mt-1">דירוג ממוצע</Text>
            </View>

            <View className="bg-stone-900/40 rounded-3xl p-5 flex-1 border border-white/5 items-center">
                <Globe size={18} color="#ECB176" className="mb-2" />
                <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-white font-black text-sm text-center" numberOfLines={1}>
                    {mostCommonCountry}
                </Text>
                <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-stone-500 text-[9px] uppercase font-black tracking-widest mt-1">מקור מוביל</Text>
            </View>
        </Animated.View>
    );
}
