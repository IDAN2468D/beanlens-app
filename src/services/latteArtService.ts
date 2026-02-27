import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const LATTE_ART_PROMPT = `אתה שופט בתחרות לאטה ארט עולמית. קיבלת תמונה של ציור בקפה.
נתח את התמונה לפי הקריטריונים הבאים:
1. ניגודיות (Contrast) בין החלב לקפה.
2. סימטריה (Symmetry).
3. מורכבות הציור.
4. מרקם החלב (Microfoam quality).

החזר תשובה בפורמט JSON בלבד במבנה הבא:
{
  "score": 85, (ציור בין 1-100)
  "feedback": "תיאור קצר וקולע בעברית עם טיפ אחד לשיפור",
  "rank": "באריסטה מתקדם"
}`;

export const analyzeLatteArt = async (imageUri: string) => {
    try {
        if (!GEMINI_API_KEY) throw new Error("Missing API Key");

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // Convert URI to Base64 (Assuming Fetch or Expo FileSystem is used elsewhere)
        // For now, we take the URI and process it as a part.
        const response = await fetch(imageUri);
        const blob = await response.blob();
        const reader = new FileReader();

        const base64Promise = new Promise<string>((resolve) => {
            reader.onloadend = () => {
                const base64data = reader.result as string;
                resolve(base64data.split(',')[1]);
            };
        });
        reader.readAsDataURL(blob);
        const base64 = await base64Promise;

        const result = await model.generateContent([
            LATTE_ART_PROMPT,
            {
                inlineData: {
                    data: base64,
                    mimeType: "image/jpeg"
                }
            }
        ]);

        const text = result.response.text();
        const startIdx = text.indexOf('{');
        const endIdx = text.lastIndexOf('}');
        const jsonStr = text.substring(startIdx, endIdx + 1);
        return JSON.parse(jsonStr);
    } catch (error) {
        console.error("Latte Art Analysis Error:", error);
        return {
            score: 0,
            feedback: "לא הצלחנו לנתח את הציור, נסה שוב עם תאורה טובה יותר.",
            rank: "מתלמד"
        };
    }
};
