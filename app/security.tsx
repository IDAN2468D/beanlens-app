import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Shield, Lock, Fingerprint, Smartphone } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useSecurity } from '../src/hooks/useSecurity';

const SECURITY_OPTIONS = [
    { id: 'pass', title: 'שינוי סיסמה', icon: Lock, desc: 'עדכן את סיסמת הכניסה שלך' },
    { id: 'bio', title: 'זיהוי ביומטרי', icon: Fingerprint, desc: 'השתמש ב-FaceID או טביעת אצבע' },
    { id: '2fa', title: 'אימות דו-שלבי', icon: Smartphone, desc: 'הגנה נוספת לחשבון שלך' },
];

export default function SecurityScreen() {
    const { handleBack, handleOptionPress, handleDeleteAccount } = useSecurity();

    return (
        <View className="flex-1 bg-stone-950">
            <LinearGradient
                colors={['#0C0A09', '#1C1917', '#0C0A09']}
                className="absolute inset-0"
            />

            <SafeAreaView className="flex-1">
                {/* Header */}
                <View className="flex-row items-center justify-between px-6 py-4">
                    <TouchableOpacity
                        onPress={handleBack}
                        className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 items-center justify-center"
                    >
                        <ChevronLeft color="white" size={24} />
                    </TouchableOpacity>
                    <Text className="text-white text-xl font-black">אבטחה</Text>
                    <View className="w-12" />
                </View>

                <ScrollView
                    className="flex-1 px-6"
                    contentContainerStyle={{ paddingTop: 20, paddingBottom: 60 }}
                    showsVerticalScrollIndicator={false}
                >
                    <Animated.View entering={FadeInUp.delay(200)} className="items-center mb-12">
                        <View className="bg-[#A67B5B]/10 p-8 rounded-[40px] border border-[#A67B5B]/20">
                            <Shield size={64} color="#ECB176" strokeWidth={1.5} />
                        </View>
                        <Text className="text-white text-3xl font-black mt-6 text-center">הגנה על הקיסרות</Text>
                        <Text className="text-stone-500 text-center mt-2 px-10 leading-6 italic">
                            אנחנו שומרים על המידע שלך מאובטח כמו סוד הקלייה של הממלכה.
                        </Text>
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(400)} className="bg-stone-900/30 rounded-[40px] border border-white/5 overflow-hidden">
                        {SECURITY_OPTIONS.map((option, index) => {
                            const Icon = option.icon;
                            return (
                                <TouchableOpacity
                                    key={option.id}
                                    onPress={() => handleOptionPress(option.id)}
                                    className={`flex-row-reverse items-center justify-between p-7 ${index !== SECURITY_OPTIONS.length - 1 ? 'border-b border-white/5' : ''}`}
                                >
                                    <View className="flex-row-reverse items-center">
                                        <View className="bg-white/5 p-4 rounded-2xl ml-5 border border-white/10">
                                            <Icon size={22} color="#ECB176" />
                                        </View>
                                        <View>
                                            <Text className="text-white font-black text-lg text-right">{option.title}</Text>
                                            <Text className="text-stone-500 text-xs text-right mt-1">{option.desc}</Text>
                                        </View>
                                    </View>
                                    <ChevronLeft size={20} color="#444" />
                                </TouchableOpacity>
                            );
                        })}
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(600)} className="mt-12 bg-red-500/5 p-6 rounded-[32px] border border-red-500/10">
                        <TouchableOpacity onPress={handleDeleteAccount}>
                            <Text className="text-red-500 font-bold text-center">מחק את החשבון שלי</Text>
                            <Text className="text-stone-600 text-center text-xs mt-2 px-8 leading-4">
                                פעולה זו היא סופית ותמחק את כל היסטוריית הסריקות והבאדג׳ים שלך.
                            </Text>
                        </TouchableOpacity>
                    </Animated.View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
