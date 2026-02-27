import React from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, User as UserIcon, Camera, Mail, Shield, Save } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useAccount } from '../src/hooks/useAccount';

export default function AccountScreen() {
    const {
        user,
        name,
        setName,
        email,
        handleBack,
        handleSave,
    } = useAccount();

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
                    <Text className="text-white text-xl font-black">החשבון שלי</Text>
                    <TouchableOpacity
                        onPress={handleSave}
                        className="w-12 h-12 bg-[#A67B5B]/10 rounded-2xl border border-[#A67B5B]/20 items-center justify-center"
                    >
                        <Save color="#ECB176" size={20} />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    className="flex-1 px-6"
                    contentContainerStyle={{ paddingTop: 20, paddingBottom: 60 }}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Avatar Selection */}
                    <Animated.View entering={FadeInUp.delay(200)} className="items-center mb-12">
                        <View className="relative">
                            <View className="w-32 h-32 rounded-full border-4 border-[#A67B5B]/20 bg-stone-900 items-center justify-center overflow-hidden">
                                {user?.avatarUrl ? (
                                    <Image source={{ uri: user.avatarUrl }} className="w-full h-full" />
                                ) : (
                                    <UserIcon size={50} color="#ECB176" strokeWidth={1} />
                                )}
                            </View>
                            <TouchableOpacity className="absolute bottom-0 right-0 bg-[#A67B5B] p-3 rounded-full border-4 border-stone-950">
                                <Camera size={18} color="#1C1917" />
                            </TouchableOpacity>
                        </View>
                        <Text className="text-stone-500 text-xs font-black uppercase tracking-widest mt-4">שנה תמונת פרופיל</Text>
                    </Animated.View>

                    {/* Form */}
                    <Animated.View entering={FadeInUp.delay(400)} className="space-y-6">
                        <View>
                            <Text className="text-stone-500 text-xs font-black uppercase tracking-widest text-right mb-3 mr-2">שם מלא</Text>
                            <BlurView intensity={10} tint="dark" className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                                <TextInput
                                    value={name}
                                    onChangeText={setName}
                                    className="p-5 text-white text-right font-bold text-lg"
                                    placeholderTextColor="#444"
                                />
                            </BlurView>
                        </View>

                        <View className="mt-6">
                            <Text className="text-stone-500 text-xs font-black uppercase tracking-widest text-right mb-3 mr-2">אימייל</Text>
                            <BlurView intensity={10} tint="dark" className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden opacity-50">
                                <TextInput
                                    value={email}
                                    editable={false}
                                    className="p-5 text-white text-right font-bold text-lg"
                                />
                                <View className="absolute left-5 top-5">
                                    <Mail size={20} color="#444" />
                                </View>
                            </BlurView>
                        </View>

                        <View className="mt-6">
                            <Text className="text-stone-500 text-xs font-black uppercase tracking-widest text-right mb-3 mr-2">סיסמה</Text>
                            <TouchableOpacity className="bg-white/5 p-5 rounded-2xl border border-white/10 flex-row justify-between items-center">
                                <ChevronLeft size={20} color="#444" />
                                <Text className="text-white font-bold text-lg">••••••••••••</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>

                    {/* Rank Info */}
                    <Animated.View entering={FadeInUp.delay(600)} className="mt-12 bg-[#A67B5B]/5 p-6 rounded-[32px] border border-[#A67B5B]/10">
                        <View className="flex-row items-center justify-between mb-2">
                            <Shield size={20} color="#ECB176" />
                            <Text className="text-[#A67B5B] font-black">מעמד קפה קיסרי</Text>
                        </View>
                        <Text className="text-stone-400 text-right text-sm leading-5">
                            הדרגה שלך נקבעת לפי מספר הסריקות והידע שצברת. המשך לסרוק פולים חדשים כדי לעלות ברמה.
                        </Text>
                    </Animated.View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
