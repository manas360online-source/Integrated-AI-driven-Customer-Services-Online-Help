
import { GoogleGenAI, Type } from "@google/genai";
import { CRISIS_KEYWORDS, SUPPORT_SYSTEM_PROMPT } from "../constants";
import { AIReponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const detectCrisis = (message: string): boolean => {
  return CRISIS_KEYWORDS.some(kw => message.toLowerCase().includes(kw));
};

export const processAIPipeline = async (message: string, history: any[]): Promise<AIReponse> => {
  // Step 0: Crisis Check
  if (detectCrisis(message)) {
    return {
      bot_id: "crisis",
      content: "I'm concerned about you. Your safety matters most.\n\n**Immediate Help:**\nAASRA: 91-9820466726 (24/7)\niCall: 9152987821\n\nWould you like me to connect you with a crisis counselor now?",
      quick_replies: [
        { label: "🆘 Connect now", value: "crisis_escalate" },
        { label: "I'm safe", value: "safe" }
      ],
      metadata: { source: "crisis" }
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: 'user', parts: [{ text: `Conversation History:\n${JSON.stringify(history)}\n\nUser Message: ${message}` }] }
      ],
      config: {
        systemInstruction: SUPPORT_SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bot_id: { type: Type.STRING, description: "zia, kb, or claude" },
            content: { type: Type.STRING },
            should_escalate: { type: Type.BOOLEAN },
            quick_replies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  value: { type: Type.STRING }
                }
              }
            }
          },
          required: ["bot_id", "content"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    
    if (result.should_escalate || result.content.includes("[ESCALATE]")) {
      return {
        bot_id: "system",
        content: "I'm not sure about that. Would you like to speak with support?",
        quick_replies: [
          { label: "Yes, connect me", value: "escalate" },
          { label: "Let me rephrase", value: "retry" }
        ],
        metadata: { source: "system" }
      };
    }

    return {
      bot_id: result.bot_id,
      content: result.content,
      quick_replies: result.quick_replies || [],
      metadata: { source: result.bot_id }
    };
  } catch (error) {
    console.error("Pipeline Error:", error);
    return {
      bot_id: "system",
      content: "I'm having trouble connecting to our systems. Would you like to speak with a human agent directly?",
      quick_replies: [{ label: "Yes, escalate", value: "escalate" }]
    };
  }
};
