
export interface Message {
  id: string;
  sender: 'user' | 'bot' | 'agent' | 'system';
  content: string;
  timestamp: number;
  quickReplies?: QuickReply[];
  metadata?: {
    source?: 'zia' | 'kb' | 'claude' | 'crisis' | 'system';
    intent?: string;
    score?: number;
    articles?: any[];
  };
}

export interface QuickReply {
  label: string;
  value: string;
}

export interface Conversation {
  id: string;
  sessionId: string;
  userId: string;
  userType: 'visitor' | 'customer';
  channel: string;
  language: string;
  status: 'active' | 'escalated' | 'closed';
  resolutionType?: string;
}

export interface AIReponse {
  bot_id: string;
  content: string;
  quick_replies?: QuickReply[];
  metadata?: any;
}
