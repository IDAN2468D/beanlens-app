import React from 'react';
import { Tabs, useRouter } from 'expo-router';
import { Coffee, ScanLine, Camera, User, Bot } from 'lucide-react-native';
import { View, TouchableOpacity, StyleSheet, Dimensions, Platform, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
    useAnimatedStyle,
    withSpring,
    useSharedValue,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const BAR_WIDTH = width - 40;
const TAB_COUNT = 5;
const TAB_WIDTH = BAR_WIDTH / TAB_COUNT;

// ─── Custom Tab Bar Implementation ──────────────────────────────────
function CustomBottomTabBar({ state, descriptors, navigation }: any) {
    const insets = useSafeAreaInsets();
    const { options } = descriptors[state.routes[state.index].key];
    if (options.tabBarStyle?.display === 'none') return null;

    const translateX = useSharedValue(state.index * TAB_WIDTH);

    React.useEffect(() => {
        translateX.value = withSpring(state.index * TAB_WIDTH, {
            damping: 20,
            stiffness: 150,
        });
    }, [state.index]);

    const slidingStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    const renderTab = (route: any, index: number) => {
        const isFocused = state.index === index;
        const { options } = descriptors[route.key];

        const onPress = () => {
            const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
            });

            if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

            if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
            }
        };

        const Icon = index === 0 ? Coffee :
            index === 1 ? ScanLine :
                index === 2 ? Camera :
                    index === 3 ? Bot : User;

        return (
            <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={styles.tabItem}
                activeOpacity={0.5}
            >
                <Icon
                    size={22}
                    color={isFocused ? "#ECB176" : "rgba(120, 113, 108, 0.6)"}
                    strokeWidth={isFocused ? 2.5 : 2}
                />
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.barPositioner, { bottom: Math.max(insets.bottom + 10, 20) }]}>
            <View style={styles.barBackground}>
                <BlurView intensity={90} tint="dark" style={StyleSheet.absoluteFill} />

                {/* Under-Icon Pill Indicator */}
                <Animated.View style={[styles.indicatorPill, slidingStyle]} />

                <View style={styles.tabsContainer}>
                    {state.routes.map((route: any, index: number) => renderTab(route, index))}
                </View>
            </View>
        </View>
    );
}

export default function TabLayout() {
    return (
        <Tabs
            tabBar={(props) => <CustomBottomTabBar {...props} />}
            screenOptions={{
                headerShown: false,
            }}
        >
            <Tabs.Screen name="index" options={{ title: 'בית' }} />
            <Tabs.Screen name="history" options={{ title: 'היסטוריה' }} />
            <Tabs.Screen
                name="scanner"
                options={{
                    title: 'סורק',
                    tabBarStyle: { display: 'none' }
                }}
            />
            <Tabs.Screen name="cyber" options={{ title: 'סייבר' }} />
            <Tabs.Screen name="profile" options={{ title: 'פרופיל' }} />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    barPositioner: {
        position: 'absolute',
        alignSelf: 'center',
        width: BAR_WIDTH,
        height: 70,
        zIndex: 1000,
    },
    barBackground: {
        flex: 1,
        borderRadius: 26,
        backgroundColor: 'rgba(12, 10, 9, 0.8)',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(236, 177, 118, 0.1)',
    },
    tabsContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    tabItem: {
        flex: 1,
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    indicatorPill: {
        position: 'absolute',
        width: TAB_WIDTH,
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    }
});
