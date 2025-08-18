export type MessageRole = 'user' | 'assistant' | 'system';
export type MessageStatus = 'sending' | 'sent' | 'error';
export type ChatTheme = 'light' | 'dark' | 'system';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  status?: MessageStatus;
  attachments?: Attachment[];
  quickReplies?: QuickReply[];
  metadata?: Record<string, any>;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url?: string;
  base64?: string;
}

export interface QuickReply {
  id: string;
  text: string;
  value: string;
  icon?: string;
}

export interface ChatSession {
  id: string;
  messages: Message[];
  startedAt: Date;
  lastActivity: Date;
  context?: SessionContext;
}

export interface SessionContext {
  userId?: string;
  userName?: string;
  language: string;
  theme: ChatTheme;
  metadata?: Record<string, any>;
}

export interface Intent {
  id: string;
  name: string;
  patterns: RegExp[];
  responses: string[];
  priority: number;
  category: IntentCategory;
  quickReplies?: QuickReply[];
  action?: (context: SessionContext) => string;
}

export type IntentCategory = 
  | 'greeting'
  | 'farewell'
  | 'help'
  | 'about'
  | 'smalltalk'
  | 'product'
  | 'faq'
  | 'error'
  | 'contact'
  | 'navigation'
  | 'feedback';

export interface ChatConfig {
  botName: string;
  botAvatar: string;
  botDescription: string;
  welcomeMessage: string;
  errorMessage: string;
  offlineMessage: string;
  typingDelay: number;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
  };
  features: {
    fileUpload: boolean;
    voiceInput: boolean;
    quickReplies: boolean;
    markdown: boolean;
    soundNotifications: boolean;
    exportChat: boolean;
    multiLanguage: boolean;
  };
  businessHours?: {
    timezone: string;
    schedule: {
      [key: string]: { open: string; close: string };
    };
  };
}

export interface ChatState {
  isOpen: boolean;
  isMinimized: boolean;
  isTyping: boolean;
  currentSession: ChatSession | null;
  sessions: ChatSession[];
  unreadCount: number;
  theme: ChatTheme;
}

export interface ChatbotEngine {
  processMessage: (message: string, context: SessionContext) => Promise<Message>;
  getIntent: (message: string) => Intent | null;
  generateResponse: (intent: Intent, context: SessionContext) => string;
}