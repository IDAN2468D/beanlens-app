import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUserStore } from './userStore';
import { fetchAIProfile } from '../services/aiProfileService';

interface AIProfile {
    profileName: string;
    description: string;
    recommendation: string;
    lastGenerated: number;
}

interface CoffeeInfo {
    id: string;
    brand: string;
    notes: string;
    fullDescription: string;
    brewingGuide?: string;
    originCountry?: string;
    rating?: number;
    userNotes?: string;
    imageUri?: string;
    timestamp: number;
    intensities?: {
        acidity: number;
        body: number;
        sweetness: number;
        aroma: number;
        bitterness: number;
    };
    recipe?: {
        temperature: string;
        ratio: string;
        grindSize: string;
        pairing: string;
    };
}

interface InventoryItem {
    id: string;
    name: string;
    origin?: string;
    totalWeight: number; // total original weight in grams
    currentWeight: number; // current remaining weight in grams
    lastUsed: number;
}

interface LatteArtScore {
    id: string;
    timestamp: number;
    score: number;
    feedback: string;
    imageUrl: string;
}

interface CoffeeState {
    scannedCoffee: CoffeeInfo | null;
    history: CoffeeInfo[];
    isLoading: boolean;
    earnedBadges: string[];
    lastEarnedBadge: string | null;
    clearLastEarnedBadge: () => void;
    setScannedCoffee: (coffee: CoffeeInfo) => void;
    addToHistory: (coffee: CoffeeInfo) => Promise<void>;
    updateHistoryItem: (id: string, updates: Partial<CoffeeInfo>) => void;
    removeFromHistory: (id: string) => Promise<void>;
    clearScannedCoffee: () => void;
    aiProfile: AIProfile | null;
    isGeneratingProfile: boolean;
    generateAIProfile: (force?: boolean) => Promise<void>;
    checkNewBadges: () => void;
    fetchHistory: () => Promise<void>;

    // Inventory
    inventory: InventoryItem[];
    addInventoryItem: (item: Omit<InventoryItem, 'id' | 'lastUsed' | 'currentWeight'>) => void;
    updateInventoryWeight: (id: string, gramsUsed: number) => void;
    removeInventoryItem: (id: string) => void;

    // Latte Art
    latteArtScores: LatteArtScore[];
    addLatteArtScore: (score: LatteArtScore) => void;

    // Mood
    selectedMood: string | null;
    setSelectedMood: (mood: string | null) => void;

    // Comparison
    compareSlot: CoffeeInfo | null;
    setCompareSlot: (coffee: CoffeeInfo | null) => void;

    // Monthly Stats
    getMonthlyStats: () => { scansThisMonth: number; avgRating: number; topCountry: string; weeklyData: number[] };

    // RPG & Career
    getUserLevel: () => { level: number; xp: number; title: string; nextLevelXp: number; progress: number };

    // Caffeine Tracking
    getDailyCaffeine: () => { amount: number; limit: number; percentage: number };
}

