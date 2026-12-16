require("dotenv").config();

const {
  generateGeminiResponse
} = require("./src/services/geminiService");

async function testGemini() {
  try {
    const response = await generateGeminiResponse(
      "Reply with exactly: EDQRA GEMINI CONNECTED"
    );

    console.log("Gemini response:", response);
  } catch (error) {
    console.error("Gemini test failed:", error.message);
  }
}

testGemini();