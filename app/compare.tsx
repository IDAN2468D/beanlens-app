import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, GitCompare, RefreshCcw, Star, Zap, Droplets, Wind, Flame, Sparkles } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp, FadeIn } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useCoffeeStore } from '../src/store/coffeeStore';

const { width } = Dimensions.get('window');
const COL = (width - 64) / 2;

const INTENSITY_KEYS = [
    { key: 'acidity', label: 'חמיצות', icon: Droplets, color: '#60A5FA' },
    { key: 'body', label: 'גוף', icon: Zap, color: '#A78BFA' },
    { key: 'sweetness', label: 'מתיקות', icon: Sparkles, color: '#34D399' },
    { key: 'aroma', label: 'ארומה', icon: Wind, color: '#F472B6' },
    { key: 'bitterness', label: 'מרירות', icon: Flame, color: '#FB923C' },
] as const;

function IntensityBar({ value, color, flip = false }: { value: number; color: string; flip?: boolean }) {
    const pct = (value / 10) * 100;
    return (
        <View className={`flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden ${flip ? 'flex-row-reverse' : 'flex-row'}`}>
            <View style={{ width: `${pct}%`, backgroundColor: color }} className="h-full rounded-full" />
        </View>
    );
}

function CoffeeColumn({ coffee, label, color }: { coffee: any; label: string; color: string }) {
    return (
        <View style={{ width: COL }} className="items-center">
            <View style={{ borderColor: `${color}40` }} className="flex-row-reverse items-center gap-1.5 border rounded-full px-3 py-1 mb-3">
                <View style={{ backgroundColor: color }} className="w-2 h-2 rounded-full" />
                <Text className="text-stone-500 text-[10px] font-black uppercase">{label}</Text>
            </View>
            <Text className="text-white text-sm font-black text-center mb-1" numberOfLines={2}>{coffee.brand}</Text>
            <Text className="text-accent text-[10px] font-bold mb-2">{coffee.originCountry || 'לא ידוע'}</Text>
            {coffee.rating ? (
                <View className="flex-row gap-0.5 mb-2">
                    {[1, 2, 3, 4, 5].map(s => (
                        <Star key={s} size={10} color={s <= coffee.rating ? '#ECB176' : '#262626'} fill={s <= coffee.rating ? '#ECB176' : 'transparent'} />
                    ))}
                </View>
            ) : null}
            <Text className="text-stone-500 text-[10px] text-center leading-4" numberOfLines={3}>{coffee.notes}</Text>
            {coffee.recipe && (
                <View className="mt-2 bg-accent/10 px-2.5 py-1 rounded-lg">
                    <Text className="text-accent text-[10px] font-black">{coffee.recipe.temperature}</Text>
                </View>
            )}
        </View>
    );
}

