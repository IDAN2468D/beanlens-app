import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ShoppingCart, Star, Filter, Coffee, Wrench } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useShop } from '../src/hooks/useShop';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width / 2 - 24;

const CATEGORIES = [
    { id: 'all', label: 'הכל', icon: Filter },
    { id: 'beans', label: 'פולים', icon: Coffee },
    { id: 'equipment', label: 'ציוד', icon: Wrench },
];

export default function ShopScreen() {
    const { category, setCategory, filteredProducts, cartCount, addToCart, navigateBack } = useShop();

    return (
        <View className="flex-1 bg-stone-950">
            <LinearGradient
                colors={['#0C0A09', '#1C1917', '#0C0A09']}
                className="absolute inset-0"
            />

            <SafeAreaView className="flex-1">
                {/* Header */}
                <View className="flex-row items-center justify-between px-6 py-4">
                    <TouchableOpacity onPress={navigateBack} className="w-12 h-12 bg-white/5 rounded-2xl border border-white/10 items-center justify-center mr-3">
                        <ChevronLeft color="white" size={24} />
                    </TouchableOpacity>
                    <View className="flex-1 flex-row justify-end mr-4">
                        <View className="items-end">
                            <Text className="text-white text-xl font-black">Shop</Text>
                            <Text className="text-[#A67B5B]/80 text-xs">חנות הקפה של BeanLens</Text>
                        </View>
                    </View>

                    <TouchableOpacity className="relative w-12 h-12 bg-white/5 rounded-2xl border border-white/10 items-center justify-center">
                        <ShoppingCart color="#A67B5B" size={20} />
                        {cartCount > 0 && (
                            <View className="absolute -top-2 -right-2 bg-[#ECB176] w-6 h-6 rounded-full items-center justify-center border-2 border-stone-950">
                                <Text className="text-stone-900 text-xs font-black">{cartCount}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Category Filter */}
                <View className="flex-row justify-end px-6 py-4">
                    {CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const isSelected = category === cat.id;
                        return (
                            <TouchableOpacity
                                key={cat.id}
                                onPress={() => setCategory(cat.id)}
                                className={`flex-row-reverse items-center px-5 py-2.5 rounded-full ml-3 border ${isSelected ? 'bg-[#A67B5B] border-[#A67B5B]' : 'bg-white/5 border-white/10'}`}
                            >
                                <Icon size={16} color={isSelected ? 'white' : '#A67B5B'} />
                                <Text className={`font-bold mr-2 ${isSelected ? 'text-white' : 'text-[#A67B5B]'}`}>{cat.label}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Products List */}
                <FlatList
                    data={filteredProducts}
                    numColumns={2}
                    keyExtractor={(item) => item.id}
                    contentContainerClassName="px-6 pb-20 pt-4"
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                        <Animated.View
                            entering={FadeInDown.delay(index * 100)}
                            className="bg-white/5 rounded-[32px] p-5 mb-5 border border-white/10"
                            style={{ width: ITEM_WIDTH }}
                        >
                            <View className="relative">
                                <Image
                                    source={{ uri: item.image }}
                                    className="w-full h-32 rounded-2xl mb-4 bg-stone-900"
                                    resizeMode="cover"
                                />
                                <View className="absolute top-2 right-2 flex-row items-center bg-black/60 px-2 py-1 rounded-full backdrop-blur-md">
                                    <Star size={10} color="#ECB176" fill="#ECB176" />
                                    <Text className="text-white text-[10px] ml-1 font-bold">{item.rating}</Text>
                                </View>
                            </View>

                            <Text className="text-white font-bold text-sm mb-1 text-right" numberOfLines={1}>{item.name}</Text>
                            <Text className="text-stone-500 text-[10px] mb-3 text-right font-medium" numberOfLines={1}>{item.brand}</Text>

                            <View className="flex-row-reverse items-center justify-between mt-auto">
                                <Text className="text-[#ECB176] font-black text-lg">{item.currency}{item.price}</Text>
                                <TouchableOpacity
                                    onPress={() => addToCart(item.id)}
                                    className="bg-[#A67B5B] w-10 h-10 rounded-xl items-center justify-center shadow-lg shadow-[#A67B5B]/20"
                                >
                                    <ShoppingCart color="white" size={16} />
                                </TouchableOpacity>
                            </View>
                        </Animated.View>
                    )}
                />
            </SafeAreaView>
        </View>
    );
}
