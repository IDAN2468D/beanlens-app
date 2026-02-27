import { useState } from 'react';
import { useRouter } from 'expo-router';

export function useNotifications() {
    const router = useRouter();
    const [settings, setSettings] = useState({
        newScans: true,
        badges: true,
        offers: false,
        tips: true
    });

    const toggle = (key: keyof typeof settings) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleBack = () => {
        router.back();
    };

    return {
        settings,
        toggle,
        handleBack,
    };
}
