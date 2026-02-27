import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import HistoryList from '../../src/components/features/HistoryList';
import HistoryStats from '../../src/components/features/HistoryStats';
import MonthlyStats from '../../src/components/features/MonthlyStats';
import BadgesSection from '../../src/components/features/BadgesSection';
import { ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useHistory } from '../../src/hooks/useHistory';

export default function HistoryScreen() {
    const insets = useSafeAreaInsets();
    const { history, navigateBack } = useHistory();

    return (
        <View className="flex-1 bg-black">
            <StatusBar style="light" />
            <LinearGradient
                colors={['#0C0A09', '#1C1917', '#0C0A09']}
                style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
            />

            <SafeAreaView className="flex-1" edges={['top']}>
                <View className="flex-row-reverse items-center justify-between px-6 py-6 z-10">
                    <View className="flex-row-reverse items-center">
                        <TouchableOpacity
                            onPress={navigateBack}
                            className="p-3 bg-white/5 rounded-2xl border border-white/10"
                        >
                            <ChevronRight color="#ECB176" size={24} style={{ transform: [{ rotate: '180deg' }] }} />
                        </TouchableOpacity>
                        <View className="mr-0 ml-4">
                            <Text style={{ textAlign: 'right', writingDirection: 'rtl' }} className="text-white text-3xl font-black pr-2">הארכיון הקיסרי</Text>
                            <Text style={{ textAlign: 'right', writingDirection: 'rtl' }} className="text-stone-500 text-xs font-bold uppercase tracking-widest pr-2">יומן טעימות הקפה שלך</Text>
                        </View>
                    </View>
                </View>

                <ScrollView
                    className="flex-1"
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 120 }}
                >
                    <MonthlyStats />
                    <HistoryStats />
                    <BadgesSection />
                    <HistoryList />
                </ScrollView>
            </SafeAreaView>
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)', '#000']}
                style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: insets.bottom + 160 }}
                pointerEvents="none"
            />
        </View>
    );
}
