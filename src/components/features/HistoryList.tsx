import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useCoffeeStore } from '../../store/coffeeStore';
import { Coffee, ChevronRight, History as HistoryIcon, Star, Calendar, Trash2, Globe, Sparkles } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInUp, FadeInRight, FadeOutLeft, Layout } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

export default function HistoryList() {
    const { history, setScannedCoffee, removeFromHistory } = useCoffeeStore();
    const router = useRouter();

    const handleSelect = (item: any) => {
        setScannedCoffee(item);
        router.push('/result');
    };

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString('he-IL', { day: 'numeric', month: 'short' });
    };

    if (history.length === 0) {
        return (
            <View className="flex-1 items-center justify-center p-10 mt-10">
                <Animated.View entering={FadeInUp.duration(1000)} className="bg-white/5 p-12 rounded-[50px] border border-white/10 items-center">
                    <HistoryIcon size={80} color="#ECB176" strokeWidth={1} />
                    <Text className="text-white text-2xl font-black mt-8 text-center italic">יומן טעימות ריק</Text>
                    <Text className="text-stone-500 text-center text-base mt-4 px-4 leading-6">
                        כל מסע קפה מתחיל בסריקה הראשונה. בוא נתחיל לבנות את האוסף הקיסרי שלך.
                    </Text>
                    <TouchableOpacity
                        onPress={() => router.push('/(tabs)/scanner')}
                        className="mt-10 bg-accent px-10 py-4 rounded-3xl"
                    >
                        <Text className="text-[#1C1917] font-black text-lg">סרוק עכשיו</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        );
    }

    return (
        <View className="flex-1">
            <View className="px-6 py-4 flex-row-reverse justify-between items-center mb-2">
                <Text
                    style={{ textAlign: 'right', writingDirection: 'rtl' }}
                    className="text-stone-400 font-black text-sm uppercase tracking-widest flex-1 pr-2"
                >
                    היסטוריית טעימות
                </Text>
                <View className="bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                    <Text
                        style={{ textAlign: 'center', writingDirection: 'rtl' }}
                        className="text-stone-500 font-bold text-[10px] uppercase tracking-widest"
                    >
                        {history.length} רשומות
                    </Text>
                </View>
            </View>

            <View className="px-6 pb-40">
                {history.map((item, index) => (
                    <Animated.View
                        key={item.id || `history-${item.timestamp}-${index}`}
                        entering={FadeInRight.delay(index * 100)}
                        layout={Layout.springify()}
                        className="mb-5"
                    >
                        <TouchableOpacity
                            onPress={() => handleSelect(item)}
                            className="bg-stone-900/30 rounded-[36px] border border-white/5 overflow-hidden"
                        >
                            <BlurView intensity={15} tint="dark" className="p-6 flex-row items-center">
                                {/* Delete Action (Left Side) */}
                                <View className="items-center justify-center pr-2">
                                    <TouchableOpacity
                                        onPress={() => removeFromHistory(item.id)}
                                        className="w-10 h-10 bg-red-500/10 rounded-full items-center justify-center border border-red-500/20"
                                    >
                                        <Trash2 color="#EF4444" size={16} />
                                    </TouchableOpacity>
                                </View>

                                <View className="flex-1 items-end py-1">
                                    <View className="flex-row-reverse justify-between items-center mb-1 w-full">
                                        <Text
                                            style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                            className="text-white font-black text-xl flex-1 pr-1"
                                            numberOfLines={1}
                                        >
                                            {item.brand}
                                        </Text>
                                    </View>

                                    <View className="flex-row-reverse items-center bg-accent/10 px-3 py-1 rounded-full border border-accent/20 mb-3 self-end">
                                        <Globe size={10} color="#ECB176" />
                                        <Text className="text-accent text-[10px] font-black mr-1.5">{item.originCountry || 'מקור לא ידוע'}</Text>
                                    </View>

                                    <View className="flex-row-reverse justify-between items-center w-full mt-auto">
                                        <View className="flex-row-reverse">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={14}
                                                    color={star <= (item.rating || 0) ? "#ECB176" : "#262626"}
                                                    fill={star <= (item.rating || 0) ? "#ECB176" : "transparent"}
                                                    className="ml-0.5"
                                                />
                                            ))}
                                        </View>

                                        <View className="flex-row-reverse items-center bg-white/5 px-2 py-1 rounded-lg border border-white/5">
                                            <Calendar size={10} color="#666" />
                                            <Text
                                                style={{ writingDirection: 'rtl' }}
                                                className="text-stone-500 font-black text-[9px] mr-1 uppercase"
                                            >
                                                {formatDate(item.timestamp)}
                                            </Text>
                                        </View>
                                    </View>
                                </View>

                                {/* Visual Anchor (Right Side) */}
                                <View className="w-20 h-24 rounded-[28px] overflow-hidden border border-white/10 bg-stone-800 ml-4">
                                    {item.imageUri ? (
                                        <Image
                                            source={{ uri: item.imageUri }}
                                            className="w-full h-full"
                                            contentFit="cover"
                                            transition={300}
                                        />
                                    ) : (
                                        <View className="flex-1 items-center justify-center bg-accent/5">
                                            <Coffee size={30} color="#ECB176" strokeWidth={1} />
                                        </View>
                                    )}
                                    {/* Overlay gradient for depth */}
                                    <View className="absolute inset-0 bg-black/10" />
                                </View>
                            </BlurView>
                        </TouchableOpacity>
                    </Animated.View>
                ))}
            </View>
        </View>
    );
}
