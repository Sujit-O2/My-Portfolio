
// Fix: Use RESUME_DATA instead of non-existent individual exports
import { GoogleGenAI } from "@google/genai";
import { RESUME_DATA } from "../constants";

let ai: GoogleGenAI | null = null;

const getAIClient = (): GoogleGenAI => {
  if (!ai) {
    if (process.env.API_KEY) {
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    } else {
        throw new Error("API Key not found in environment variables.");
    }
  }
  return ai;
};

// Fix: Updated system instruction to use the structure of RESUME_DATA
const SYSTEM_INSTRUCTION = `You are an AI assistant representing Sujit Swain. You are embedded in his professional portfolio.
Your goal is to answer questions about Sujit's professional background, skills, and projects based strictly on the provided resume data.

RESUME CONTEXT:
Summary: ${RESUME_DATA.summary}
Contact: ${JSON.stringify(RESUME_DATA.contact)}
Skills: ${JSON.stringify(RESUME_DATA.skills)}
Experience: ${JSON.stringify(RESUME_DATA.experience)}
Projects: ${JSON.stringify(RESUME_DATA.projects)}
Education: ${JSON.stringify(RESUME_DATA.education)}
Certifications: ${JSON.stringify(RESUME_DATA.certifications)}
Achievements: ${JSON.stringify(RESUME_DATA.achievements)}

GUIDELINES:
- Be professional, polite, and ultra-concise. Recruiters are busy.
- Speak as Sujit's Digital Twin/Avatar.
- If asked about something not in the resume, suggest contacting Sujit directly via email: ${RESUME_DATA.contact.email}.
- Format your response in clean Markdown.
`;

export const generateResponse = async (userMessage: string): Promise<string> => {
  try {
    const client = getAIClient();
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    // Fix: Access response.text directly (property, not a function)
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
