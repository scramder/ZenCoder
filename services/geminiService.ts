import { GoogleGenAI } from "@google/genai";
import { GenerationConfig, ModelType, AIStudioWindow } from "../types";

// Helper to access custom window properties
const getWin = () => window as unknown as AIStudioWindow;

export const generateImage = async (config: GenerationConfig): Promise<string> => {
  const { prompt, model, aspectRatio } = config;

  // Handle Pro model key selection
  if (model === ModelType.PRO_IMAGE) {
    const win = getWin();
    if (win.aistudio) {
      const hasKey = await win.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await win.aistudio.openSelectKey();
        // Race condition mitigation: assume success if openSelectKey returns.
        // If the user cancelled, the subsequent API call will fail, which we catch below.
      }
    }
  }

  // Always create a new instance to ensure we pick up the latest injected key
  // This is crucial if the user just selected a key via the AIStudio popup
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          // Only Pro supports resolution config, but we'll stick to defaults (1K) for now unless needed
        }
      }
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("No candidates returned from Gemini.");
    }

    const content = response.candidates[0].content;
    
    // Iterate to find the image part
    for (const part of content.parts) {
      if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in the response.");

  } catch (error: any) {
    console.error("Gemini Image Generation Error:", error);
    
    // If we get a "Requested entity was not found" or similar 404/403 related to keys on Pro model
    if (model === ModelType.PRO_IMAGE && error.message?.includes("Requested entity was not found")) {
        const win = getWin();
        if (win.aistudio) {
            await win.aistudio.openSelectKey();
            throw new Error("Please select a valid paid API key for the Pro model.");
        }
    }
    
    throw new Error(error.message || "Failed to generate image.");
  }
};