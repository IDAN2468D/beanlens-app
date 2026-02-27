import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { CameraView } from 'expo-camera';
import { X, Zap, Image as ImageIcon, Camera as CameraIcon, Sparkles } from 'lucide-react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useScanner } from '../../hooks/useScanner';

export default function CameraScanner() {
    const cameraRef = useRef<any>(null);
    const {
        permission,
        requestPermission,
        isAnalyzing,
        scanMode,
        setScanMode,
        processImage,
        handlePickImage,
        navigateBack
    } = useScanner();

    if (!permission) return <View className="flex-1 bg-black" />;

    if (!permission.granted) {
        return (
            <View className="flex-1 bg-black items-center justify-center p-10">
                <View className="bg-accent/10 p-8 rounded-[40px] mb-8 border border-accent/20">
                    <CameraIcon size={60} color="#ECB176" strokeWidth={1.5} />
                </View>
                <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-white text-3xl font-black mb-4">גישה למצלמה</Text>
                <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-stone-500 text-center mb-10 text-lg leading-7">כדי לנתח את פולי הקפה שלך בשיא הדיוק הקיסרי, אנחנו צריכים רשות להשתמש במצלמה.</Text>
                <TouchableOpacity
                    onPress={requestPermission}
                    className="bg-accent px-12 py-5 rounded-3xl"
                >
                    <Text style={{ writingDirection: 'rtl' }} className="text-[#1C1917] font-black text-lg">אשר גישה</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleCapture = async () => { /* same logic */ };

    return (
        <View className="flex-1 bg-black">
            <CameraView ref={cameraRef} style={{ flex: 1 }} facing="back">
                <SafeAreaOverlay
                    isAnalyzing={isAnalyzing}
                    scanMode={scanMode}
                    setScanMode={setScanMode}
                    onClose={navigateBack}
                    onCapture={async () => {
                        if (cameraRef.current && !isAnalyzing) {
                            const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
                            if (photo.uri) await processImage(photo.uri);
                        }
                    }}
                    onPick={handlePickImage}
                />
            </CameraView>
        </View>
    );
}

function SafeAreaOverlay({ isAnalyzing, scanMode, setScanMode, onClose, onCapture, onPick }: any) {
    return (
        <View className="flex-1 justify-between p-8">
            {/* Top Bar */}
            <View className="flex-row-reverse items-center justify-between mt-10">
                <TouchableOpacity
                    onPress={onClose}
                    className="w-12 h-12 bg-black/40 rounded-2xl items-center justify-center border border-white/10"
                >
                    <X color="white" size={24} />
                </TouchableOpacity>
                <BlurView intensity={20} tint="dark" className="px-4 py-2 rounded-2xl border border-accent/30 flex-row-reverse items-center">
                    <Sparkles size={14} color="#ECB176" />
                    <Text style={{ writingDirection: 'rtl' }} className="text-accent font-black mr-2 text-[10px] uppercase tracking-widest">{scanMode === 'coffee' ? 'Bean Scanner' : 'Latte Art Analyzer'}</Text>
                </BlurView>
                <View className="w-12" />
            </View>

            {/* Scanning Guide / Frame */}
            <View className="flex-1 items-center justify-center">
                <View className={`w-72 h-72 border-2 border-accent/30 ${scanMode === 'coffee' ? 'rounded-[60px]' : 'rounded-full'} relative items-center justify-center overflow-hidden`}>
                    {/* Corner accents */}
                    {scanMode === 'coffee' && (
                        <>
                            <View className="absolute top-[-2] left-[-2] w-12 h-12 border-t-4 border-l-4 border-accent rounded-tl-[30px]" />
                            <View className="absolute top-[-2] right-[-2] w-12 h-12 border-t-4 border-r-4 border-accent rounded-tr-[30px]" />
                            <View className="absolute bottom-[-2] left-[-2] w-12 h-12 border-b-4 border-l-4 border-accent rounded-bl-[30px]" />
                            <View className="absolute bottom-[-2] right-[-2] w-12 h-12 border-b-4 border-r-4 border-accent rounded-br-[30px]" />
                        </>
                    )}

                    {scanMode === 'latteArt' && (
                        <View className="w-64 h-64 border border-white/10 rounded-full items-center justify-center border-dashed" />
                    )}

                    {isAnalyzing && (
                        <Animated.View entering={FadeIn} className="absolute inset-0 items-center justify-center bg-black/60">
                            <ActivityIndicator size="large" color="#ECB176" />
                            <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-accent font-black mt-4 tracking-widest">מנתח AI...</Text>
                        </Animated.View>
                    )}
                </View>
                <Text style={{ textAlign: 'center', writingDirection: 'rtl' }} className="text-white/60 font-medium mt-8 text-center bg-black/40 px-6 py-2 rounded-full overflow-hidden">
                    {scanMode === 'coffee' ? 'מקם את שקית הקפה במסגרת' : 'מקם את כוס הלאטה במסגרת'}
                </Text>

                {/* Mode Toggle */}
                <View className="bg-black/60 p-2 rounded-3xl flex-row-reverse mt-6 border border-white/5 shadow-2xl">
                    <TouchableOpacity
                        onPress={() => setScanMode('coffee')}
                        className={`px-6 py-2 rounded-2xl ${scanMode === 'coffee' ? 'bg-[#ECB176]' : ''}`}
                    >
                        <Text style={{ writingDirection: 'rtl' }} className={`font-black text-xs ${scanMode === 'coffee' ? 'text-[#1C1917]' : 'text-white'}`}>פולי קפה</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setScanMode('latteArt')}
                        className={`px-6 py-2 rounded-2xl ${scanMode === 'latteArt' ? 'bg-[#ECB176]' : ''}`}
                    >
                        <Text style={{ writingDirection: 'rtl' }} className={`font-black text-xs ${scanMode === 'latteArt' ? 'text-[#1C1917]' : 'text-white'}`}>לאטה ארט</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Bottom Controls */}
            <View className="flex-row-reverse items-center justify-between mb-20 px-4">
                <TouchableOpacity
                    onPress={onPick}
                    disabled={isAnalyzing}
                    className="w-16 h-16 bg-white/10 rounded-full items-center justify-center border border-white/10"
                >
                    <ImageIcon color="white" size={24} />
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={onCapture}
                    disabled={isAnalyzing}
                    className="w-24 h-24 bg-white/10 rounded-full p-2 items-center justify-center border-4 border-accent/50"
                >
                    <View className="w-full h-full bg-accent rounded-full items-center justify-center">
                        {isAnalyzing ? (
                            <ActivityIndicator color="#1C1917" />
                        ) : (
                            <View className="w-6 h-6 bg-white/20 rounded-full border-2 border-[#1C1917]" />
                        )}
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    className="w-16 h-16 bg-white/10 rounded-full items-center justify-center border border-white/10"
                >
                    <Zap color="white" size={24} />
                </TouchableOpacity>
            </View>
        </View>
    );
}
