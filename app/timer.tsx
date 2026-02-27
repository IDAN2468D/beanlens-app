import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Play, Pause, RotateCcw, Flame, Volume2, VolumeX, Thermometer, Droplets, Wind } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInUp, FadeInDown, useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { useTimer } from '../src/hooks/useTimer';
import { SpeechService } from '../src/services/speechService';
import { useCoffeeStore } from '../src/store/coffeeStore';

function getBrewSteps(recipe?: { grindSize: string; temperature: string; ratio: string }) {
    const isFine = recipe?.grindSize?.includes('עדין');
    const isCoarse = recipe?.grindSize?.includes('גס');

    if (isFine) {
        return [
            { label: 'הרטבה', detail: '50ml מים בתנועות סיבוביות', from: 0, to: 30, voice: 'שלב ההרטבה. שפוך חמישים מיליליטר מים בתנועות סיבוביות.' },
            { label: 'מזיגה ראשונה', detail: 'עד 120ml', from: 30, to: 75, voice: 'מזיגה ראשונה. הוסף עד מאה ועשרים מיליליטר.' },
            { label: 'מזיגה שנייה', detail: 'עד 200ml', from: 75, to: 120, voice: 'מזיגה שנייה. השלם למאתיים מיליליטר.' },
            { label: 'חלחול', detail: 'המתן לסיום', from: 120, to: 180, voice: 'שלב חלחול סופי. המתן עד שכל המים ירדו.' },
        ];
    }
    if (isCoarse) {
        return [
            { label: 'שלב ספיגה', detail: '100ml מים, 30 שניות', from: 0, to: 30, voice: 'שפוך מאה מיליליטר מים ו-המתן שלושים שניות.' },
            { label: 'לחיצה איטית', detail: 'לחץ לאט', from: 30, to: 90, voice: 'לחץ לאט על הפיסטון בלחץ אחיד.' },
            { label: 'סיום', detail: 'הגש מיד', from: 90, to: 120, voice: 'הקפה מוכן. הגש מיד לכוס.' },
        ];
    }
    return [
        { label: 'הרטבה (Bloom)', detail: '50ml בתנועות סיבוביות', from: 0, to: 45, voice: 'מתחילים. שפוך חמישים מיל-ליטר מים בתנועות סיבוביות.' },
        { label: 'מזיגה ראשונה', detail: 'עד 150ml', from: 45, to: 90, voice: 'מזיגה ראשונה. הוסף מים עד מאה וחמישים מיל-ליטר.' },
        { label: 'מזיגה שנייה', detail: 'עד 250ml', from: 90, to: 150, voice: 'מזיגה שנייה. הוסף מים עד מאתיים חמישים מיל-ליטר.' },
        { label: 'חלחול סופי', detail: 'המתן 1-2 דקות', from: 150, to: 210, voice: 'שלב אחרון. המתן עד שכל המים ירדו.' },
    ];
}

const TOTAL = 210;

