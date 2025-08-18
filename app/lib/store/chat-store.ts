import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ChatState, Message, ChatSession, SessionContext, ChatTheme } from '../types/chat.types';

interface ChatStore extends ChatState {
  toggleChat: () => void;
  minimizeChat: () => void;
  setTyping: (isTyping: boolean) => void;
  addMessage: (message: Message) => void;
  createSession: () => void;
  endSession: () => void;
  clearSessions: () => void;
  setTheme: (theme: ChatTheme) => void;
  markAsRead: () => void;
  updateSessionContext: (context: Partial<SessionContext>) => void;
  exportSession: (sessionId: string) => string;
  importSession: (sessionData: string) => void;
}

const createNewSession = (): ChatSession => ({
  id: `session_${Date.now()}`,
  messages: [],
  startedAt: new Date(),
  lastActivity: new Date(),
  context: {
    language: 'en',
    theme: 'system',
    metadata: {},
  },
});

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      isOpen: false,
      isMinimized: false,
      isTyping: false,
      currentSession: null,
      sessions: [],
      unreadCount: 0,
      theme: 'system',

      toggleChat: () => set((state) => {
        if (!state.isOpen && !state.currentSession) {
          const newSession = createNewSession();
          return {
            isOpen: true,
            isMinimized: false,
            currentSession: newSession,
            sessions: [...state.sessions, newSession],
            unreadCount: 0,
          };
        }
        return {
          isOpen: !state.isOpen,
          isMinimized: false,
          unreadCount: state.isOpen ? state.unreadCount : 0,
        };
      }),

      minimizeChat: () => set({ isMinimized: true, isOpen: false }),

      setTyping: (isTyping) => set({ isTyping }),

      addMessage: (message) => set((state) => {
        if (!state.currentSession) return state;

        const updatedSession = {
          ...state.currentSession,
          messages: [...state.currentSession.messages, message],
          lastActivity: new Date(),
        };

        const updatedSessions = state.sessions.map((session) =>
          session.id === updatedSession.id ? updatedSession : session
        );

        const shouldIncrementUnread = 
          message.role === 'assistant' && (!state.isOpen || state.isMinimized);

        return {
          currentSession: updatedSession,
          sessions: updatedSessions,
          unreadCount: shouldIncrementUnread ? state.unreadCount + 1 : state.unreadCount,
        };
      }),

      createSession: () => set((state) => {
        const newSession = createNewSession();
        return {
          currentSession: newSession,
          sessions: [...state.sessions, newSession],
        };
      }),

      endSession: () => set((state) => ({
        currentSession: null,
        isOpen: false,
        isMinimized: false,
      })),

      clearSessions: () => set({
        sessions: [],
        currentSession: null,
        unreadCount: 0,
      }),

      setTheme: (theme) => set({ theme }),

      markAsRead: () => set({ unreadCount: 0 }),

      updateSessionContext: (context) => set((state) => {
        if (!state.currentSession) return state;

        const updatedSession = {
          ...state.currentSession,
          context: {
            ...state.currentSession.context!,
            ...context,
          },
        };

        const updatedSessions = state.sessions.map((session) =>
          session.id === updatedSession.id ? updatedSession : session
        );

        return {
          currentSession: updatedSession,
          sessions: updatedSessions,
        };
      }),

      exportSession: (sessionId) => {
        const state = get();
        const session = state.sessions.find((s) => s.id === sessionId);
        if (!session) return '';
        
        return JSON.stringify(session, null, 2);
      },

      importSession: (sessionData) => set((state) => {
        try {
          const session = JSON.parse(sessionData) as ChatSession;
          session.startedAt = new Date(session.startedAt);
          session.lastActivity = new Date(session.lastActivity);
          session.messages = session.messages.map((msg) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          }));
          
          return {
            sessions: [...state.sessions, session],
          };
        } catch (error) {
          console.error('Failed to import session:', error);
          return state;
        }
      }),
    }),
    {
      name: 'kaizer-chat-storage',
      partialize: (state) => ({
        sessions: state.sessions,
        theme: state.theme,
      }),
    }
  )
);