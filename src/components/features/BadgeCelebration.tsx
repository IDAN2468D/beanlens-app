import React, { useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { useCoffeeStore } from '../../store/coffeeStore';
import { Award, Coffee, Globe, Moon, X } from 'lucide-react-native';
import Animated, {
    FadeIn,
    FadeOut,
    ZoomIn,
    ZoomOut,
    useAnimatedStyle,
    withSpring,
    withRepeat,
    withSequence
} from 'react-native-reanimated';

const BADGE_DEFINITIONS: Record<string, any> = {
    'first-sip': {
        title: 'לגימה ראשונה',
        description: 'ברוך הבא למסע הקפה שלך! סרקת את הכוס הראשונה.',
        icon: Coffee,
        color: '#6F4E37'
    },
    'enthusiast': {
        title: 'חובב מושבע',
        description: 'כבר 5 סריקות! אתה בדרך להפוך למומחה אמיתי.',
        icon: Award,
        color: '#ECB176'
    },
    'african-explorer': {
        title: 'חוקר אפריקה',
        description: 'החומציות והפרחוניות של אפריקה כבר מוכרות לך היטב.',
        icon: Globe,
        color: '#2D5A27'
    },
    'night-owl': {
        title: 'ציפור לילה',
        description: 'קפאין בשעות המאוחרות? אנחנו לא שופטים.',
        icon: Moon,
        color: '#4B3621'
    }
};

export default function BadgeCelebration() {
    const { lastEarnedBadge, clearLastEarnedBadge } = useCoffeeStore();

    const badge = lastEarnedBadge ? BADGE_DEFINITIONS[lastEarnedBadge] : null;

    if (!badge) return null;

    const Icon = badge.icon;

    return (
        <Modal transparent visible={!!lastEarnedBadge} animationType="fade">
            <View className="flex-1 bg-black/60 items-center justify-center px-10">
                <Animated.View
                    entering={ZoomIn.duration(600).springify()}
                    exiting={ZoomOut.duration(400)}
                    className="bg-white rounded-[40px] p-8 items-center w-full shadow-2xl relative"
                >
                    <TouchableOpacity
                        onPress={clearLastEarnedBadge}
                        className="absolute top-6 right-6 p-2 bg-gray-50 rounded-full"
                    >
                        <X size={16} color="#9CA3AF" />
                    </TouchableOpacity>

                    <View
                        className="w-24 h-24 rounded-[30px] items-center justify-center mb-6"
                        style={{ backgroundColor: `${badge.color}20` }}
                    >
                        <Icon size={48} color={badge.color} />
                    </View>

                    <Text className="text-secondary uppercase font-bold text-[10px] tracking-widest mb-2">
                        הישג חדש נפתח!
                    </Text>

                    <Text className="text-primary text-2xl font-black text-center mb-3">
                        {badge.title}
                    </Text>

                    <Text className="text-secondary text-center leading-6 mb-8 px-4">
                        {badge.description}
                    </Text>

                    <TouchableOpacity
                        onPress={clearLastEarnedBadge}
                        className="bg-primary w-full py-4 rounded-2xl items-center shadow-lg"
                        style={{ backgroundColor: badge.color }}
                    >
                        <Text className="text-white font-black text-lg">איזה כיף!</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </Modal>
    );
}
