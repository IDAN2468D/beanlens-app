import React, { useState, useRef } from 'react';
import {
    View, Text, TouchableOpacity, TextInput, ScrollView,
    KeyboardAvoidingView, Platform, ActivityIndicator, StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Send, Bot, User as UserIcon, Coffee } from 'lucide-react-native';
import Animated, { FadeInUp, FadeInDown, SlideInRight, SlideInLeft } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useCoffeeStore } from '../src/store/coffeeStore';
import { chatWithCoffee, ChatMessage } from '../src/services/geminiService';

const QUICK_QUESTIONS = [
    'איזה חלב יתאים לזה?',
    'כמה קפאין יש?',
    'אילו קינוחים מתאימים?',
    'מה ההבדל מ-Espresso?',
    'כמה גרם לכוס?',
];

export default function CoffeeChatScreen() {
    const router = useRouter();
    const { scannedCoffee } = useCoffeeStore();
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<ScrollView>(null);

    const sendMessage = async (text?: string) => {
        const msg = (text || input).trim();
        if (!msg || !scannedCoffee || isLoading) return;

        const userMsg: ChatMessage = { role: 'user', text: msg };
        const newHistory = [...messages, userMsg];
        setMessages(newHistory);
        setInput('');
        setIsLoading(true);

        // Scroll to bottom
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);

        try {
            const reply = await chatWithCoffee(scannedCoffee, messages, msg);
            const botMsg: ChatMessage = { role: 'model', text: reply };
            setMessages([...newHistory, botMsg]);
        } catch {
            setMessages([...newHistory, { role: 'model', text: 'מצטערים, הייתה שגיאה. נסה שוב.' }]);
        } finally {
            setIsLoading(false);
            setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 150);
        }
    };

    if (!scannedCoffee) {
        return (
            <View style={styles.container}>
                <LinearGradient colors={['#0C0A09', '#1C1917', '#0C0A09']} style={StyleSheet.absoluteFill} />
                <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <Coffee size={48} color="#ECB176" />
                    <Text style={styles.emptyText}>סרוק קפה כדי להתחיל שיחה</Text>
                    <TouchableOpacity onPress={() => router.back()} style={styles.emptyBtn}>
                        <Text style={styles.emptyBtnText}>חזרה</Text>
                    </TouchableOpacity>
                </SafeAreaView>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <LinearGradient colors={['#0C0A09', '#1C1917', '#0C0A09']} style={StyleSheet.absoluteFill} />

            <SafeAreaView style={{ flex: 1 }}>
                {/* Header */}
                <Animated.View entering={FadeInDown.duration(600)} style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <ChevronLeft color="white" size={24} style={{ transform: [{ rotate: '180deg' }] }} />
                    </TouchableOpacity>
                    <View style={styles.headerCenter}>
                        <Text style={styles.headerName} numberOfLines={1}>{scannedCoffee.brand}</Text>
                        <Text style={styles.headerSub}>הבריסטה האישי שלך</Text>
                    </View>
                    <View style={styles.botAvatar}>
                        <Bot color="#ECB176" size={22} />
                        <View style={styles.onlineDot} />
                    </View>
                </Animated.View>

                {/* Context Card */}
                <Animated.View entering={FadeInDown.delay(200)} style={styles.contextCard}>
                    <BlurView intensity={15} tint="dark" style={styles.contextBlur}>
                        <Text style={styles.contextOrigin}>
                            {scannedCoffee.originCountry} · {scannedCoffee.notes?.split(',')[0]}
                        </Text>
                    </BlurView>
                </Animated.View>

                {/* Messages */}
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={0}
                >
                    <ScrollView
                        ref={scrollRef}
                        style={{ flex: 1 }}
                        contentContainerStyle={{ padding: 16, paddingBottom: 10 }}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Welcome bubble */}
                        {messages.length === 0 && (
                            <Animated.View entering={FadeInUp.delay(400)} style={styles.welcomeBubble}>
                                <Bot size={20} color="#ECB176" />
                                <Text style={styles.welcomeText}>
                                    שלום! אני כאן כדי לעזור לך להכיר את {scannedCoffee.brand} טוב יותר. שאל אותי כל שאלה על הקפה הזה! ☕
                                </Text>
                            </Animated.View>
                        )}

                        {/* Messages list */}
                        {messages.map((msg, idx) => {
                            const isUser = msg.role === 'user';
                            const AnimView = isUser ? Animated.View : Animated.View;
                            return (
                                <Animated.View
                                    key={idx}
                                    entering={isUser ? SlideInRight.duration(300) : SlideInLeft.duration(400)}
                                    style={[styles.messageRow, isUser ? styles.messageRowUser : styles.messageRowBot]}
                                >
                                    {!isUser && (
                                        <View style={styles.botAvatarSmall}>
                                            <Bot size={14} color="#ECB176" />
                                        </View>
                                    )}
                                    <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleBot]}>
                                        <Text style={[styles.bubbleText, isUser && styles.bubbleTextUser]}>
                                            {msg.text}
                                        </Text>
                                    </View>
                                    {isUser && (
                                        <View style={styles.userAvatarSmall}>
                                            <UserIcon size={14} color="#1C1917" />
                                        </View>
                                    )}
                                </Animated.View>
                            );
                        })}

                        {/* Loading indicator */}
                        {isLoading && (
                            <Animated.View entering={FadeInUp} style={[styles.messageRow, styles.messageRowBot]}>
                                <View style={styles.botAvatarSmall}>
                                    <Bot size={14} color="#ECB176" />
                                </View>
                                <View style={[styles.bubble, styles.bubbleBot, styles.loadingBubble]}>
                                    <ActivityIndicator size="small" color="#ECB176" />
                                </View>
                            </Animated.View>
                        )}
                    </ScrollView>

                    {/* Quick Questions */}
                    {messages.length === 0 && (
                        <Animated.ScrollView
                            entering={FadeInUp.delay(600)}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.quickContainer}
                        >
                            {QUICK_QUESTIONS.map((q, i) => (
                                <TouchableOpacity
                                    key={i}
                                    onPress={() => sendMessage(q)}
                                    style={styles.quickChip}
                                >
                                    <Text style={styles.quickChipText}>{q}</Text>
                                </TouchableOpacity>
                            ))}
                        </Animated.ScrollView>
                    )}

                    {/* Input */}
                    <Animated.View entering={FadeInUp} style={styles.inputBar}>
                        <TextInput
                            value={input}
                            onChangeText={setInput}
                            placeholder="שאל על הקפה..."
                            placeholderTextColor="#555"
                            style={styles.input}
                            textAlign="right"
                            multiline
                            onSubmitEditing={() => sendMessage()}
                            blurOnSubmit={false}
                        />
                        <TouchableOpacity
                            onPress={() => sendMessage()}
                            disabled={!input.trim() || isLoading}
                            style={[styles.sendBtn, (!input.trim() || isLoading) && styles.sendBtnDisabled]}
                        >
                            <Send size={18} color={input.trim() && !isLoading ? '#1C1917' : '#555'} />
                        </TouchableOpacity>
                    </Animated.View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0C0A09' },

    header: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, gap: 12 },
    backBtn: { width: 44, height: 44, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
    headerCenter: { flex: 1, alignItems: 'center' },
    headerName: { color: '#fff', fontSize: 16, fontWeight: '900', textAlign: 'center' },
    headerSub: { color: '#78716C', fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
    botAvatar: { width: 44, height: 44, backgroundColor: 'rgba(236,177,118,0.1)', borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(236,177,118,0.2)', position: 'relative' },
    onlineDot: { position: 'absolute', bottom: 6, right: 6, width: 8, height: 8, borderRadius: 4, backgroundColor: '#10B981', borderWidth: 1.5, borderColor: '#0C0A09' },

    contextCard: { marginHorizontal: 20, marginBottom: 8, borderRadius: 16, overflow: 'hidden' },
    contextBlur: { paddingHorizontal: 16, paddingVertical: 8, alignItems: 'center', borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
    contextOrigin: { color: '#ECB176', fontSize: 11, fontWeight: '800', textAlign: 'center' },

    welcomeBubble: { flexDirection: 'row-reverse', gap: 10, alignItems: 'flex-start', padding: 16, backgroundColor: 'rgba(236,177,118,0.06)', borderRadius: 20, borderWidth: 1, borderColor: 'rgba(236,177,118,0.15)', marginBottom: 12 },
    welcomeText: { flex: 1, color: '#D4C4B0', fontSize: 14, lineHeight: 22, textAlign: 'right' },

    messageRow: { flexDirection: 'row-reverse', alignItems: 'flex-end', gap: 8, marginBottom: 12 },
    messageRowUser: { justifyContent: 'flex-start' },
    messageRowBot: { justifyContent: 'flex-end' },

    botAvatarSmall: { width: 28, height: 28, backgroundColor: 'rgba(236,177,118,0.12)', borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(236,177,118,0.2)' },
    userAvatarSmall: { width: 28, height: 28, backgroundColor: '#ECB176', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },

    bubble: { maxWidth: '75%', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20 },
    bubbleBot: { backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)', borderBottomRightRadius: 6 },
    bubbleUser: { backgroundColor: '#ECB176', borderBottomLeftRadius: 6 },
    bubbleText: { color: '#D4C4B0', fontSize: 14, lineHeight: 22, textAlign: 'right' },
    bubbleTextUser: { color: '#1C1917', fontWeight: '700' },
    loadingBubble: { paddingHorizontal: 20 },

    quickContainer: { paddingHorizontal: 16, gap: 8, paddingBottom: 10, flexDirection: 'row-reverse' },
    quickChip: { backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
    quickChipText: { color: '#A8A29E', fontSize: 12, fontWeight: '700' },

    inputBar: { flexDirection: 'row-reverse', alignItems: 'flex-end', gap: 10, paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', backgroundColor: 'rgba(12,10,9,0.9)' },
    input: { flex: 1, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, color: '#fff', fontSize: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', maxHeight: 100 },
    sendBtn: { width: 44, height: 44, backgroundColor: '#ECB176', borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
    sendBtnDisabled: { backgroundColor: 'rgba(255,255,255,0.06)' },

    emptyText: { color: '#78716C', fontSize: 16, fontWeight: '700', marginTop: 16, textAlign: 'center' },
    emptyBtn: { marginTop: 20, backgroundColor: 'rgba(236,177,118,0.1)', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(236,177,118,0.2)' },
    emptyBtnText: { color: '#ECB176', fontWeight: '900' },
});
