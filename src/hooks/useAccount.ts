import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useUserStore } from '../store/userStore';

export function useAccount() {
    const router = useRouter();
    const { user } = useUserStore();

    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');

    const handleBack = () => {
        router.back();
    };

    const handleSave = () => {
        // Here you would implement your save logic, calling a store action or API service
        console.log('Save profile:', { name, email });
    };

    return {
        user,
        name,
        setName,
        email,
        handleBack,
        handleSave,
    };
}
