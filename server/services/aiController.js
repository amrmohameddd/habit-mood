import { GoogleGenAI } from "@google/genai";

const aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const analyzeHealthAI = async (data) => {
    const prompt = `
Analyze this user health data:

Sleep: ${data.sleepHours}
Water: ${data.waterIntake}
Steps: ${data.steps}
Mood: ${data.mood}
Food: ${data.foodQuality}
Baseline score: ${data.basicScore}
Age: ${data.age ?? "unknown"}
Height (cm): ${data.height ?? "unknown"}
Weight (kg): ${data.weight ?? "unknown"}
Goal: ${data.goal ?? "unknown"}

Return ONLY JSON:
{
  "score": number (0-100),
  "analysis": "short explanation",
  "advice": ["tip1", "tip2", "tip3"]
}
`;

    const response = await aiClient.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ parts: [{ text: prompt }] }],
        // generationConfig can be added if needed by SDK
    });

    // SDK may return text in several shapes; check common fields
    const text =
        response?.candidates?.[0]?.content?.parts?.[0]?.text ||
        response?.text ||
        "";

    if (!text) {
        throw new Error("Empty Gemini SDK response");
    }

    const clean = text.replace(/```json/gi, "").replace(/```/g, "").trim();

    return JSON.parse(clean);
};