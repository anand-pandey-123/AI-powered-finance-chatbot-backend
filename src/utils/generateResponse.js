import { ApiError, GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "./constant.js";
import { config } from "dotenv";
config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateResponse(messageList) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: messageList,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.8,
        // topP: 1,
        // topK: 40,
        candidateCount: 1,
        maxOutputTokens: 2048,
        //   stopSequences: ["\n\n"],
        responseMimeType: "application/json",
      },
    });
    return response?.candidates?.[0].content?.parts?.[0].text;
  } catch (error) {
    if (error instanceof ApiError) {
      console.log(error.message);
      return;
    }
    console.log("Error in generateResponse: ", error);
  }
}
