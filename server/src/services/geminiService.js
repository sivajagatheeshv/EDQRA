
const { GoogleGenAI } = require("@google/genai");

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    })
  : null;

const generateGeminiResponse = async (prompt) => {
  if (!ai) {
    throw new Error("Gemini API key is not configured.");
  }

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
    contents: prompt,
  });

  return response.text;
};

module.exports = {
  generateGeminiResponse,
};
