import { useState } from 'react';
import { useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import { analyzeCoffeeImage } from '../services/geminiService';
import { analyzeLatteArt } from '../services/latteArtService';
import { useCoffeeStore } from '../store/coffeeStore';
import { useUserStore } from '../store/userStore';
import { useRouter } from 'expo-router';
import { Alert } from 'react-native';

export const useScanner = () => {
    const [permission, requestPermission] = useCameraPermissions();
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [scanMode, setScanMode] = useState<'coffee' | 'latteArt'>('coffee');
    const { addToHistory, setScannedCoffee, addLatteArtScore } = useCoffeeStore();
    const router = useRouter();

    const processImage = async (uri: string) => {
        setIsAnalyzing(true);
        try {
            // Performance Optimization: Resize and compress image
            const manipulatedImage = await manipulateAsync(
                uri,
                [{ resize: { width: 1024 } }],
                { compress: 0.7, format: SaveFormat.JPEG, base64: true }
            );

            const base64 = manipulatedImage.base64 || '';

            if (scanMode === 'coffee') {
                const result = await analyzeCoffeeImage(base64);
                if (result.error) {
                    Alert.alert('שגיאה', result.error);
                } else {
                    const coffeeWithImage = {
                        ...result,
                        imageUri: manipulatedImage.uri
                    };
                    setScannedCoffee(coffeeWithImage);
                    await addToHistory(coffeeWithImage);
                    import('../utils/mailer').then(m => m.mailer.sendScanResultEmail());
                    useUserStore.getState().incrementStats();
                    router.push('/result');
                }
            } else {
                const result = await analyzeLatteArt(`data:image/jpeg;base64,${base64}`);
                addLatteArtScore({
                    id: Math.random().toString(36).substr(2, 9),
                    timestamp: Date.now(),
                    score: result.score,
                    feedback: result.feedback,
                    imageUrl: `data:image/jpeg;base64,${base64}`
                });
                Alert.alert('ציון לאטה ארט', `קיבלת ציון של ${result.score}! \n\n${result.feedback}`, [
                    { text: 'מגניב!', onPress: () => router.back() }
                ]);
            }
        } catch (error) {
            console.error("Scanner Hook Error:", error);
            Alert.alert('שגיאה', 'אירעה שגיאה בניתוח התמונה');
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handlePickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1, // High quality picking, then we manipulate
            base64: false, // Save memory by not loading base64 twice
        });

        if (!result.canceled && result.assets[0].uri) {
            await processImage(result.assets[0].uri);
        }
    };

    return {
        permission,
        requestPermission,
        isAnalyzing,
        scanMode,
        setScanMode,
        processImage,
        handlePickImage,
        navigateBack: () => router.back()
    };
};
