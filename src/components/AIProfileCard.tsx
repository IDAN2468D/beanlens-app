import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Sparkles, RefreshCw, ChevronRight } from 'lucide-react-native';
import { useCoffeeStore } from '../store/coffeeStore';
import { LinearGradient } from 'expo-linear-gradient';

const AIProfileCard = () => {
    const { history, aiProfile, isGeneratingProfile, generateAIProfile, fetchHistory } = useCoffeeStore();
    const [showDebug, setShowDebug] = React.useState(false);

    useEffect(() => {
        fetchHistory();
    }, []);

    useEffect(() => {
        const validScansCount = history.filter(h => h.intensities && Object.keys(h.intensities).length > 0).length;
        if (validScansCount >= 3 && !aiProfile && !isGeneratingProfile) {
            generateAIProfile();
        }
    }, [history.length, aiProfile, isGeneratingProfile]);

    const validScansCount = history.filter(h => h.intensities && Object.keys(h.intensities).length > 0).length;

    if (history.length < 3) {
        const remaining = 3 - history.length;
        return (
            <Animated.View entering={FadeInUp.delay(500)} className="mb-8">
                <View className="bg-stone-900/50 p-6 rounded-[32px] border border-dashed border-stone-800 items-center">
                    <Sparkles size={24} color="#555" className="mb-3" />
                    <Text
                        style={{ textAlign: 'center', writingDirection: 'rtl' }}
                        className="text-white text-lg font-black mb-1"
                    >
                        עוד {remaining} {remaining === 1 ? 'סריקה' : 'סריקות'} לפתיחה
                    </Text>
                    <Text
                        style={{ textAlign: 'center', writingDirection: 'rtl' }}
                        className="text-stone-400 text-sm"
                    >
                        המשך לסרוק קפה כדי שה-AI יוכל ללמוד את הטעם שלך.
                    </Text>
                    <View className="mt-4 flex-row items-center bg-stone-800/50 px-4 py-1.5 rounded-full">
                        <Text
                            style={{ textAlign: 'center', writingDirection: 'rtl' }}
                            className="text-accent text-xs font-bold"
                        >
                            {history.length} / 3 הושלמו
                        </Text>
                    </View>
                </View>
            </Animated.View>
        );
    }

    if (validScansCount < 3 && !isGeneratingProfile) {
        const remainingIntensities = 3 - validScansCount;
        return (
            <Animated.View entering={FadeInUp.delay(500)} className="mb-8">
                <View className="bg-stone-900/50 p-6 rounded-[32px] border border-accent/20 items-center">
                    <Sparkles size={24} color="#ECB176" className="mb-3" />
                    <Text
                        style={{ textAlign: 'center', writingDirection: 'rtl' }}
                        className="text-white text-lg font-black mb-1"
                    >
                        עוד {remainingIntensities} סריקות עם נתוני טעם
                    </Text>
                    <Text
                        style={{ textAlign: 'center', writingDirection: 'rtl' }}
                        className="text-stone-400 text-sm mb-4"
                    >
                        יש לך {history.length} סריקות, אבל רק {validScansCount} מהן כוללות פירוט טעמים (Intensities).
                    </Text>
                    <TouchableOpacity
                        onPress={() => fetchHistory()}
                        className="bg-accent/20 px-8 py-3 rounded-2xl border border-accent/30 active:bg-accent/30"
                    >
                        <Text
                            style={{ textAlign: 'center', writingDirection: 'rtl' }}
                            className="text-accent font-black"
                        >
                            רענן נתונים מהשרת
                        </Text>
                    </TouchableOpacity>
                </View>
            </Animated.View>
        );
    }

    return (
        <Animated.View entering={FadeInUp.delay(500)} className="mb-8">
            <LinearGradient
                colors={['#1C1917', '#141210']}
                className="rounded-[32px] border border-accent/20 p-6 overflow-hidden"
            >
                <View className="flex-row-reverse justify-between items-start mb-4">
                    <View className="bg-accent/20 p-2 rounded-xl">
                        <Sparkles size={20} color="#ECB176" />
                    </View>
                    <View className="flex-row-reverse">
                        <TouchableOpacity
                            onPress={() => { fetchHistory(); generateAIProfile(true); }}
                            disabled={isGeneratingProfile}
                            className="bg-stone-800/50 p-2 rounded-full"
                        >
                            <RefreshCw size={16} color={isGeneratingProfile ? "#444" : "#ECB176"} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setShowDebug(!showDebug)} className="ml-4 opacity-30">
                            <Text className="text-white text-[10px]">DEBUG</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {showDebug && (
                    <View className="bg-black/50 p-4 rounded-2xl mb-4 border border-red-500/20">
                        <Text className="text-red-400 text-[10px] font-bold mb-2">DEBUG INFO:</Text>
                        <Text className="text-stone-500 text-[10px]">Total Scans: {history.length}</Text>
                        <Text className="text-stone-500 text-[10px]">Valid Intensities: {validScansCount}</Text>
                        {history.slice(0, 3).map((h, i) => (
                            <Text key={i} className="text-stone-600 text-[10px]">
                                {i + 1}. {h.brand.substring(0, 15)}... Int: {h.intensities ? 'YES' : 'NO'}
                            </Text>
                        ))}
                    </View>
                )}

                {isGeneratingProfile ? (
                    <View className="py-10 items-center justify-center">
                        <ActivityIndicator color="#ECB176" />
                        <Text
                            style={{ textAlign: 'center', writingDirection: 'rtl' }}
                            className="text-stone-500 font-bold mt-4"
                        >
                            מנתח את {validScansCount} הסריקות שלך...
                        </Text>
                    </View>
                ) : aiProfile ? (
                    <View>
                        <Text
                            style={{ textAlign: 'right', writingDirection: 'rtl' }}
                            className="text-stone-500 text-[10px] font-black uppercase tracking-[2px] mb-1"
                        >
                            פרופיל טעם AI • מבוסס על {validScansCount} סריקות
                        </Text>
                        <Text
                            style={{ textAlign: 'right', writingDirection: 'rtl' }}
                            className="text-white text-2xl font-black mb-2 leading-tight"
                        >
                            {aiProfile.profileName}
                        </Text>
                        <Text
                            style={{ textAlign: 'right', writingDirection: 'rtl' }}
                            className="text-stone-400 text-base leading-relaxed mb-4"
                        >
                            {aiProfile.description}
                        </Text>

                        <View className="bg-accent/10 border border-accent/20 p-4 rounded-2xl flex-row-reverse items-center">
                            <View className="flex-1 items-end">
                                <Text
                                    style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                    className="text-accent text-[10px] font-black uppercase tracking-widest mb-1"
                                >
                                    ההמלצה הבאה שלך
                                </Text>
                                <Text
                                    style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                    className="text-stone-200 font-bold"
                                >
                                    {aiProfile.recommendation}
                                </Text>
                            </View>
                            <ChevronRight size={16} color="#ECB176" style={{ transform: [{ rotate: '180deg' }] }} />
                        </View>
                    </View>
                ) : (
                    <TouchableOpacity onPress={() => generateAIProfile()}>
                        <Text
                            style={{ textAlign: 'center', writingDirection: 'rtl' }}
                            className="text-accent font-black"
                        >
                            לחץ כאן ליצירת פרופיל טעם
                        </Text>
                    </TouchableOpacity>
                )}
            </LinearGradient>
        </Animated.View>
    );
};

export default AIProfileCard;