export default function BrewingTimerScreen() {
    const { seconds, isActive, formatTime, resetTimer, toggleTimer, handleBack } = useTimer();
    const [isMuted, setIsMuted] = React.useState(false);
    const lastSpokenStep = useRef<number>(-1);
    const { scannedCoffee } = useCoffeeStore();

    const recipe = scannedCoffee?.recipe;
    const brewSteps = getBrewSteps(recipe);
    const total = brewSteps[brewSteps.length - 1]?.to ?? TOTAL;

    const currentStep = brewSteps.findIndex(s => seconds >= s.from && seconds < s.to);
    const activeStep = currentStep === -1 ? brewSteps.length - 1 : currentStep;

    useEffect(() => {
        if (!isActive || isMuted) return;
        brewSteps.forEach((step, idx) => {
            if (seconds === step.from && lastSpokenStep.current !== idx) {
                SpeechService.speak(step.voice);
                lastSpokenStep.current = idx;
            }
        });
    }, [seconds, isActive, isMuted]);

    const handleReset = () => {
        resetTimer();
        lastSpokenStep.current = -1;
        SpeechService.stop();
    };

    const pct = Math.min((seconds / total) * 100, 100);

    return (
        <View className="flex-1 bg-stone-950">
            <LinearGradient colors={['#0C0A09', '#1C1917', '#0C0A09']} className="absolute inset-0" />

            <SafeAreaView className="flex-1">
                {/* Header */}
                <View className="flex-row items-center justify-between px-5 py-4">
                    <TouchableOpacity onPress={handleBack} className="w-11 h-11 bg-white/5 rounded-2xl border border-white/10 items-center justify-center">
                        <ChevronLeft color="white" size={24} />
                    </TouchableOpacity>
                    <View className="items-center">
                        <Text className="text-white text-lg font-black">עוזר חליטה</Text>
                        {scannedCoffee && (
                            <Text className="text-accent text-[10px] font-black tracking-widest uppercase mt-1" numberOfLines={1}>{scannedCoffee.brand}</Text>
                        )}
                    </View>
                    <TouchableOpacity
                        onPress={() => { setIsMuted(!isMuted); if (!isMuted) SpeechService.stop(); }}
                        className="w-11 h-11 bg-white/5 rounded-2xl border border-white/10 items-center justify-center"
                    >
                        {isMuted ? <VolumeX color="white" size={20} /> : <Volume2 color="#ECB176" size={20} />}
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

                    {/* Recipe Row */}
                    {recipe && (
                        <Animated.View entering={FadeInDown.delay(100)} className="flex-row-reverse gap-2 px-5 mb-2 mt-2">
                            <View className="flex-row items-center gap-1.5 bg-white/5 px-3 py-2 rounded-xl border border-white/5">
                                <Thermometer size={13} color="#ECB176" />
                                <Text className="text-stone-400 text-[11px] font-black">{recipe.temperature}</Text>
                            </View>
                            <View className="flex-row items-center gap-1.5 bg-white/5 px-3 py-2 rounded-xl border border-white/5">
                                <Droplets size={13} color="#60A5FA" />
                                <Text className="text-stone-400 text-[11px] font-black">{recipe.ratio}</Text>
                            </View>
                            <View className="flex-row items-center gap-1.5 bg-white/5 px-3 py-2 rounded-xl border border-white/5">
                                <Wind size={13} color="#A78BFA" />
                                <Text className="text-stone-400 text-[11px] font-black">{recipe.grindSize}</Text>
                            </View>
                        </Animated.View>
                    )}

                    {/* Timer Circle */}
                    <View className="items-center my-8">
                        <View className="w-[280px] h-[280px] items-center justify-center relative">
                            {/* Track */}
                            <View className="absolute inset-0 rounded-full border-[10px] border-white/5" />

                            {/* Ring */}
                            <View
                                className="absolute inset-0 rounded-full border-[10px] border-transparent"
                                style={{
                                    borderLeftColor: pct >= 100 ? '#10B981' : '#ECB176',
                                    borderTopColor: pct >= 100 ? '#10B981' : '#ECB176',
                                    transform: [{ rotate: `${(pct * 3.6) - 45}deg` }],
                                    opacity: isActive ? 1 : 0.4
                                }}
                            />

                            <BlurView intensity={25} tint="dark" className="w-[220px] h-[220px] rounded-full items-center justify-center overflow-hidden border border-white/10 bg-black/30 gap-1">
                                <Text className="text-white text-5xl font-black tracking-tighter">{formatTime(seconds)}</Text>
                                <Text className="text-stone-500 text-[11px] font-black tracking-[4px]">
                                    {pct >= 100 ? 'READY' : isActive ? 'BREWING' : 'WAITING'}
                                </Text>
                                <View className="w-32 h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
                                    <View className="h-full bg-accent" style={{ width: `${pct}%` }} />
                                </View>
                            </BlurView>
                        </View>
                    </View>

                    {/* Controls */}
                    <Animated.View entering={FadeInDown.delay(300)} className="flex-row items-center justify-center gap-6 mb-8 px-5">
                        <TouchableOpacity onPress={handleReset} className="w-14 h-14 bg-white/5 rounded-full items-center justify-center border border-white/10" activeOpacity={0.7}>
                            <RotateCcw color="white" size={22} />
                        </TouchableOpacity>

                        <TouchableOpacity onPress={toggleTimer} className="w-20 h-20 rounded-full items-center justify-center shadow-xl shadow-accent overflow-hidden" activeOpacity={0.9}>
                            <LinearGradient colors={['#ECB176', '#CC8B40']} className="absolute inset-0" />
                            {isActive
                                ? <Pause color="#1C1917" size={32} fill="#1C1917" />
                                : <Play color="#1C1917" size={32} fill="#1C1917" className="ml-1" />
                            }
                        </TouchableOpacity>

                        <View className="w-14 h-14 bg-white/5 rounded-full items-center justify-center border border-white/10">
                            <Flame color={isActive ? "#ECB176" : "#262626"} size={22} />
                        </View>
                    </Animated.View>

                    {/* Steps Card */}
                    <Animated.View entering={FadeInUp.delay(400)} className="mx-5">
                        <BlurView intensity={10} tint="dark" className="p-6 rounded-[32px] border border-white/5 overflow-hidden">
                            <View className="flex-row-reverse items-center justify-between mb-6">
                                <Text className="text-white text-base font-black text-right">שלבי חליטה</Text>
                                <Flame size={18} color="#ECB176" />
                            </View>

                            {brewSteps.map((step, idx) => {
                                const done = seconds >= step.to;
                                const active = idx === activeStep && isActive && seconds > 0;
                                return (
                                    <View
                                        key={idx}
                                        className={`flex-row-reverse items-start gap-4 mb-2 pb-2 ${active || done ? 'opacity-100' : 'opacity-40'}`}
                                    >
                                        <View className="items-center w-8">
                                            <View className={`w-7 h-7 rounded-full items-center justify-center border-[1.5px] ${active ? 'bg-accent/20 border-accent' : done ? 'bg-emerald-500/20 border-emerald-500' : 'bg-white/5 border-white/10'}`}>
                                                <Text className={`text-[10px] font-black ${active ? 'text-accent' : done ? 'text-emerald-500' : 'text-white'}`}>{done ? '✓' : idx + 1}</Text>
                                            </View>
                                            {idx < brewSteps.length - 1 && <View className="w-[1.5px] h-8 bg-white/5 mt-2" />}
                                        </View>

                                        <View className="flex-1">
                                            <Text className={`text-base font-black text-right ${active ? 'text-accent' : done ? 'text-emerald-500' : 'text-stone-300'}`}>{step.label}</Text>
                                            <Text className="text-stone-500 text-[11px] text-right mt-0.5" numberOfLines={1}>{step.detail}</Text>
                                        </View>

                                        <Text className={`text-[10px] font-black mt-1 ${active ? 'text-accent' : 'text-stone-600'}`}>{formatTime(step.from)}</Text>
                                    </View>
                                );
                            })}
                        </BlurView>
                    </Animated.View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
