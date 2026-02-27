import { Stack, useRouter, useSegments } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import "../global.css";
import { useUserStore } from "../src/store/userStore";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

import BadgeCelebration from "../src/components/features/BadgeCelebration";

import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
    const [loaded] = useFonts({
        // Add custom fonts here if needed
    });

    const isAuthenticated = useUserStore(state => state.isAuthenticated);
    const hasCompletedOnboarding = useUserStore(state => state.hasCompletedOnboarding);
    const initAuth = useUserStore(state => state.initAuth);
    const segments = useSegments();
    const router = useRouter();
    const [isNavigationReady, setIsNavigationReady] = useState(false);
    const [isAuthRestored, setIsAuthRestored] = useState(false);
    const hasHydrated = useUserStore.persist?.hasHydrated();

    useEffect(() => {
        // Run initAuth once to verify local tokens, then flag as restored
        initAuth().finally(() => {
            setIsAuthRestored(true);
        });
    }, [initAuth]);

    useEffect(() => {
        // Hide splash only when EVERYTHING is ready (including auth check)
        if (loaded && hasHydrated && isNavigationReady && isAuthRestored) {
            SplashScreen.hideAsync();
        }
    }, [loaded, hasHydrated, isNavigationReady, isAuthRestored]);

    useEffect(() => {
        setIsNavigationReady(true);
    }, []);

    useEffect(() => {
        if (!loaded || !isNavigationReady || !hasHydrated || !isAuthRestored) return;

        const inAuthGroup = segments[0] === '(tabs)';
        const isPublicScreen = segments[0] === 'login' || segments[0] === 'register';
        const isOnboarding = segments[0] === 'onboarding';

        // 1. New User: Force Onboarding
        if (!hasCompletedOnboarding) {
            if (!isOnboarding) {
                router.replace('/onboarding');
            }
            return;
        }

        // 2. User finished onboarding but not logged in
        if (!isAuthenticated) {
            if (!isPublicScreen && !isOnboarding) {
                router.replace('/login');
            }
            return;
        }

        // 3. User is logged in: Don't allow access to public/onboarding screens
        if (isAuthenticated && (isPublicScreen || isOnboarding || !segments[0])) {
            router.replace('/(tabs)');
        }
    }, [isAuthenticated, hasCompletedOnboarding, segments, loaded, isNavigationReady, hasHydrated, isAuthRestored]);

    return (
        <>
            <StatusBar style="light" translucent backgroundColor="transparent" />
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="onboarding" options={{ headerShown: false }} />
                <Stack.Screen name="login" options={{ headerShown: false }} />
                <Stack.Screen name="register" options={{ headerShown: false }} />
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="result" options={{ presentation: 'modal' }} />
                <Stack.Screen name="account" options={{ presentation: 'modal' }} />
                <Stack.Screen name="notifications" options={{ presentation: 'modal' }} />
                <Stack.Screen name="security" options={{ presentation: 'modal' }} />
                <Stack.Screen name="timer" options={{ presentation: 'modal' }} />
                <Stack.Screen name="brew" options={{ presentation: 'modal' }} />
            </Stack>
            <BadgeCelebration />
        </>
    );
}
