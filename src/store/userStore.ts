import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { User, AuthState } from '../types/user';

interface UserStore extends AuthState {
    setUser: (user: User | null) => void;
    setAuth: (user: User, token: string) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    logout: () => Promise<void>;
    fetchProfile: () => Promise<void>;
    initAuth: () => Promise<void>;
    incrementStats: () => Promise<void>;
    hasCompletedOnboarding: boolean;
    completeOnboarding: () => void;
}

export const useUserStore = create<UserStore>()(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
            hasCompletedOnboarding: false,

            completeOnboarding: () => set({ hasCompletedOnboarding: true }),

            setUser: (user) => set({
                user,
                isAuthenticated: !!user,
                isLoading: false,
                error: null
            }),

            setAuth: (user, token) => set({
                user,
                token,
                isAuthenticated: true,
                isLoading: false,
                error: null
            }),

            setLoading: (loading) => set({ isLoading: loading }),

            setError: (error) => set({ error, isLoading: false }),

            logout: async () => {
                try {
                    await SecureStore.deleteItemAsync('token');
                } catch (e) {
                    console.error('Failed to remove token', e);
                }
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    error: null
                });
            },

            initAuth: async () => {
                try {
                    const token = await SecureStore.getItemAsync('token');
                    const currentUser = get().user;

                    if (token && currentUser) {
                        // We have a stored session: optimistically authenticate!
                        set({ token, isAuthenticated: true });
                        // Silently refresh profile data in the background
                        get().fetchProfile();
                    } else {
                        // User needs to log in
                        set({ isAuthenticated: false });
                    }
                } catch (error) {
                    console.error('Error reading token carefully during init', error);
                    set({ isAuthenticated: false });
                }
            },

            fetchProfile: async () => {
                const currentUser = get().user;
                if (!currentUser) return;

                set({ isLoading: true });
                try {
                    const response = await fetch(`http://192.168.1.143:5000/users/profile?email=${currentUser.email}`);
                    const data = await response.json();

                    if (response.ok) {
                        set({
                            user: data,
                            isAuthenticated: true,
                            isLoading: false
                        });
                    } else {
                        set({ error: data.error, isLoading: false });
                    }
                } catch (error) {
                    set({ error: 'Failed to connect to server', isLoading: false });
                }
            },

            incrementStats: async () => {
                const currentUser = get().user;
                if (!currentUser) return;

                // Local update for immediate feedback
                const updatedUser = {
                    ...currentUser,
                    scans: (currentUser.scans || 0) + 1,
                    points: (currentUser.points || 0) + 10
                };
                set({ user: updatedUser });

                try {
                    await fetch('http://192.168.1.143:5000/users/update-stats', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email: currentUser.email, scans: 1, points: 10 }),
                    });
                } catch (error) {
                    console.error('Failed to sync stats with server');
                }
            },
        }),
        {
            name: 'user-storage',
            storage: createJSONStorage(() => AsyncStorage),
            // We omit token from AsyncStorage persistence since we use SecureStore!
            partialize: (state) => ({
                user: state.user,
                hasCompletedOnboarding: state.hasCompletedOnboarding
            }),
        }
    )
);
