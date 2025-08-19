export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  timestamp: Date;
  metadata?: {
    intent?: string;
    confidence?: number;
    actions?: Action[];
  };
}

export interface Action {
  type: 'link' | 'email' | 'download' | 'code' | 'quickReply';
  label: string;
  value: string;
  icon?: string;
}

export interface Intent {
  name: string;
  patterns: RegExp[];
  priority: number;
  response: (input: string, context?: ConversationContext) => Response;
}

export interface Response {
  message: string;
  actions?: Action[];
  quickReplies?: string[];
  metadata?: Record<string, any>;
}

export interface ConversationContext {
  messages: Message[];
  userProfile?: UserProfile;
  sessionId: string;
  startTime: Date;
  lastInteraction: Date;
}

export interface UserProfile {
  name?: string;
  email?: string;
  preferences?: Record<string, any>;
}

export interface KaizerConfig {
  identity: {
    name: string;
    role: string;
    avatar?: string;
    personality: string;
  };
  theme: {
    mode: 'dark' | 'light';
    primaryColor: string;
    glowEffects: boolean;
    glassMorphism: boolean;
    animations: 'smooth' | 'instant' | 'reduced';
  };
  features: {
    codeHighlighting: boolean;
    voiceInput: boolean;
    fileUploads: boolean;
    emailIntegration: boolean;
    calendarBooking: boolean;
  };
  responses: {
    typingSpeed: number;
    simulateTyping: boolean;
    defaultDelay: number;
  };
}