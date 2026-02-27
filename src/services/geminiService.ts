import { GoogleGenerativeAI, Content } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const SYSTEM_PROMPT = `אתה מומחה קפה וטועם מוסמך (Q Grader) ברמה עולמית. נתח את התמונה המצורפת.
המטרה שלך היא לזהות האם יש בתמונה פולי קפה, קפסולת קפה, או אריזת קפה.

אם זיהית קפה, חלץ ונתח את המידע הבא:
1. מהו המותג וסוג התערובת?
2. מהן תכונות הטעם (Tasting Notes) ורמת הקלייה?
3. כתוב תיאור מילולי קצר, חווייתי ומעניין בעברית (עד 2-3 משפטים) על הקפה הזה.
4. המלצת חליטה: כתוב 1-2 משפטים על שיטת ההכנה המומלצת ביותר וטיפ קטן להכנה מושלמת.
5. ארץ מקור: זהה את ארץ המקור בלבד.
6. פרופיל עוצמות: דרג בערכים של 1-10 את המאפיינים הבאים: חמיצות (acidity), גוף (body), מתיקות (sweetness), ארומה (aroma), ומרירות (bitterness).
7. מתכון חליטה מדויק (Brewing Recipe):
   - טמפרטורת מים אידיאלית (למשל: 92°C).
   - יחס קפה-מים מומלץ (למשל: 1:16).
   - המלצה על סגנון טחינה (למשל: בינוני-גס).
   - התאמת קינוח (Coffee Pairing): המלצה קצרה על קינוח שמשלים את הטעמים.

החזר את התשובה בפורמט JSON בלבד במבנה הבא:
{
  "brand": "שם המותג וסוג התערובת",
  "notes": "תיאור הטעמים ורמת הקלייה",
  "fullDescription": "התיאור החווייתי המלא בעברית",
  "brewingGuide": "המלצת החליטה והטיפ בעברית",
  "originCountry": "ארץ המקור בלבד",
  "intensities": {
    "acidity": 5,
    "body": 7,
    "sweetness": 6,
    "aroma": 8,
    "bitterness": 4
  },
  "recipe": {
    "temperature": "92°C",
    "ratio": "1:15",
    "grindSize": "בינוני-עדין",
    "pairing": "עוגת תפוחים חמה"
  }
}

אם התמונה אינה מכילה קפה, החזר JSON עם שגיאה:
{
  "error": "לא זיהיתי פולי קפה או קפסולות בתמונה. נסה לצלם שוב."
}`;

export const analyzeCoffeeImage = async (base64Image: string) => {
    try {
        if (!GEMINI_API_KEY) {
            return { error: "מפתח API חסר ב-env. (EXPO_PUBLIC_GEMINI_API_KEY חסר)" };
        }
        // Use gemini-2.0-flash as it is the latest stable/flash version.
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const result = await model.generateContent([
            SYSTEM_PROMPT,
            {
                inlineData: {
                    data: base64Image,
                    mimeType: "image/jpeg",
                },
            },
        ]);

        const response = await result.response;
        const text = response.text();
        console.log("--- GEMINI RESPONSE START ---");
        console.log(text);
        console.log("--- GEMINI RESPONSE END ---");

        // Robust JSON extraction: Find content between the first { and the last }
        const startIdx = text.indexOf('{');
        const endIdx = text.lastIndexOf('}');

        if (startIdx === -1 || endIdx === -1) {
            console.error("Invalid response format: No JSON object found");
            throw new Error("לא נמצא מבנה JSON תקין בתשובת ה-AI");
        }

        const cleanText = text.substring(startIdx, endIdx + 1);
        const parsed = JSON.parse(cleanText);

        if (parsed.brand) {
            return {
                ...parsed,
                id: Math.random().toString(36).substring(7),
                timestamp: Date.now()
            };
        }
        return parsed;
    } catch (error) {
        console.error("Gemini API Error:", error);
        return { error: "שגיאה בפיענוח נתוני הקפה. נסה לצלם תמונה ברורה יותר." };
    }
};

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

export const chatWithCoffee = async (
    coffeeContext: {
        brand: string;
        notes: string;
        fullDescription: string;
        brewingGuide?: string;
        originCountry?: string;
        recipe?: { temperature: string; ratio: string; grindSize: string; pairing: string };
    },
    history: ChatMessage[],
    userMessage: string
): Promise<string> => {
    try {
        if (!GEMINI_API_KEY) return "מפתח API חסר.";

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const systemContext = `אתה בריסטה AI מומחה וידידותי. המשתמש סרק את הקפה הבא:
- מותג: ${coffeeContext.brand}
- טעמים: ${coffeeContext.notes}
- תיאור: ${coffeeContext.fullDescription}
- ארץ מקור: ${coffeeContext.originCountry || 'לא ידוע'}
- המלצת חליטה: ${coffeeContext.brewingGuide || 'לא זמין'}
${coffeeContext.recipe
                ? `- מתכון: ${coffeeContext.recipe.temperature}, יחס ${coffeeContext.recipe.ratio}, טחינה ${coffeeContext.recipe.grindSize}, מתאים ל: ${coffeeContext.recipe.pairing}`
                : ''
            }

ענה בעברית בצורה קצרה, ידידותית ומקצועית. התמקד בקפה הספציפי הזה.`;

        const chatHistory: Content[] = history.map(msg => ({
            role: msg.role,
            parts: [{ text: msg.text }],
        }));

        const chat = model.startChat({
            history: [
                { role: 'user', parts: [{ text: systemContext }] },
                { role: 'model', parts: [{ text: `שלום! אני כאן כדי לעזור לך להכיר את ${coffeeContext.brand} טוב יותר. מה תרצה לדעת?` }] },
                ...chatHistory,
            ],
        });

        const result = await chat.sendMessage(userMessage);
        return result.response.text();
    } catch (error) {
        console.error("Chat Error:", error);
        return "מצטערים, לא הצלחתי לענות כרגע. נסה שוב.";
    }
};
