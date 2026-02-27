import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Plus, Trash2, Package, MapPin } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useCoffeeStore } from '../src/store/coffeeStore';

export default function InventoryScreen() {
    const router = useRouter();
    const { inventory, addInventoryItem, removeInventoryItem, updateInventoryWeight } = useCoffeeStore();
    const [isModalVisible, setModalVisible] = useState(false);

    // Form state
    const [name, setName] = useState('');
    const [origin, setOrigin] = useState('');
    const [weight, setWeight] = useState('250');

    const handleAddItem = () => {
        if (!name || !weight) return;
        addInventoryItem({
            name,
            origin,
            totalWeight: parseInt(weight) || 0
        });
        setModalVisible(false);
        setName('');
        setOrigin('');
        setWeight('250');
    };

    return (
        <View className="flex-1 bg-stone-950">
            <LinearGradient
                colors={['#1C1917', '#0C0A09']}
                className="absolute inset-0"
            />

            <SafeAreaView className="flex-1">
                {/* Header */}
                <View className="flex-row-reverse items-center justify-between px-6 py-4">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="w-11 h-11 bg-white/5 rounded-2xl border border-white/10 items-center justify-center"
                    >
                        <ChevronLeft color="white" size={24} className="rotate-180" />
                    </TouchableOpacity>
                    <Text className="text-white text-xl font-black">מלאי פולים חכם</Text>
                    <TouchableOpacity
                        onPress={() => setModalVisible(true)}
                        className="w-11 h-11 bg-accent/20 rounded-2xl border border-accent/30 items-center justify-center"
                    >
                        <Plus color="#ECB176" size={24} />
                    </TouchableOpacity>
                </View>

                {inventory.length === 0 ? (
                    <View className="flex-1 items-center justify-center px-10">
                        <View className="w-24 h-24 bg-white/5 rounded-full items-center justify-center mb-6">
                            <Package color="#444" size={48} />
                        </View>
                        <Text className="text-white text-2xl font-black mb-2">המלאי ריק</Text>
                        <Text className="text-stone-500 text-center leading-5">הוסף את שקית הפולים החדשה שלך כדי שנוכל לעקוב אחרי הצריכה שלך.</Text>
                    </View>
                ) : (
                    <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 pt-4">
                        {inventory.map((item, index) => {
                            const percentage = (item.currentWeight / item.totalWeight) * 100;
                            const isLow = percentage < 25;

                            return (
                                <Animated.View
                                    key={item.id}
                                    entering={FadeInUp.delay(index * 100)}
                                    className="mb-5"
                                >
                                    <BlurView intensity={20} tint="dark" className="p-6 rounded-[32px] border border-white/10 bg-white/5 overflow-hidden">
                                        <View className="flex-row-reverse justify-between items-start mb-4">
                                            <View className="flex-1 ml-4">
                                                <Text className="text-white text-lg font-black mb-1 text-right">{item.name}</Text>
                                                {item.origin && (
                                                    <View className="flex-row-reverse items-center">
                                                        <MapPin size={10} color="#78716C" />
                                                        <Text className="text-stone-500 text-[10px] font-bold mr-1">{item.origin}</Text>
                                                    </View>
                                                )}
                                            </View>
                                            <TouchableOpacity
                                                onPress={() => removeInventoryItem(item.id)}
                                                className="w-9 h-9 bg-red-500/10 rounded-xl items-center justify-center border border-red-500/20"
                                            >
                                                <Trash2 color="#ef4444" size={16} />
                                            </TouchableOpacity>
                                        </View>

                                        <View className="flex-row-reverse items-end justify-between mb-3">
                                            <View className="flex-row-reverse items-baseline">
                                                <Text className={`text-2xl font-black ${isLow ? 'text-red-400' : 'text-white'}`}>{item.currentWeight}</Text>
                                                <Text className="text-stone-500 text-[10px] font-bold mr-1">/ {item.totalWeight} ג׳</Text>
                                            </View>
                                            <Text className={`text-[10px] font-black uppercase ${isLow ? 'text-red-400' : 'text-stone-500'}`}>
                                                {isLow ? 'חייבים להזמין!' : `${Math.round(percentage)}% נותר`}
                                            </Text>
                                        </View>

                                        <View className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-5">
                                            <View
                                                className={`h-full rounded-full ${isLow ? 'bg-red-400' : 'bg-accent'}`}
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </View>

                                        <View className="flex-row-reverse items-center justify-between">
                                            <Text className="text-stone-600 text-[9px] font-black">עדכון אחרון: {new Date(item.lastUsed).toLocaleDateString('he-IL')}</Text>
                                            <TouchableOpacity
                                                onPress={() => updateInventoryWeight(item.id, 18)}
                                                className="bg-white/5 px-4 py-2 rounded-xl border border-white/10"
                                            >
                                                <Text className="text-accent text-[9px] font-black">-18ג׳</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </BlurView>
                                </Animated.View>
                            );
                        })}
                        <View className="h-20" />
                    </ScrollView>
                )}

                {/* Add Item Modal */}
                <Modal
                    visible={isModalVisible}
                    transparent={true}
                    animationType="slide"
                >
                    <TouchableOpacity
                        className="flex-1 bg-black/80"
                        onPress={() => setModalVisible(false)}
                        activeOpacity={1}
                    >
                        <SafeAreaView className="flex-1 justify-end">
                            <TouchableOpacity activeOpacity={1}>
                                <BlurView intensity={80} tint="dark" className="p-8 rounded-t-[48px] border-t border-white/10 bg-stone-900/90 overflow-hidden min-h-[500px]">
                                    <View className="w-12 h-1 bg-white/10 rounded-full self-center mb-8" />
                                    <Text className="text-white text-2xl font-black mb-8 text-right">הוספת שקית פולים</Text>

                                    <View className="gap-6">
                                        <View>
                                            <Text className="text-stone-500 font-black mb-2 text-right text-[11px] uppercase">שם המותג/הקפה</Text>
                                            <TextInput
                                                className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-base text-right font-bold"
                                                placeholder="למשל: יוניקה תערובת הבית"
                                                placeholderTextColor="#444"
                                                value={name}
                                                onChangeText={setName}
                                            />
                                        </View>

                                        <View>
                                            <Text className="text-stone-500 font-black mb-2 text-right text-[11px] uppercase">ארץ מקור (אופציונלי)</Text>
                                            <TextInput
                                                className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-base text-right font-bold"
                                                placeholder="למשל: אתיופיה"
                                                placeholderTextColor="#444"
                                                value={origin}
                                                onChangeText={setOrigin}
                                            />
                                        </View>

                                        <View>
                                            <Text className="text-stone-500 font-black mb-2 text-right text-[11px] uppercase">משקל התחלתי (גרם)</Text>
                                            <TextInput
                                                className="bg-white/5 border border-white/10 p-4 rounded-2xl text-white text-base text-right font-bold"
                                                keyboardType="numeric"
                                                value={weight}
                                                onChangeText={setWeight}
                                            />
                                        </View>

                                        <TouchableOpacity
                                            onPress={handleAddItem}
                                            className="bg-accent p-5 rounded-[24px] items-center mt-4 shadow-lg shadow-accent/20"
                                        >
                                            <Text className="text-stone-950 text-lg font-black">הוסף למלאי</Text>
                                        </TouchableOpacity>
                                    </View>
                                </BlurView>
                            </TouchableOpacity>
                        </SafeAreaView>
                    </TouchableOpacity>
                </Modal>
            </SafeAreaView>
        </View>
    );
}
