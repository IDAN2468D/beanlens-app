import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Globe, Coffee, ChevronLeft, Sparkles, Calendar } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';

// ─── Component Interface ───────────────────────────────────────────
interface HistoryItem {
    id: string;
    brand: string;
    originCountry?: string;
    timestamp: number;
    notes?: string;
    rating?: number;
}

interface ScanHistoryProps {
    data: HistoryItem[];
    onItemPress: (item: HistoryItem) => void;
    onViewAll: () => void;
}

// ─── Organized ScanHistory Component ──────────────────────────────
export const ScanHistory: React.FC<ScanHistoryProps> = ({ data, onItemPress, onViewAll }) => {
    if (!data || data.length === 0) return null;

    return (
        <View style={styles.container}>
            {/* Header: Organized & RTL */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onViewAll} activeOpacity={0.6}>
                    <Text style={styles.viewAllText}>צפה בכל</Text>
                </TouchableOpacity>
                <Text style={styles.sectionTitle}>סריקות אחרונות</Text>
            </View>

            {/* Vertical List: Clean Journal Structure */}
            <View style={styles.listContainer}>
                {data.slice(0, 3).map((item, index) => (
                    <Animated.View
                        key={item.id}
                        entering={FadeInUp.delay(index * 150).springify().damping(20)}
                    >
                        <TouchableOpacity
                            style={styles.card}
                            onPress={() => onItemPress(item)}
                            activeOpacity={0.88}
                        >
                            <LinearGradient
                                colors={['rgba(255, 255, 255, 0.04)', 'rgba(255, 255, 255, 0.01)']}
                                style={StyleSheet.absoluteFill}
                            />

                            <View style={styles.cardInner}>
                                {/* 1. Right Side: Anchor Icon */}
                                <View style={styles.rightAnchor}>
                                    <View style={styles.iconCircle}>
                                        <Coffee size={18} color="#ECB176" />
                                    </View>
                                </View>

                                {/* 2. Center: Primary Content Row (RTL Aligned) */}
                                <View style={styles.centerContent}>
                                    <Text style={styles.brandName} numberOfLines={1}>
                                        {item.brand}
                                    </Text>

                                    <Text style={styles.notesText} numberOfLines={1}>
                                        {item.notes || 'פרופיל טעמים עשיר ומאוזן'}
                                    </Text>

                                    <View style={styles.metaRow}>
                                        <View style={styles.metaItem}>
                                            <Sparkles size={11} color="#ECB176" />
                                            <Text style={[styles.metaText, { color: '#ECB176' }]}>98% AI</Text>
                                        </View>
                                        <View style={styles.metaDivider} />
                                        <View style={styles.metaItem}>
                                            <Calendar size={11} color="#78716C" />
                                            <Text style={styles.metaText}>
                                                {new Date(item.timestamp).toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' })}
                                            </Text>
                                        </View>
                                    </View>
                                </View>

                                {/* 3. Left Side: Action Indication */}
                                <View style={styles.leftAction}>
                                    <ChevronLeft size={18} color="#57534E" />
                                </View>
                            </View>
                        </TouchableOpacity>
                    </Animated.View>
                ))}
            </View>
        </View>
    );
};

// ─── Organized Styles (Elite RTL) ──────────────────────────────────
const styles = StyleSheet.create({
    container: {
        marginTop: 15,
        marginBottom: 20
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 6,
        marginBottom: 16,
    },
    sectionTitle: {
        color: '#FFF',
        fontSize: 19,
        fontWeight: '900',
        letterSpacing: -0.2
    },
    viewAllText: {
        color: '#ECB176',
        fontSize: 13,
        fontWeight: '700',
    },
    listContainer: {
        gap: 14,
    },
    card: {
        minHeight: 115,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1.2,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        backgroundColor: 'rgba(25, 23, 22, 0.4)',
    },
    cardInner: {
        flex: 1,
        flexDirection: 'row-reverse', // Put anchor on the right for RTL
        alignItems: 'center',
        padding: 18,
    },
    rightAnchor: {
        marginLeft: 0,
        marginRight: 0,
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: 'rgba(236, 177, 118, 0.08)',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 16
    },
    centerContent: {
        flex: 1,
        alignItems: 'flex-end', // Force text to start from the right
        justifyContent: 'center',
    },
    brandName: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '900',
        textAlign: 'right',
        writingDirection: 'rtl',
        marginBottom: 4,
    },
    notesText: {
        color: '#D4D4D4',
        fontSize: 13,
        fontWeight: '500',
        textAlign: 'right',
        writingDirection: 'rtl',
        lineHeight: 18,
        marginBottom: 10,
    },
    metaRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 10,
    },
    metaItem: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 5,
    },
    metaText: {
        color: '#78716C',
        fontSize: 11,
        fontWeight: '800',
        textAlign: 'right',
        writingDirection: 'rtl',
    },
    metaDivider: {
        width: 3,
        height: 3,
        borderRadius: 1.5,
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
    },
    leftAction: {
        paddingLeft: 10,
    }
});
