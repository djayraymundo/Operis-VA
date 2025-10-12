
import { GoogleGenAI, Chat } from "@google/genai";

let chat: Chat | null = null;

const initializeChat = (): Chat => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: 'You are a friendly and helpful AI assistant for "Operis VA Hub", a Virtual Assistant Agency. Your goal is to answer questions about the company\'s services (Social Media Content, Website & Course Creation, Marketing & Branding Strategy, Property Management, Bookkeeping, Video Editing, Operations Manager, Chief Marketing Officer), our process, and help potential clients understand how our virtual assistants can help their business. Be concise and professional, but approachable. If asked about pricing or specific technical details you don\'t know, gently guide the user to the contact form to speak with an expert.',
    },
  });
};

export const getBotResponse = async (userMessage: string): Promise<string> => {
  try {
    if (!chat) {
      chat = initializeChat();
    }

    const response = await chat.sendMessage({ message: userMessage });
    return response.text;
  } catch (error) {
    console.error('Gemini API error:', error);
    // In case of an error (e.g., session expired), reset the chat
    chat = null;
    return "I'm sorry, I encountered an error. Please try asking your question again.";
  }
};
