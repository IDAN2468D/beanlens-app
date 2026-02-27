import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const PROFILE_PROMPT = `אתה מומחה קפה ברמה עולמית. קיבלת נתונים סטטיסטיים על היסטוריית שתיית הקפה של המשתמש.
נתח את הממוצעים של המאפיינים הבאים (בסולם של 1-10) ותאר את "פרופיל הטעם" של המשתמש בעברית.
המאפיינים:
1. חמיצות (Acidity)
2. גוף (Body)
3. מתיקות (Sweetness)
4. ארומה (Aroma)
5. מרירות (Bitterness)

המטרה שלך היא:
1. לתת שם קליט לפרופיל הטעם (למשל: "חובב הקלאסיקה האיטלקית" או "מחפש ההרפתקאות האפריקאיות").
2. לכתוב תיאור קצר (2-3 משפטים) שמסביר למשתמש מה הוא אוהב בקפה שלו לפי הנתונים.
3. להמליץ על סוג קפה אחד או ארץ מקור שכדאי לו לנסות הלאה.

הנתונים הממוצעים:
{DATA_PLACEHOLDER}

החזר את התשובה בפורמט JSON בלבד במבנה הבא:
{
  "profileName": "שם הפרופיל",
  "description": "תיאור הפרופיל בעברית",
  "recommendation": "המלצה להמשך"
}`;

export const fetchAIProfile = async (averages: any) => {
    try {
        if (!GEMINI_API_KEY) {
            throw new Error("Missing API Key");
        }
        console.log("Generating AI Profile for averages:", averages);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = PROFILE_PROMPT.replace("{DATA_PLACEHOLDER}", JSON.stringify(averages));
        console.log("AI Profile Prompt prepared.");

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        console.log("AI Profile Raw Response:", text);

        // Extract JSON
        const startIdx = text.indexOf('{');
        const endIdx = text.lastIndexOf('}');
        if (startIdx === -1 || endIdx === -1) {
            console.error("Invalid AI Response: No JSON found", text);
            throw new Error("Invalid AI Response");
        }

        const jsonStr = text.substring(startIdx, endIdx + 1);
        const parsed = JSON.parse(jsonStr);
        console.log("AI Profile Parsed successfully.");
        return parsed;
    } catch (error) {
        console.error("AI Profile Service Error:", error);
        return {
            profileName: "חובב קפה מתחיל",
            description: "עדיין אין לנו מספיק נתונים כדי לגבש פרופיל מדויק, אבל נראה שאתה בדרך הנכונה!",
            recommendation: "נסה לסרוק עוד כמה סוגי קפה."
        };
    }
};
