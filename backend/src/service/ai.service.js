const { GoogleGenAI } = require ("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
    apiKey:"AIzaSyCyz9F4_bZWan9l9ymoFg_U8zhUVE91sD4"
});


async function generateResponse(chatHistory) {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: chatHistory,
  });
  return response.text;
}

module.exports = generateResponse;