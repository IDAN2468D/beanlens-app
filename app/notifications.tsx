import React from 'react';
import { View, Text, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Bell, Sparkles, Coffee, ShoppingBag } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useNotifications } from '../src/hooks/useNotifications';

const NOTIFICATION_ITEMS = [
    { id: 'newScans', title: 'ניתוחי AI חדשים', desc: 'קבל עדכון כשניתוח התמונה הסתיים', icon: Sparkles, color: '#ECB176' },
    { id: 'badges', title: 'הישגים ובאדג׳ים', desc: 'התראות על דרגות והישגים חדשים', icon: Coffee, color: '#34D399' },
    { id: 'offers', title: 'מבצעי בוטיק', desc: 'הנחות בלעדיות על פולי קפה וציוד', icon: ShoppingBag, color: '#60A5FA' },
    { id: 'tips', title: 'טיפי חליטה', desc: 'המלצות יומיות לשיפור חווית הקפה', icon: Bell, color: '#F472B6' },
];

export default function NotificationsScreen() {
    const { settings, toggle, handleBack } = useNotifications();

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
                    <Text className="text-white text-xl font-black">התראות</Text>
                    <View className="w-12" />
                </View>

                <ScrollView
                    className="flex-1 px-6"
                    contentContainerStyle={{ paddingTop: 20, paddingBottom: 60 }}
                    showsVerticalScrollIndicator={false}
                >
                    <Animated.View entering={FadeInUp.delay(200)} className="mb-10">
                        <Text className="text-white text-3xl font-black text-right mb-2">נהל את השקט שלך</Text>
                        <Text className="text-stone-500 text-right text-lg">בחר על מה תרצה לקבל עדכונים מהקיסרות</Text>
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(400)} className="space-y-4">
                        {NOTIFICATION_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <BlurView key={item.id} intensity={10} tint="dark" className="rounded-[32px] border border-white/5 overflow-hidden mb-4">
                                    <View className="flex-row-reverse items-center justify-between p-6">
                                        <View className="flex-row-reverse items-center flex-1">
                                            <View style={{ backgroundColor: `${item.color}20` }} className="p-4 rounded-2xl ml-4">
                                                <Icon size={24} color={item.color} />
                                            </View>
                                            <View className="flex-1">
                                                <Text className="text-white font-black text-lg text-right">{item.title}</Text>
                                                <Text className="text-stone-500 text-sm text-right mt-1">{item.desc}</Text>
                                            </View>
                                        </View>
                                        <Switch
                                            trackColor={{ false: '#262626', true: '#ECB176' }}
                                            thumbColor={settings[item.id as keyof typeof settings] ? '#1C1917' : '#525252'}
                                            onValueChange={() => toggle(item.id as keyof typeof settings)}
                                            value={settings[item.id as keyof typeof settings]}
                                        />
                                    </View>
                                </BlurView>
                            );
                        })}
                    </Animated.View>

                    <Animated.View entering={FadeInUp.delay(600)} className="mt-10 p-6 bg-[#A67B5B]/5 rounded-[32px] border border-[#A67B5B]/10 items-center">
                        <Bell size={32} color="#ECB176" className="mb-4" />
                        <Text className="text-stone-400 text-center leading-6">
                            אנחנו מבטיחים לא לשלוח התראות מיותרות. רק דברים שבאמת חשובים לחוויית ה-BeanLens שלך.
                        </Text>
                    </Animated.View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
