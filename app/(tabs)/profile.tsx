import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LogOut, ChevronRight, User as UserIcon, Coffee, Award, Sparkles } from 'lucide-react-native';
import Animated, { FadeInUp, FadeInRight } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useProfile } from '../../src/hooks/useProfile';
import AIProfileCard from '../../src/components/AIProfileCard';

const ProfileScreen = () => {
    const insets = useSafeAreaInsets();
    const { currentUser, sections, handleLogout, handleSectionPress } = useProfile();

    const userToDisplay = currentUser || {
        name: 'טוען...',
        rank: 'מתלמד',
        scans: 0,
        points: 0,
        avatarUrl: null
    };

    return (
        <SafeAreaView className="flex-1 bg-stone-950">
            <ScrollView
                className="flex-1 px-6"
                contentContainerStyle={{ paddingTop: 60, paddingBottom: 120 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Animated.View entering={FadeInUp.delay(200)} className="items-center mb-8">
                    <View className="relative">
                        <View className="w-32 h-32 rounded-full border-4 border-accent/20 items-center justify-center bg-stone-900 overflow-hidden">
                            {userToDisplay.avatarUrl ? (
                                <Image source={{ uri: userToDisplay.avatarUrl }} className="w-full h-full" />
                            ) : (
                                <UserIcon size={50} color="#ECB176" strokeWidth={1.5} />
                            )}
                        </View>
                        <Animated.View entering={FadeInRight.delay(500)} className="absolute bottom-0 right-0 bg-accent p-2 rounded-full border-4 border-stone-950">
                            <Sparkles size={16} color="#1C1917" />
                        </Animated.View>
                    </View>

                    <Text className="text-white text-3xl font-black mt-4 text-center">
                        {userToDisplay.name}
                    </Text>
                    <View className="bg-accent/10 px-4 py-1 rounded-full mt-2">
                        <Text className="text-accent text-sm font-bold">
                            {userToDisplay.rank}
                        </Text>
                    </View>
                </Animated.View>

                {/* Stats Card */}
                <Animated.View entering={FadeInUp.delay(400)} className="flex-row justify-between bg-stone-900/50 p-6 rounded-[32px] border border-stone-800 mb-8">
                    <View className="items-center flex-1">
                        <Text className="text-stone-500 text-xs font-bold mb-1 uppercase tracking-widest text-center">סריקות</Text>
                        <View className="flex-row items-center justify-center">
                            <Coffee size={14} color="#ECB176" className="mr-1" />
                            <Text className="text-white text-2xl font-black">{userToDisplay.scans || 0}</Text>
                        </View>
                    </View>
                    <View className="w-[1px] bg-stone-800 h-full mx-2" />
                    <View className="items-center flex-1">
                        <Text className="text-stone-500 text-xs font-bold mb-1 uppercase tracking-widest text-center">נקודות</Text>
                        <View className="flex-row items-center justify-center">
                            <Award size={14} color="#ECB176" className="mr-1" />
                            <Text className="text-white text-2xl font-black">{userToDisplay.points || 0}</Text>
                        </View>
                    </View>
                </Animated.View>

                {/* AI Profile Section */}
                <AIProfileCard />

                {/* Unified Master Settings Panel */}
                <Animated.View entering={FadeInUp.delay(600)} className="mb-10">
                    <View className="flex-row-reverse justify-between items-center mb-5 px-2">
                        <Text
                            style={{ textAlign: 'right', writingDirection: 'rtl' }}
                            className="text-white text-lg font-black tracking-tight"
                        >
                            מערכת וניהול
                        </Text>
                        <Sparkles size={16} color="#ECB176" opacity={0.5} />
                    </View>

                    <View className="bg-stone-900/40 rounded-[40px] border border-white/5 overflow-hidden">
                        {sections.map((item, index) => (
                            <TouchableOpacity
                                key={item.id}
                                onPress={() => handleSectionPress(item.route)}
                                activeOpacity={0.7}
                                className={`flex-row-reverse items-center justify-between p-5 ${index !== sections.length - 1 ? 'border-b border-white/5' : ''}`}
                            >
                                <View className="flex-row-reverse items-center flex-1">
                                    <View
                                        style={{ backgroundColor: `${item.color}15` }}
                                        className="w-11 h-11 rounded-2xl items-center justify-center"
                                    >
                                        <item.icon size={18} color={item.color} strokeWidth={2.5} />
                                    </View>

                                    <View className="mr-5 ml-0">
                                        <Text
                                            style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                            className="text-stone-100 text-[15px] font-black"
                                        >
                                            {item.title}
                                        </Text>
                                    </View>
                                </View>

                                <View className="w-8 h-8 items-center justify-center">
                                    <ChevronRight size={18} color="#444" style={{ transform: [{ rotate: '180deg' }] }} />
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </Animated.View>

                {/* Logout */}
                <Animated.View entering={FadeInUp.delay(800)} className="mt-8 mb-10">
                    <TouchableOpacity
                        onPress={handleLogout}
                        className="flex-row-reverse items-center justify-between bg-red-500/10 p-5 rounded-[28px] border border-red-500/20 px-6"
                    >
                        <View className="flex-row-reverse items-center">
                            <View className="bg-red-500/10 p-2.5 rounded-xl ml-4">
                                <LogOut size={20} color="#EF4444" style={{ transform: [{ rotate: '180deg' }] }} />
                            </View>
                            <Text
                                style={{ textAlign: 'right', writingDirection: 'rtl' }}
                                className="text-red-500 text-lg font-black tracking-tight"
                            >
                                התנתקות מהמערכת
                            </Text>
                        </View>
                        <ChevronRight size={16} color="#EF4444" opacity={0.3} style={{ transform: [{ rotate: '180deg' }] }} />
                    </TouchableOpacity>
                </Animated.View>
            </ScrollView>
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)', '#000']}
                style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: insets.bottom + 160 }}
                pointerEvents="none"
            />
        </SafeAreaView>
    );
};

export default ProfileScreen;
