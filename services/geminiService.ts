
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedName } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const nameGenerationSchema = {
    type: Type.OBJECT,
    properties: {
        names: {
            type: Type.ARRAY,
            description: "A list of 20 business name suggestions.",
            items: {
                type: Type.OBJECT,
                properties: {
                    name: {
                        type: Type.STRING,
                        description: "The suggested business name.",
                    },
                    tagline: {
                        type: Type.STRING,
                        description: "A short, memorable tagline for the business name.",
                    },
                },
                required: ["name", "tagline"],
            },
        },
    },
    required: ["names"],
};

export const generateBusinessNames = async (description: string): Promise<GeneratedName[]> => {
    try {
        const prompt = `Generate a list of 20 unique and creative business names based on the following description: "${description}". For each name, also provide a short, memorable tagline.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [{ parts: [{ text: prompt }] }],
            config: {
                responseMimeType: "application/json",
                responseSchema: nameGenerationSchema,
                temperature: 0.8,
                topP: 0.9,
            },
        });

        const jsonString = response.text.trim();
        const parsedResponse = JSON.parse(jsonString);
        
        if (parsedResponse && Array.isArray(parsedResponse.names)) {
            return parsedResponse.names;
        } else {
            throw new Error("Invalid response format from API.");
        }
    } catch (error) {
        console.error("Error generating names:", error);
        throw new Error("Failed to generate names. Please check your API key and try again.");
    }
};
