import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysis } from "../types";

const parseJSON = (text: string): any => {
    try {
        return JSON.parse(text);
    } catch (e) {
        // Fallback if markdown code blocks are included
        const match = text.match(/```json\s*([\s\S]*?)\s*```/);
        if (match) {
            try {
                return JSON.parse(match[1]);
            } catch (e2) {
                console.error("Failed to parse JSON from markdown", e2);
            }
        }
        console.error("Failed to parse JSON", e);
        return null;
    }
};

export const analyzeMusicSubmission = async (url: string, note: string): Promise<AIAnalysis> => {
  if (!process.env.API_KEY) {
    // Return a fallback if no API key is present (mostly for dev environment safety/mocking)
    return {
      genre: "Unknown",
      mood: "🎵 Mystery",
      commentary: "I couldn't analyze this track, but I bet it's a banger."
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      Analyze this music share submission.
      URL: ${url}
      User Note: ${note}

      You are a cool, witty radio DJ or music critic.
      1. Guess the Genre based on the URL keywords (like youtube video titles often have artist/song) or the user's note. If unknown, say "Eclectic".
      2. Determine the Mood (include a relevant emoji).
      3. Write a short, punchy, 1-sentence commentary reacting to this choice. Be fun, supportive, or playfully roasting if it's a guilty pleasure.

      Return the response in strictly valid JSON format.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            genre: { type: Type.STRING },
            mood: { type: Type.STRING },
            commentary: { type: Type.STRING }
          },
          required: ["genre", "mood", "commentary"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = parseJSON(text);
    
    return {
      genre: data?.genre || "Unknown",
      mood: data?.mood || "🎵 Good Vibes",
      commentary: data?.commentary || "Adding this to the queue!"
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      genre: "Undetected",
      mood: "🤖 Glitchy",
      commentary: "My AI circuits are jamming, but the music plays on."
    };
  }
};