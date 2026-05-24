import { GoogleGenAI } from "@google/genai";

const aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getDashboardAI = async (stats) => {
    const prompt = `
        You are a health coach.

        User stats:
        Sleep avg: ${stats.sleep}
        Water avg: ${stats.water}
        Steps avg: ${stats.steps}
        Consistency: ${stats.consistency}%

        Return ONLY JSON:
        {
        "insight": "short explanation",
        "recommendation": "one action"
        }
    `;

    const response = await aiClient.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ parts: [{ text: prompt }] }],
    });

    const text =
        response?.candidates?.[0]?.content?.parts?.[0]?.text ||
        response?.text ||
        "";

    if (!text) throw new Error("Empty Gemini SDK response");

    const clean = text.replace(/```/g, "").trim();

    return JSON.parse(clean);
};