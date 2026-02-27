
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

export const SpeechService = {
    /**
     * Speaks the provided text in Hebrew.
     * @param text The text to speak
     */
    speak: (text: string) => {
        if (!text) return;

        // Options for high quality Hebrew voice
        const options: Speech.SpeechOptions = {
            language: 'he-IL',
            pitch: 1.0,
            rate: 0.9, // Slightly slower for better clarity
        };

        Speech.speak(text, options);
    },

    /**
     * Stops any ongoing speech.
     */
    stop: () => {
        Speech.stop();
    },

    /**
     * Checks if the device is currently speaking.
     */
    isSpeaking: async () => {
        return await Speech.isSpeakingAsync();
    },

    /**
     * A helper to read the coffee analysis result.
     * @param brand Brand name
     * @param description Full description
     * @param guide Brewing guide
     */
    readCoffeeResult: (brand: string, description: string, guide: string) => {
        const fullText = `מצאתי את הקפה ${brand}. ${description}. לסיכום, המלצת החליטה שלי היא: ${guide}`;
        SpeechService.speak(fullText);
    }
};
