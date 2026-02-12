
import { CRISIS_KEYWORDS } from "../constants";
import { AIReponse } from "../types";

/**
 * PRODUCTION NOTE: 
 * This logic implements the flow defined on PDF Pages 6, 7, and 8.
 * Real implementation uses Zoho Zia (Step 1), Zoho Desk KB (Step 2), and Claude API (Step 3).
 */

export const mockAIPipeline = async (message: string): Promise<AIReponse> => {
  const msg = message.toLowerCase();

  // Step 0: Crisis Check (Page 8)
  if (CRISIS_KEYWORDS.some(kw => msg.includes(kw))) {
    return {
      bot_id: "crisis",
      content: "🆘 I'm concerned about you. Your safety matters most.\n\n**Immediate Help:**\n📞 AASRA: 91-9820466726 (24/7)\n📞 iCall: 9152987821\n\nWould you like me to connect you with a crisis counselor now?",
      quick_replies: [
        { label: "🆘 Connect Now", value: "crisis_escalate" },
        { label: "I'm Safe", value: "safe" }
      ],
      metadata: { source: "crisis" }
    };
  }

  await new Promise(resolve => setTimeout(resolve, 600));

  // Step 1: Zoho Zia (Page 6)
  if (msg.includes("hello") || msg.includes("hi") || msg.length < 5) {
    return {
      bot_id: "zia",
      content: "Hello! I'm Zia, your MANAS360 assistant. How can I help you with our AI-First platform today?",
      quick_replies: [
        { label: "View Pricing", value: "pricing" },
        { label: "Technical Setup", value: "setup" }
      ],
      metadata: { source: "zia" }
    };
  }

  // Step 2: Search KB (Page 7)
  if (msg.includes("setup") || msg.includes("install") || msg.includes("api")) {
    return {
      bot_id: "kb",
      content: "I found this helpful:\n\n**Setting Up the MANAS360 Widget**\nTo integrate Story 11.x, follow the steps in technical specification section 4.2...",
      quick_replies: [
        { label: "This helped!", value: "helpful" },
        { label: "Need more help", value: "escalate" }
      ],
      metadata: { 
        source: "kb",
        articles: [{ title: "Widget Setup Guide", id: "kb_001" }] 
      }
    };
  }

  // Step 3: Claude API Fallback (Page 8)
  if (msg.length > 30 || msg.includes("problem") || msg.includes("error")) {
    return {
      bot_id: "claude",
      content: "I understand you're experiencing an issue. Based on your description, it sounds like a configuration mismatch. Should I escalate this to a human specialist for a deep dive?",
      quick_replies: [
        { label: "Yes, Escalate", value: "escalate" },
        { label: "No, try Zia again", value: "retry" }
      ],
      metadata: { source: "claude" }
    };
  }

  // Step 4: System Fallback / Escalation Offer (Page 7)
  return {
    bot_id: "system",
    content: "I'm not sure about that. Would you like to speak with support?",
    quick_replies: [
      { label: "Yes, connect me", value: "escalate" },
      { label: "Let me rephrase", value: "retry" }
    ],
    metadata: { source: "system" }
  };
};
