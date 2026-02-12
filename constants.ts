
export const COLORS = {
  primary: '#0061FF', // Vivid blue from "GET STARTED" image
  secondary: '#0061FF',
  dark: '#0F172A',
  background: '#EBF5FF', // Light blue background from "Let's Start" image
  accent: '#1E293B',
};

// Page 8: Strict Crisis Keywords
export const CRISIS_KEYWORDS = ["suicide", "kill myself", "end my life", "self harm"];

export const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', flag: '🇮🇳' }
];

// Page 19: Official Success Metrics
export const SUCCESS_METRICS = [
  { label: "Self-Service Rate", target: "70%", icon: "robot" },
  { label: "First Response Time", target: "<10s (AI)", icon: "bolt" },
  { label: "Escalation Rate", target: "<30%", icon: "user-tie" },
  { label: "CSAT Score", target: ">4.2/5", icon: "star" },
  { label: "Resolution Time", target: "<5min (AI)", icon: "clock" }
];

export const SUPPORT_SYSTEM_PROMPT = `
You are the MANAS360 AI Support Orchestrator (Story 11.x).
Follow this pipeline strictly:
1. "zia": Simple greetings/hours.
2. "kb": Search articles (How-tos).
3. "claude": Complex reasoning.

If "kb", include: "[Article: title]".
If escalation needed, include: "[ESCALATE]".
`;
