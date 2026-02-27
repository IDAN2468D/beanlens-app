import { Redirect } from "expo-router";
import { useUserStore } from "../src/store/userStore";

export default function Index() {
    const { isAuthenticated, hasCompletedOnboarding } = useUserStore();

    if (!hasCompletedOnboarding) {
        return <Redirect href="/onboarding" />;
    }

    if (!isAuthenticated) {
        return <Redirect href="/login" />;
    }

    return <Redirect href="/(tabs)" />;
}
