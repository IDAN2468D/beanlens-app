import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Dimensions, StyleSheet } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronRight, Droplets, Timer, Flame, Coffee } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,
    withRepeat,
    withSequence,
    interpolateColor
} from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

const BREW_STEPS = [
    { title: 'הכנה וחימום', time: 5, description: 'חמם את הפילטר והכוס, ורוקן את המים. הוסף 15 גרם קפה.' },
    { title: 'פריחה (Bloom)', time: 30, description: 'מזוג 30 מ"ל מים בתנועה מעגלית. המתן לשחרור הגזים.' },
    { title: 'מזיגה ראשונה', time: 45, description: 'מזוג לאט עד 150 מ"ל בסך הכל. שמור על קצב אחיד.' },
    { title: 'מזיגה אחרונה', time: 40, description: 'מזוג עד 250 מ"ל בסך הכל והמתן לחילחול מלא של המים.' },
];

export default function BrewTimerScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [currentStep, setCurrentStep] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const [timeLeft, setTimeLeft] = useState(BREW_STEPS[0].time);

    const progressAnimation = useSharedValue(0);
    const glowAnimation = useSharedValue(0);

    useEffect(() => {
        glowAnimation.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
                withTiming(0.5, { duration: 2000, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            true
        );
    }, []);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (isActive && timeLeft === 0) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

            if (currentStep < BREW_STEPS.length - 1) {
                const nextStep = currentStep + 1;
                setCurrentStep(nextStep);
                setTimeLeft(BREW_STEPS[nextStep].time);
                progressAnimation.value = 0;
            } else {
                setIsActive(false);
            }
        }

        return () => clearInterval(interval);
    }, [isActive, timeLeft, currentStep]);

    useEffect(() => {
        if (isActive) {
            progressAnimation.value = withTiming(1, {
                duration: timeLeft * 1000,
                easing: Easing.linear
            });
        } else {
            progressAnimation.value = 0;
        }
    }, [isActive, currentStep]);

    const handleStartPause = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsActive(!isActive);
    };

    const handleReset = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setIsActive(false);
        setCurrentStep(0);
        setTimeLeft(BREW_STEPS[0].time);
        progressAnimation.value = 0;
    };

    const animatedProgressStyle = useAnimatedStyle(() => {
        return {
            height: `${progressAnimation.value * 100}%`,
        };
    });

    const animatedGlowStyle = useAnimatedStyle(() => {
        return {
            opacity: isActive ? glowAnimation.value : 0.2,
        };
    });

    return (
        <View style={{ flex: 1, backgroundColor: '#0C0A09' }}>
            <StatusBar style="light" />

            {/* Ambient Animated Background */}
            <Animated.View style={[{ position: 'absolute', top: '10%', left: '10%', width: 300, height: 300, backgroundColor: 'rgba(236, 177, 118, 0.15)', borderRadius: 150, filter: 'blur(80px)' }, animatedGlowStyle]} />
            <View style={{ position: 'absolute', bottom: '20%', right: '-20%', width: 250, height: 250, backgroundColor: 'rgba(217, 128, 46, 0.1)', borderRadius: 125, filter: 'blur(100px)' }} />

            <SafeAreaView style={{ flex: 1 }}>
                {/* Header */}
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 16 }}>
                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}
                    >
                        <ChevronRight color="#fff" size={24} />
                    </TouchableOpacity>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Text style={{ color: '#A8A29E', fontSize: 12, fontWeight: '800', letterSpacing: 2, textTransform: 'uppercase' }}>הבריסטה החכם</Text>
                        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '900' }}>V60 מדריך חליטה</Text>
                    </View>
                </View>

                {/* Main Timer Display */}
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 40 }}>
                    <View style={{ width: width * 0.7, height: width * 0.7, borderRadius: width * 0.35, backgroundColor: 'rgba(28, 25, 23, 0.8)', borderWidth: 2, borderColor: 'rgba(236,177,118,0.2)', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative', elevation: 20, shadowColor: '#ECB176', shadowOpacity: isActive ? 0.3 : 0.1, shadowRadius: 30 }}>

                        {/* Interactive Water Fill Animation */}
                        <Animated.View style={[{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(236, 177, 118, 0.15)' }, animatedProgressStyle]} />

                        <Timer size={32} color={isActive ? "#ECB176" : "#78716C"} style={{ marginBottom: 12 }} />
                        <Text style={{ color: '#fff', fontSize: 72, fontWeight: '900', fontVariant: ['tabular-nums'] }}>
                            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                        </Text>
                        <Text style={{ color: '#ECB176', fontSize: 16, fontWeight: '700', marginTop: 8 }}>
                            {BREW_STEPS[currentStep].title}
                        </Text>
                    </View>
                </View>

                {/* Instruction Card */}
                <View style={{ paddingHorizontal: 24, paddingBottom: 32 }}>
                    <View style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 24, padding: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', marginBottom: 24 }}>
                        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', marginBottom: 12 }}>
                            <Droplets size={20} color="#ECB176" />
                            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '800', marginRight: 10 }}>הוראות שלב {currentStep + 1}</Text>
                        </View>
                        <Text style={{ color: '#D6D3D1', fontSize: 16, lineHeight: 24, textAlign: 'right' }}>
                            {BREW_STEPS[currentStep].description}
                        </Text>
                    </View>

                    {/* Controls */}
                    <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 16 }}>
                        <TouchableOpacity
                            onPress={handleReset}
                            style={{ flex: 1, height: 64, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.05)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}
                        >
                            <Text style={{ color: '#A8A29E', fontSize: 16, fontWeight: '800' }}>איפוס</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={handleStartPause}
                            style={{ flex: 2, height: 64, borderRadius: 20, overflow: 'hidden' }}
                        >
                            <LinearGradient
                                colors={isActive ? ['#D9802E', '#9A5015'] : ['#ECB176', '#D9802E']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
                            >
                                <Text style={{ color: '#1C1917', fontSize: 18, fontWeight: '900' }}>
                                    {isActive ? 'השהה חליטה' : 'התחל חליטה'}
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    );
}
