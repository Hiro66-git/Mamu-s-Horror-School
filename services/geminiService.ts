
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateRiddle(locationName: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a short, creepy, one-sentence riddle for a horror game. The answer to the riddle should be 'key'. The riddle is for a door in the ${locationName}.`,
      config: {
        temperature: 0.8,
        maxOutputTokens: 50,
        thinkingConfig: { thinkingBudget: 25 },
      }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating riddle:", error);
    return "I have a head and a jagged tooth, but cannot speak the truth. I unlock secrets for the astute. What am I?";
  }
}

export async function generateMorsePuzzle(): Promise<{ word: string, morse: string }> {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: "Generate a single, simple 4-5 letter English word that would be used in a distress signal, like 'HELP' or 'SAFE'. Provide its standard international morse code representation.",
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    word: { type: Type.STRING, description: "The distress word, all uppercase." },
                    morse: { type: Type.STRING, description: "The morse code for the word, using dots and dashes, with spaces between letters." }
                }
            }
        }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    if(result && typeof result.word === 'string' && typeof result.morse === 'string') {
        return result;
    }
    throw new Error('Invalid JSON structure');

  } catch (error) {
    console.error("Error generating morse puzzle:", error);
    // Fallback value
    return { word: 'SOS', morse: '... --- ...' };
  }
}