export const useCoffeeStore = create<CoffeeState>()(
    persist(
        (set, get) => ({
            scannedCoffee: null,
            history: [],
            isLoading: false,
            earnedBadges: [],
            lastEarnedBadge: null,
            aiProfile: null,
            isGeneratingProfile: false,
            inventory: [],
            latteArtScores: [],
            selectedMood: null,
            compareSlot: null,

            clearLastEarnedBadge: () => set({ lastEarnedBadge: null }),

            setScannedCoffee: (coffee) => set({ scannedCoffee: coffee }),

            // New Methods
            addInventoryItem: (item) => set((state) => ({
                inventory: [...state.inventory, {
                    ...item,
                    id: Math.random().toString(36).substr(2, 9),
                    currentWeight: item.totalWeight,
                    lastUsed: Date.now()
                }]
            })),

            updateInventoryWeight: (id, gramsUsed) => set((state) => ({
                inventory: state.inventory.map(item =>
                    item.id === id
                        ? { ...item, currentWeight: Math.max(0, item.currentWeight - gramsUsed), lastUsed: Date.now() }
                        : item
                )
            })),

            removeInventoryItem: (id) => set((state) => ({
                inventory: state.inventory.filter(item => item.id !== id)
            })),

            addLatteArtScore: (score) => set((state) => ({
                latteArtScores: [score, ...state.latteArtScores].slice(0, 20)
            })),

            setSelectedMood: (mood) => set({ selectedMood: mood }),

            setCompareSlot: (coffee) => set({ compareSlot: coffee }),

            getUserLevel: () => {
                const { history, earnedBadges } = get();
                const xpFromScans = history.length * 100;
                const xpFromBadges = earnedBadges.length * 500;
                const totalXp = xpFromScans + xpFromBadges;

                const level = Math.floor(Math.sqrt(totalXp / 100)) + 1;
                const nextLevelXp = Math.pow(level, 2) * 100;
                const currentLevelXp = Math.pow(level - 1, 2) * 100;

                const progress = ((totalXp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100;

                const titles = [
                    'Bean Observer',
                    'Coffee Enthusiast',
                    'Home Barista',
                    'Aroma Expert',
                    'Brew Master',
                    'Roast Commander',
                    'Sensory Prophet',
                    'Caffeine Legend'
                ];
                const title = titles[Math.min(level - 1, titles.length - 1)];

                return { level, xp: totalXp, title, nextLevelXp, progress };
            },

            getDailyCaffeine: () => {
                const { history } = get();
                const now = Date.now();
                const dayAgo = now - 24 * 60 * 60 * 1000;

                const dayScans = history.filter(h => h.timestamp >= dayAgo).length;
                // Average caffeine per cup ~80mg
                const amount = dayScans * 80;
                const limit = 400; // Recommended daily limit
                const percentage = Math.min((amount / limit) * 100, 100);

                return { amount, limit, percentage };
            },

            getMonthlyStats: () => {
                const { history } = get();
                const now = new Date();
                const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
                const monthlyHistory = history.filter(h => h.timestamp >= monthStart);

                const avgRating = monthlyHistory.length > 0
                    ? monthlyHistory.reduce((acc, h) => acc + (h.rating || 0), 0) / monthlyHistory.length
                    : 0;

                const countries = monthlyHistory.map(h => h.originCountry).filter(Boolean) as string[];
                const countryCount: Record<string, number> = {};
                countries.forEach(c => { countryCount[c] = (countryCount[c] || 0) + 1; });
                const topCountry = Object.keys(countryCount).sort((a, b) => countryCount[b] - countryCount[a])[0] || 'אין';

                // Weekly data: last 7 days scan count per day
                const weeklyData = Array.from({ length: 7 }, (_, i) => {
                    const day = new Date();
                    day.setDate(day.getDate() - (6 - i));
                    const dayStart = new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime();
                    const dayEnd = dayStart + 86400000;
                    return history.filter(h => h.timestamp >= dayStart && h.timestamp < dayEnd).length;
                });

                return { scansThisMonth: monthlyHistory.length, avgRating, topCountry, weeklyData };
            },

            fetchHistory: async () => {
                const user = useUserStore.getState().user;
                if (!user) return;
                set({ isLoading: true });
                try {
                    const response = await fetch(`http://192.168.1.143:5000/users/history?email=${user.email}`);
                    const data = await response.json();
                    if (response.ok) {
                        set({ history: data, isLoading: false });
                    } else {
                        set({ isLoading: false });
                    }
                } catch (error) {
                    set({ isLoading: false });
                }
            },

            addToHistory: async (coffee) => {
                const user = useUserStore.getState().user;
                set((state) => ({
                    history: [coffee, ...state.history].slice(0, 50)
                }));
                if (user) {
                    try {
                        await fetch('http://192.168.1.143:5000/users/history', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ email: user.email, coffee }),
                        });
                    } catch (e) { }
                }
                get().checkNewBadges();
            },

            updateHistoryItem: (id, updates) => set((state) => ({
                history: state.history.map(item => item.id === id ? { ...item, ...updates } : item),
                scannedCoffee: state.scannedCoffee?.id === id ? { ...state.scannedCoffee, ...updates } : state.scannedCoffee
            })),

            removeFromHistory: async (id) => {
                const user = useUserStore.getState().user;
                set((state) => ({ history: state.history.filter(item => item.id !== id) }));
                if (user) {
                    try {
                        await fetch(`http://192.168.1.143:5000/users/history/${id}?email=${user.email}`, { method: 'DELETE' });
                    } catch (e) { }
                }
            },

            clearScannedCoffee: () => set({ scannedCoffee: null }),

            generateAIProfile: async (force = false) => {
                const { history, aiProfile } = get();
                const user = useUserStore.getState().user;

                console.log("--- AI Profile Generation Start ---");
                console.log("User:", user?.email);
                console.log("Local History length:", history.length);

                if (history.length < 3) {
                    console.log("Generation aborted: history < 3");
                    return;
                }

                // Allow forcing a refresh or wait at least 1 minute
                if (!force && aiProfile && Date.now() - aiProfile.lastGenerated < 60000) {
                    console.log("Generation aborted: generated too recently (1 min cooldown)");
                    return;
                }

                set({ isGeneratingProfile: true });
                try {
                    const validScans = history.filter(h => h.intensities && Object.keys(h.intensities).length > 0);
                    console.log("Scans with valid intensities:", validScans.length);

                    if (validScans.length < 3) {
                        console.log("Generation aborted: Not enough scans with intensity data");
                        set({ isGeneratingProfile: false });
                        return;
                    }

                    const totals = validScans.reduce((acc, curr) => ({
                        acidity: acc.acidity + (curr.intensities?.acidity || 0),
                        body: acc.body + (curr.intensities?.body || 0),
                        sweetness: acc.sweetness + (curr.intensities?.sweetness || 0),
                        aroma: acc.aroma + (curr.intensities?.aroma || 0),
                        bitterness: acc.bitterness + (curr.intensities?.bitterness || 0),
                    }), { acidity: 0, body: 0, sweetness: 0, aroma: 0, bitterness: 0 });

                    const averages = {
                        acidity: totals.acidity / validScans.length,
                        body: totals.body / validScans.length,
                        sweetness: totals.sweetness / validScans.length,
                        aroma: totals.aroma / validScans.length,
                        bitterness: totals.bitterness / validScans.length,
                        totalScans: validScans.length
                    };

                    console.log("Averages calculated:", averages);
                    const result = await fetchAIProfile(averages);
                    console.log("AI Profile result received:", result?.profileName);

                    set({
                        aiProfile: { ...result, lastGenerated: Date.now() },
                        isGeneratingProfile: false
                    });
                } catch (error) {
                    console.error("AI Profile generation encountered an error:", error);
                    set({ isGeneratingProfile: false });
                }
            },

            checkNewBadges: () => {
                const { history, earnedBadges } = get();
                const newEarnedSet = new Set(earnedBadges);
                let discovery = false;

                if (history.length === 0) return;

                // Basic count based badges
                if (history.length >= 1 && !newEarnedSet.has('first-sip')) {
                    newEarnedSet.add('first-sip');
                    discovery = true;
                }
                if (history.length >= 5 && !newEarnedSet.has('enthusiast')) {
                    newEarnedSet.add('enthusiast');
                    discovery = true;
                }

                // Regional countries
                const regionalLists = {
                    'africa-explorer': ['אתיופיה', 'קניה', 'רואנדה', 'אוגנדה', 'קונגו', 'בורונדי', 'טנזניה'],
                    'south-america-pioneer': ['ברזיל', 'קולומביה', 'פרו', 'אקוודור', 'בוליביה'],
                    'asia-master': ['וייטנאם', 'אינדונזיה', 'הודו', 'תאילנד', 'לאוס']
                };

                // Track if we found a night scan during the loop
                let foundNightScan = false;
                const foundRegions = new Set<string>();

                // Single pass to check multiple conditions
                for (const h of history) {
                    const country = h.originCountry || '';
                    const hour = new Date(h.timestamp).getHours();

                    if (!foundNightScan && (hour >= 21 || hour <= 4)) foundNightScan = true;

                    for (const [badgeId, countries] of Object.entries(regionalLists)) {
                        if (!newEarnedSet.has(badgeId) && countries.some(c => country.includes(c))) {
                            foundRegions.add(badgeId);
                        }
                    }
                }

                if (foundNightScan && !newEarnedSet.has('night-owl')) {
                    newEarnedSet.add('night-owl');
                    discovery = true;
                }

                for (const badgeId of foundRegions) {
                    newEarnedSet.add(badgeId);
                    discovery = true;
                }

                if (discovery) {
                    const updatedList = Array.from(newEarnedSet);
                    const lastEarned = updatedList[updatedList.length - 1];
                    set({ earnedBadges: updatedList, lastEarnedBadge: lastEarned });

                    import('expo-haptics').then(Haptics => {
                        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    });
                }
            }
        }),
        {
            name: 'coffee-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
