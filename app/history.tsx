import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HistoryList from '../src/components/features/HistoryList';
import HistoryStats from '../src/components/features/HistoryStats';
import BadgesSection from '../src/components/features/BadgesSection';
import { ChevronLeft } from 'lucide-react-native';
import { useHistory } from '../src/hooks/useHistory';

export default function HistoryScreen() {
    const { navigateBack } = useHistory();

    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <View className="flex-row items-center justify-between px-6 py-6 bg-white shadow-sm z-10">
                <View className="flex-row items-center">
                    <TouchableOpacity
                        onPress={navigateBack}
                        className="p-2 bg-primary/5 rounded-xl mr-3"
                    >
                        <ChevronLeft color="#6F4E37" size={24} />
                    </TouchableOpacity>
                    <View>
                        <Text className="text-2xl font-black text-primary">היסטוריה</Text>
                        <Text className="text-xs text-secondary/60">יומן טעימות הקפה שלך</Text>
                    </View>
                </View>
            </View>
            <HistoryStats />
            <BadgesSection />
            <HistoryList />
        </SafeAreaView>
    );
}
