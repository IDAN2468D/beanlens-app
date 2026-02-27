import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { TrendingUp, Calendar, Star, Globe } from 'lucide-react-native';
import { useCoffeeStore } from '../../store/coffeeStore';

const { width } = Dimensions.get('window');
const BAR_MAX_H = 60;

const DAY_LABELS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];

function WeeklyBar({ data }: { data: number[] }) {
    const maxVal = Math.max(...data, 1);

    return (
        <View style={barStyles.wrapper}>
            {data.map((val, i) => {
                const isToday = i === 6; // last item = today
                const height = Math.max((val / maxVal) * BAR_MAX_H, 4);
                return (
                    <View key={i} style={barStyles.col}>
                        <Text style={barStyles.value}>{val > 0 ? val : ''}</Text>
                        <View style={[barStyles.barTrack]}>
                            <Animated.View
                                entering={FadeInDown.delay(i * 60)}
                                style={[
                                    barStyles.barFill,
                                    { height },
                                    isToday && barStyles.barToday,
                                ]}
                            />
                        </View>
                        <Text style={[barStyles.dayLabel, isToday && barStyles.dayLabelToday]}>
                            {DAY_LABELS[i]}
                        </Text>
                    </View>
                );
            })}
        </View>
    );
}

export default function MonthlyStats() {
    const { getMonthlyStats, history } = useCoffeeStore();

    if (history.length === 0) return null;

    const { scansThisMonth, avgRating, topCountry, weeklyData } = getMonthlyStats();

    // Get month name in Hebrew
    const monthNames = [
        "ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני",
        "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"
    ];
    const now = new Date();
    const monthName = monthNames[now.getMonth()];

    return (
        <Animated.View entering={FadeInDown.delay(150)} style={styles.card}>
            <BlurView intensity={12} tint="dark" style={styles.blur}>

                {/* Title */}
                <View style={styles.titleRow}>
                    <Calendar size={16} color="#ECB176" />
                    <Text style={styles.title}>סטטיסטיקות {monthName} {now.getFullYear()}</Text>
                </View>

                {/* Weekly Bars */}
                <WeeklyBar data={weeklyData} />

                {/* Stats Row */}
                <View style={styles.statsRow}>
                    <View style={styles.statChip}>
                        <TrendingUp size={14} color="#10B981" />
                        <Text style={styles.statValue}>{scansThisMonth}</Text>
                        <Text style={styles.statLabel}>סריקות</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.statChip}>
                        <Star size={14} color="#ECB176" fill="#ECB176" />
                        <Text style={styles.statValue}>{avgRating.toFixed(1)}</Text>
                        <Text style={styles.statLabel}>דירוג ממוצע</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.statChip}>
                        <Globe size={14} color="#A78BFA" />
                        <Text style={[styles.statValue, { fontSize: 13 }]} numberOfLines={1}>{topCountry}</Text>
                        <Text style={styles.statLabel}>מוביל</Text>
                    </View>
                </View>

            </BlurView>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    card: {
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 28,
        overflow: 'hidden',
    },
    blur: {
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.06)',
        backgroundColor: 'rgba(255,255,255,0.02)',
    },
    titleRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 8,
        marginBottom: 20,
    },
    title: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '900',
        textAlign: 'right',
    },
    statsRow: {
        flexDirection: 'row-reverse',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    statChip: {
        flex: 1,
        alignItems: 'center',
        gap: 2,
    },
    statValue: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '900',
    },
    statLabel: {
        color: '#555',
        fontSize: 9,
        fontWeight: '800',
        textTransform: 'uppercase',
    },
    divider: {
        width: 1,
        height: 24,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
});

const barStyles = StyleSheet.create({
    wrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 100,
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    col: {
        alignItems: 'center',
        width: 30,
    },
    value: {
        color: '#ECB176',
        fontSize: 10,
        fontWeight: '900',
        marginBottom: 4,
    },
    barTrack: {
        width: 12,
        height: BAR_MAX_H,
        backgroundColor: 'rgba(255,255,255,0.04)',
        borderRadius: 6,
        justifyContent: 'flex-end',
        overflow: 'hidden',
    },
    barFill: {
        width: '100%',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 6,
    },
    barToday: {
        backgroundColor: '#ECB176',
        shadowColor: '#ECB176',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
    },
    dayLabel: {
        color: '#444',
        fontSize: 10,
        fontWeight: '700',
        marginTop: 8,
    },
    dayLabelToday: {
        color: '#ECB176',
        fontWeight: '900',
    },
});
