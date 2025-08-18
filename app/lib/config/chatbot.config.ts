import { ChatConfig } from '../types/chat.types';

export const chatbotConfig: ChatConfig = {
  botName: process.env.NEXT_PUBLIC_CHATBOT_NAME || 'Kaizer',
  botAvatar: '/bot-avatar.png',
  botDescription: 'Your intelligent virtual assistant',
  welcomeMessage: "👋 Hello! I'm Kaizer, your virtual assistant. How can I help you today?",
  errorMessage: "I'm sorry, something went wrong. Please try again later.",
  offlineMessage: "I'm currently offline. Please check back later.",
  typingDelay: 1000,
  theme: {
    primaryColor: '#6366f1',
    secondaryColor: '#8b5cf6',
    fontFamily: 'Inter, system-ui, sans-serif',
  },
  features: {
    fileUpload: true,
    voiceInput: true,
    quickReplies: true,
    markdown: true,
    soundNotifications: true,
    exportChat: true,
    multiLanguage: false,
  },
  businessHours: {
    timezone: 'Africa/Johannesburg',
    schedule: {
      monday: { open: '08:00', close: '17:00' },
      tuesday: { open: '08:00', close: '17:00' },
      wednesday: { open: '08:00', close: '17:00' },
      thursday: { open: '08:00', close: '17:00' },
      friday: { open: '08:00', close: '17:00' },
      saturday: { open: '09:00', close: '13:00' },
      sunday: { open: 'closed', close: 'closed' },
    },
  },
};

export const getConfig = (): ChatConfig => chatbotConfig;

export const isBusinessHours = (): boolean => {
  if (!chatbotConfig.businessHours) return true;
  
  const now = new Date();
  const day = now.toLocaleLowerCase().substring(0, 3);
  const daySchedule = chatbotConfig.businessHours.schedule[day];
  
  if (!daySchedule || daySchedule.open === 'closed') return false;
  
  const currentTime = now.getHours() * 60 + now.getMinutes();
  const [openHour, openMin] = daySchedule.open.split(':').map(Number);
  const [closeHour, closeMin] = daySchedule.close.split(':').map(Number);
  
  const openTime = openHour * 60 + openMin;
  const closeTime = closeHour * 60 + closeMin;
  
  return currentTime >= openTime && currentTime <= closeTime;
};