import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { Coffee, Lock, Mail, ArrowRight, Sparkles, Eye, EyeOff } from 'lucide-react-native';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../src/hooks/useAuth';

const LoginScreen = () => {
    const {
        email,
        setEmail,
        password,
        setPassword,
        showPassword,
        setShowPassword,
        isLoading,
        error,
        handleLogin,
        animatedBtnStyle,
        router
    } = useAuth();

    return (
        <View className="flex-1 bg-black">
            <StatusBar style="light" />
            <LinearGradient
                colors={['#0C0A09', '#1C1917', '#0C0A09']}
                className="absolute inset-0"
            />

            {/* Ambient Background Elements */}
            <View className="absolute top-[-50] right-[-50] w-64 h-64 bg-[#A67B5B]/5 rounded-full blur-[100px]" />
            <View className="absolute bottom-[-100] left-[-100] w-96 h-96 bg-[#A67B5B]/10 rounded-full blur-[120px]" />

            <SafeAreaView className="flex-1">
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    className="flex-1"
                >
                    <ScrollView
                        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24 }}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Hero Section */}
                        <Animated.View entering={FadeInUp.duration(1000).springify()} className="items-center mb-12">
                            <View className="relative">
                                <View className="bg-[#A67B5B]/15 p-7 rounded-[45px] border border-[#A67B5B]/30 shadow-2xl shadow-[#A67B5B]/20">
                                    <Coffee size={64} color="#ECB176" strokeWidth={1.2} />
                                </View>
                                <Animated.View
                                    entering={FadeInDown.delay(600).duration(800)}
                                    className="absolute -top-2 -right-2 bg-[#A67B5B] p-2 rounded-full border-4 border-black"
                                >
                                    <Sparkles size={14} color="#1C1917" />
                                </Animated.View>
                            </View>

                            <Text className="text-white text-5xl font-black mt-6 tracking-tighter">BeanLens</Text>
                            <Text className="text-[#A67B5B]/60 text-lg font-medium tracking-widest uppercase mt-2">Professional Analysis</Text>
                        </Animated.View>

                        {/* Glassmorphic Auth Card */}
                        <Animated.View entering={FadeInDown.delay(400).duration(1000)} className="overflow-hidden rounded-[40px] border border-white/10">
                            <BlurView intensity={20} tint="dark" className="p-8">
                                <Text className="text-white text-2xl font-bold mb-8 text-right pr-2">התחברות למערכת</Text>

                                {!!error && (
                                    <Animated.View
                                        entering={FadeInUp}
                                        className="bg-red-500/10 p-4 rounded-2xl border border-red-500/20 mb-6"
                                    >
                                        <Text className="text-red-400 text-center font-bold text-sm">{error}</Text>
                                    </Animated.View>
                                )}

                                <View className="space-y-5">
                                    {/* Email Field */}
                                    <View className="bg-white/5 rounded-2xl border border-white/10 px-5 flex-row items-center h-16">
                                        <TextInput
                                            placeholder="אימייל"
                                            placeholderTextColor="rgba(255,255,255,0.3)"
                                            className="flex-1 text-white text-lg mr-4 text-right"
                                            value={email}
                                            onChangeText={setEmail}
                                            keyboardType="email-address"
                                            autoCapitalize="none"
                                        />
                                        <Mail size={18} color="#ECB176" opacity={0.6} />
                                    </View>

                                    {/* Password Field */}
                                    <View className="bg-white/5 rounded-2xl border border-white/10 px-5 flex-row items-center h-16 mt-4">
                                        <TouchableOpacity
                                            onPress={() => setShowPassword(!showPassword)}
                                            className="pr-2"
                                        >
                                            {showPassword ? (
                                                <EyeOff size={18} color="#ECB176" opacity={0.6} />
                                            ) : (
                                                <Eye size={18} color="#ECB176" opacity={0.6} />
                                            )}
                                        </TouchableOpacity>
                                        <TextInput
                                            placeholder="סיסמה"
                                            placeholderTextColor="rgba(255,255,255,0.3)"
                                            className="flex-1 text-white text-lg mx-4 text-right"
                                            value={password}
                                            onChangeText={setPassword}
                                            secureTextEntry={!showPassword}
                                        />
                                        <Lock size={18} color="#ECB176" opacity={0.6} />
                                    </View>

                                    {/* Action Button */}
                                    <Animated.View style={animatedBtnStyle}>
                                        <TouchableOpacity
                                            onPress={handleLogin}
                                            disabled={isLoading}
                                            className="mt-8 overflow-hidden rounded-2xl"
                                        >
                                            <LinearGradient
                                                colors={['#ECB176', '#D99A5B']}
                                                start={{ x: 0, y: 0 }}
                                                end={{ x: 1, y: 1 }}
                                                className="h-16 flex-row items-center justify-center"
                                            >
                                                <Text className="text-[#1C1917] text-xl font-black mr-2">
                                                    {isLoading ? 'מתחבר...' : 'כניסה'}
                                                </Text>{!isLoading && <ArrowRight size={20} color="#1C1917" strokeWidth={3} />}
                                            </LinearGradient>
                                        </TouchableOpacity>
                                    </Animated.View>

                                    <TouchableOpacity
                                        onPress={() => router.push('/register')}
                                        className="mt-6 py-2 items-center"
                                    >
                                        <Text className="text-stone-400 text-sm">
                                            אין לך חשבון? <Text className="text-[#A67B5B] font-bold">הצטרף לקהילה</Text>
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </BlurView>
                        </Animated.View>

                        {/* Footer Info */}
                        <Text className="text-stone-600 text-center text-xs mt-12 font-medium uppercase tracking-widest">
                            Built for Coffee Enthusiasts v1.0.4
                        </Text>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
};

export default LoginScreen;
