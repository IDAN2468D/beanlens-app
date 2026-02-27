import { useState } from 'react';
import { useUserStore } from '../store/userStore';
import { useRouter } from 'expo-router';
import { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as SecureStore from 'expo-secure-store';

export function useAuth() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // We maintain loading/error locally in the hook for UI feedback
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { setAuth } = useUserStore();
    const router = useRouter();

    const btnScale = useSharedValue(1);

    const animatedBtnStyle = useAnimatedStyle(() => ({
        transform: [{ scale: btnScale.value }]
    }));

    const triggerAnimation = () => {
        btnScale.value = withSpring(0.95, {}, () => {
            btnScale.value = withSpring(1);
        });
    };

    const handleLogin = async () => {
        if (!email || !password) {
            setError('נא להזין אימייל וסיסמה');
            return;
        }

        triggerAnimation();
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch('http://192.168.1.143:5000/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();

            if (response.ok) {
                // Securely save the token to Expo SecureStore
                await SecureStore.setItemAsync('token', data.token);
                // Update Zustand state
                setAuth(data.user, data.token);
                // Trigger local feedback (the backend handles the actual email)
                import('../utils/mailer').then(m => m.mailer.sendWelcomeEmail());
                // Redirect user to authenticated area
                router.replace('/(tabs)');
            } else {
                setError(data.error || 'ההתחברות נכשלה');
            }
        } catch (err) {
            setError('חיבור לשרת נכשל');
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegister = async () => {
        if (!email || !password || !name) {
            setError('נא למלא את כל השדות');
            return;
        }

        triggerAnimation();
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch('http://192.168.1.143:5000/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, name }),
            });
            const data = await response.json();

            if (response.ok) {
                // Securely save the token to Expo SecureStore
                await SecureStore.setItemAsync('token', data.token);
                // Update Zustand state
                setAuth(data.user, data.token);
                // Trigger local feedback (the backend handles the actual email)
                import('../utils/mailer').then(m => m.mailer.sendWelcomeEmail());
                // Redirect user to authenticated area
                router.replace('/(tabs)');
            } else {
                setError(data.error || 'ההרשמה נכשלה');
            }
        } catch (err) {
            setError('חיבור לשרת נכשל');
        } finally {
            setIsLoading(false);
        }
    };

    return {
        email,
        setEmail,
        password,
        setPassword,
        name,
        setName,
        showPassword,
        setShowPassword,
        isLoading,
        error,
        handleLogin,
        handleRegister,
        animatedBtnStyle,
        router
    };
}
