import { useEffect } from 'react';
import { useUserStore } from '../store/userStore';
import { useRouter } from 'expo-router';
import { User as UserIcon, Bell, Shield, Globe, Zap, ShoppingBag } from 'lucide-react-native';

export const useProfile = () => {
    const router = useRouter();
    const { user, logout, fetchProfile } = useUserStore();

    useEffect(() => {
        fetchProfile();
    }, []);

    const currentUser = user || {
        name: 'טוען...',
        email: '',
        rank: 'מתלמד',
        scans: 0,
        points: 0,
        avatarUrl: null
    };

    const sections = [
        { id: '1', title: 'החשבון שלי', icon: UserIcon, color: '#ECB176', route: '/account' },
        { id: 'passport', title: 'דרכון קפה דיגיטלי', icon: Globe, color: '#FCD34D', route: '/passport' },
        { id: 'inventory', title: 'מלאי פולים חכם', icon: Zap, color: '#10B981', route: '/inventory' },
        { id: '2', title: 'התראות', icon: Bell, color: '#F472B6', route: '/notifications' },
        { id: '3', title: 'אבטחה', icon: Shield, color: '#94A3B8', route: '/security' },
    ];

    const handleLogout = () => {
        logout();
        router.replace('/login');
    };

    const handleSectionPress = (route: string) => {
        router.push(route as any);
    };

    return {
        currentUser,
        sections,
        handleLogout,
        handleSectionPress
    };
};
