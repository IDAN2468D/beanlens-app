import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';

export function useTimer() {
    const router = useRouter();
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (isActive) {
            timerRef.current = setInterval(() => {
                setSeconds(s => s + 1);
            }, 1000);
        } else if (timerRef.current) {
            clearInterval(timerRef.current);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isActive]);

    const formatTime = (totalSeconds: number) => {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const resetTimer = () => {
        setIsActive(false);
        setSeconds(0);
    };

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const handleBack = () => {
        router.back();
    };

    return {
        seconds,
        isActive,
        formatTime,
        resetTimer,
        toggleTimer,
        handleBack,
    };
}
