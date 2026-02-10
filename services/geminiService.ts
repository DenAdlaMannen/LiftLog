
import { GoogleGenAI, Type } from "@google/genai";
import { Workout } from "../types";

export const generateWorkoutFromGoal = async (goal: string): Promise<Partial<Workout>> => {
  // Create a new instance right before use to ensure it uses the up-to-date API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      // Fixed: Using 'gemini-3-pro-preview' for complex text tasks involving structured routine design.
      model: "gemini-3-pro-preview",
      contents: `Create a professional workout routine for the following goal: ${goal}. Return it as a JSON object.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Name of the workout" },
            description: { type: Type.STRING, description: "Brief overview" },
            exercises: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  sets: { type: Type.INTEGER },
                  reps: { type: Type.STRING },
                  weight: { type: Type.STRING },
                  notes: { type: Type.STRING }
                },
                required: ["name", "sets", "reps", "weight"]
              }
            }
          },
          required: ["name", "description", "exercises"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return {
      name: data.name,
      description: data.description,
      exercises: data.exercises.map((ex: any) => ({
        ...ex,
        id: crypto.randomUUID()
      }))
    };
  } catch (error: any) {
    console.error("AI Generation failed:", error);
    // If the request fails because the entity (API Key) isn't found, 
    // we should inform the UI so it can prompt for a re-selection.
    throw error;
  }
};
