const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const analyzeEmergency = async (emergencyType, description) => {
  try {
    const prompt = `
You are an AI Disaster Management Assistant.

Analyze the emergency below and return ONLY valid JSON.

Emergency Type:
${emergencyType}

Description:
${description}

Determine:
1. Priority (Critical, High, Medium, Low)
2. One-line summary
3. Required emergency resources

Priority Rules:
- Critical: Immediate danger to human life, people trapped, severe flood, fire, building collapse, major accident
- High: Serious injuries or major property damage
- Medium: Moderate emergency
- Low: Minor incident

Return ONLY this JSON:

{
  "priority": "Critical",
  "summary": "One line summary",
  "resources": [
    "Resource 1",
    "Resource 2"
  ]
}
`;

    console.log("Using model: models/gemini-3.6-flash");

    const response = await ai.models.generateContent({
      model: "models/gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    let text = response.text;

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    console.log("Gemini Response:");
    console.log(text);

    return JSON.parse(text);

  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

module.exports = {
  analyzeEmergency,
};