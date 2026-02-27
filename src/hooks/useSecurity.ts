import { useRouter } from 'expo-router';

export function useSecurity() {
    const router = useRouter();

    const handleBack = () => {
        router.back();
    };

    const handleOptionPress = (optionId: string) => {
        // Implement navigation or modal opening based on optionId
        console.log(`Security option selected: ${optionId}`);
    };

    const handleDeleteAccount = () => {
        // Implement account deletion flow
        console.log('Initiate account deletion');
    };

    return {
        handleBack,
        handleOptionPress,
        handleDeleteAccount,
    };
}
