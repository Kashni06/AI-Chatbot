import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyB6nECdweeXnTnOCbNeB3GW027KBAvx6Xg", // replace with your key
});

const History = [];

export async function Chatting(userProblem) {
  History.push({
    role: "user",
    parts: [{ text: userProblem }],
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: History,
  });

  const aiText = response.text;

  History.push({
    role: "model",
    parts: [{ text: aiText }],
  });

  return aiText;
}
