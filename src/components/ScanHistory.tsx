import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Globe, Coffee, ChevronLeft, Sparkles, Calendar } from 'lucide-react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';

// ─── Component Interface ───────────────────────────────────────────
interface HistoryItem {
    id: string;
    brand: string;
    originCountry?: string;
    timestamp: number;
    notes?: string;
    rating?: number;
    imageUri?: string;
}

interface ScanHistoryProps {
    data: HistoryItem[];
    onItemPress: (item: HistoryItem) => void;
    onViewAll: () => void;
}

// ─── Organized ScanHistory Component ──────────────────────────────
export const ScanHistory: React.FC<ScanHistoryProps> = ({ data, onItemPress, onViewAll }) => {
    if (!data || data.length === 0) return null;

    return (
        <View className="mt-4 mb-5">
            {/* Header: Organized & RTL */}
            <View className="flex-row-reverse justify-between items-center px-1 mb-4">
                <Text className="text-white text-lg font-black tracking-tight">סריקות אחרונות</Text>
                <TouchableOpacity onPress={onViewAll} activeOpacity={0.6}>
                    <Text className="text-accent text-xs font-black">צפה בכל</Text>
                </TouchableOpacity>
            </View>

            {/* Vertical List: Clean Journal Structure */}
            <View className="gap-3.5">
                {data.slice(0, 3).map((item, index) => (
                    <Animated.View
                        key={item.id}
                        entering={FadeInUp.delay(index * 150).springify().damping(20)}
                    >
                        <TouchableOpacity
                            onPress={() => onItemPress(item)}
                            activeOpacity={0.88}
                            className="h-28 rounded-3xl overflow-hidden border-[1.2px] border-white/5 bg-stone-900/40"
                        >
                            <LinearGradient
                                colors={['rgba(255, 255, 255, 0.04)', 'rgba(255, 255, 255, 0.01)']}
                                className="absolute inset-0"
                            />

                            <View className="flex-1 flex-row-reverse items-center p-4">
                                {/* 1. Right Side: Anchor Image/Icon */}
                                <View className="w-16 h-20 rounded-2xl overflow-hidden border border-white/10 bg-stone-800">
                                    {item.imageUri ? (
                                        <Image
                                            source={{ uri: item.imageUri }}
                                            className="w-full h-full"
                                            contentFit="cover"
                                        />
                                    ) : (
                                        <View className="flex-1 items-center justify-center bg-accent/5">
                                            <Coffee size={20} color="#ECB176" />
                                        </View>
                                    )}
                                </View>

                                {/* 2. Center: Primary Content Row (RTL Aligned) */}
                                <View className="flex-1 items-end justify-center mr-4">
                                    <Text className="text-white text-lg font-black text-right" numberOfLines={1}>
                                        {item.brand}
                                    </Text>

                                    <View className="flex-row-reverse items-center mb-2">
                                        <Globe size={10} color="#ECB176" />
                                        <Text className="text-accent text-[10px] font-black mr-1">{item.originCountry || 'מקור לא ידוע'}</Text>
                                    </View>

                                    <View className="flex-row-reverse items-center gap-2.5">
                                        <View className="flex-row-reverse items-center gap-1">
                                            <Sparkles size={11} color="#ECB176" />
                                            <Text className="text-accent text-[10px] font-black">98% AI</Text>
                                        </View>
                                        <View className="w-1 h-1 rounded-full bg-white/10" />
                                        <View className="flex-row-reverse items-center gap-1">
                                            <Calendar size={11} color="#78716C" />
                                            <Text className="text-stone-500 text-[10px] font-black">
                                                {new Date(item.timestamp).toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' })}
                                            </Text>
                                        </View>
                                    </View>
                                </View>

                                {/* 3. Left Side: Action Indication */}
                                <View className="pl-2">
                                    <ChevronLeft size={18} color="#57534E" />
                                </View>
                            </View>
                        </TouchableOpacity>
                    </Animated.View>
                ))}
            </View>
        </View>
    );
};