export default function CompareScreen() {
    const router = useRouter();
    const { scannedCoffee, compareSlot, history, setCompareSlot } = useCoffeeStore();

    const coffeeA = scannedCoffee;
    const coffeeB = compareSlot;

    const handlePickFromHistory = (coffee: any) => {
        setCompareSlot(coffee);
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
                <View className="flex-row-reverse items-center justify-between px-5 py-4">
                    <TouchableOpacity onPress={() => router.back()} className="w-11 h-11 bg-white/5 rounded-2xl border border-white/10 items-center justify-center">
                        <ChevronLeft color="white" size={24} className="rotate-180" />
                    </TouchableOpacity>
                    <Text className="text-white text-xl font-black text-right">השוואת קפה</Text>
                    <View className="w-11 h-11 bg-accent/10 rounded-2xl border border-accent/20 items-center justify-center">
                        <GitCompare color="#ECB176" size={22} />
                    </View>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 60 }}>

                    {/* Coffee Columns */}
                    {coffeeA ? (
                        <Animated.View entering={FadeInDown.duration(600)} className="flex-row-reverse justify-between items-start mb-8">
                            <CoffeeColumn coffee={coffeeA} label="קפה א׳" color="#ECB176" />

                            <View className="items-center justify-center pt-10">
                                <Text className="text-stone-800 text-lg font-black tracking-widest">VS</Text>
                            </View>

                            {coffeeB ? (
                                <CoffeeColumn coffee={coffeeB} label="קפה ב׳" color="#60A5FA" />
                            ) : (
                                <View style={{ width: COL }} className="items-center justify-center pt-10">
                                    <Text className="text-stone-600 text-[11px] font-black text-center">בחר מהארכיון</Text>
                                </View>
                            )}
                        </Animated.View>
                    ) : (
                        <Animated.View entering={FadeIn} className="items-center justify-center py-10">
                            <Text className="text-stone-600 text-sm font-black text-center">סרוק קפה כדי להתחיל השוואה</Text>
                        </Animated.View>
                    )}

                    {/* Intensity Comparison */}
                    {coffeeA && coffeeA.intensities && (
                        <Animated.View entering={FadeInUp.delay(200)} className="bg-white/[0.02] rounded-[32px] border border-white/5 p-6 mb-4">
                            <Text className="text-white text-base font-black text-right mb-6">השוואת עוצמות</Text>
                            {INTENSITY_KEYS.map(({ key, label, icon: Icon, color }) => {
                                const aVal = coffeeA.intensities?.[key] ?? 0;
                                const bVal = coffeeB?.intensities?.[key] ?? 0;
                                const winner = aVal > bVal ? 'A' : bVal > aVal ? 'B' : null;
                                return (
                                    <View key={key} className="flex-row-reverse items-center mb-4 gap-2">
                                        {/* Left Col A */}
                                        <View className="flex-1 flex-row-reverse items-center gap-2">
                                            <Text className={`text-xs font-black w-4 text-center ${winner === 'A' ? 'text-accent' : 'text-stone-500'}`}>{aVal}</Text>
                                            <IntensityBar value={aVal} color="#ECB176" flip />
                                        </View>

                                        {/* Center Label */}
                                        <View className="items-center w-14 gap-1">
                                            <View style={{ backgroundColor: `${color}20` }} className="w-6 h-6 rounded-lg items-center justify-center">
                                                <Icon size={12} color={color} />
                                            </View>
                                            <Text className="text-stone-600 text-[8px] font-black uppercase">{label}</Text>
                                        </View>

                                        {/* Right Col B */}
                                        <View className="flex-1 flex-row items-center gap-2">
                                            <IntensityBar value={bVal} color="#60A5FA" />
                                            <Text className={`text-xs font-black w-4 text-center ${winner === 'B' ? 'text-blue-400' : 'text-stone-500'}`}>{bVal || '—'}</Text>
                                        </View>
                                    </View>
                                );
                            })}
                        </Animated.View>
                    )}

                    {/* Winner Summary */}
                    {coffeeA?.intensities && coffeeB?.intensities && (() => {
                        const keys = ['acidity', 'body', 'sweetness', 'aroma', 'bitterness'] as const;
                        const scoreA = keys.reduce((acc, k) => acc + (coffeeA.intensities?.[k] ?? 0), 0);
                        const scoreB = keys.reduce((acc, k) => acc + (coffeeB.intensities?.[k] ?? 0), 0);
                        const winner = scoreA > scoreB ? coffeeA.brand : scoreB > scoreA ? coffeeB.brand : null;
                        return (
                            <Animated.View entering={FadeInUp.delay(400)} className="rounded-[24px] overflow-hidden mb-6">
                                <LinearGradient colors={['rgba(236,177,118,0.15)', 'rgba(236,177,118,0.03)']} className="p-6 items-center gap-2 border border-accent/20 rounded-[24px]">
                                    <Sparkles size={22} color="#ECB176" />
                                    <Text className="text-white text-xl font-black text-center">{winner ? `🏆 ${winner}` : 'תיקו!'}</Text>
                                    <Text className="text-stone-500 text-xs font-black uppercase">ניקוד: {scoreA} — {scoreB}</Text>
                                </LinearGradient>
                            </Animated.View>
                        );
                    })()}

                    {/* Picks History */}
                    {coffeeA && history.length > 1 && (
                        <Animated.View entering={FadeInUp.delay(300)}>
                            <Text className="text-white text-base font-black text-right mb-4">בחר קפה להשוואה מהארכיון</Text>
                            {history
                                .filter(h => h.id !== coffeeA.id)
                                .slice(0, 6)
                                .map((item) => (
                                    <TouchableOpacity
                                        key={item.id}
                                        onPress={() => handlePickFromHistory(item)}
                                        className={`flex-row-reverse items-center gap-3 p-4 rounded-2xl border mb-2.5 ${compareSlot?.id === item.id ? 'bg-accent/5 border-accent/30' : 'bg-white/[0.02] border-white/5'}`}
                                    >
                                        <View className="w-[18px] h-[18px] rounded-full border-2 border-accent items-center justify-center">
                                            {compareSlot?.id === item.id && <View className="w-2 h-2 rounded-full bg-accent" />}
                                        </View>
                                        <View className="flex-1">
                                            <Text className="text-white text-sm font-black text-right">{item.brand}</Text>
                                            <Text className="text-stone-600 text-[10px] font-bold text-right mt-0.5">{item.originCountry} · {item.notes?.split(',')[0]}</Text>
                                        </View>
                                        <RefreshCcw size={16} color={compareSlot?.id === item.id ? '#ECB176' : '#262626'} />
                                    </TouchableOpacity>
                                ))}
                        </Animated.View>
                    )}

                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
