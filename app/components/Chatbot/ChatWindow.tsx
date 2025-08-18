'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useChatStore } from '@/app/lib/store/chat-store';
import { ChatbotProcessor } from '@/app/lib/chatbot-engine/processor';
import { chatbotConfig } from '@/app/lib/config/chatbot.config';
import { Header } from './Header';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { QuickReplies } from './QuickReplies';
import { Message, Attachment } from '@/app/lib/types/chat.types';
import { playNotificationSound, cn } from '@/app/lib/utils/helpers';
import { toast } from 'sonner';

export function ChatWindow() {
  const {
    isOpen,
    isMinimized,
    isTyping,
    currentSession,
    unreadCount,
    toggleChat,
    setTyping,
    addMessage,
    markAsRead,
  } = useChatStore();

  const [processor] = useState(() => new ChatbotProcessor());
  const [quickReplies, setQuickReplies] = useState<any[]>([]);

  useEffect(() => {
    if (isOpen) {
      markAsRead();
    }
  }, [isOpen, markAsRead]);

  useEffect(() => {
    if (currentSession && currentSession.messages.length === 0) {
      const welcomeMessage: Message = {
        id: `welcome_${Date.now()}`,
        role: 'assistant',
        content: chatbotConfig.welcomeMessage,
        timestamp: new Date(),
        quickReplies: [
          { id: 'help', text: 'How can you help?', value: 'help' },
          { id: 'services', text: 'Your services', value: 'services' },
          { id: 'contact', text: 'Contact info', value: 'contact' },
        ],
      };
      addMessage(welcomeMessage);
      setQuickReplies(welcomeMessage.quickReplies || []);
    }
  }, [currentSession]);

  const handleSendMessage = async (content: string, attachments?: Attachment[]) => {
    if (!currentSession) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
      attachments,
      status: 'sent',
    };

    addMessage(userMessage);
    setQuickReplies([]);
    setTyping(true);

    try {
      await new Promise(resolve => setTimeout(resolve, chatbotConfig.typingDelay));
      
      const response = await processor.processMessage(
        content,
        currentSession.context || { language: 'en', theme: 'system' }
      );
      
      addMessage(response);
      
      if (response.quickReplies) {
        setQuickReplies(response.quickReplies);
      }
      
      if (chatbotConfig.features.soundNotifications && !isOpen) {
        playNotificationSound();
      }
    } catch (error) {
      console.error('Error processing message:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setTyping(false);
    }
  };

  const handleQuickReply = (value: string) => {
    handleSendMessage(value);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleChat}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-indigo-500 
                     to-purple-500 rounded-full shadow-lg flex items-center justify-center 
                     text-white hover:from-indigo-600 hover:to-purple-600 transition-all duration-200"
            aria-label="Open chat"
          >
            <MessageCircle size={24} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs 
                             rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && currentSession && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.3 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={cn(
              'fixed z-50 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl flex flex-col',
              'bottom-6 right-6',
              'w-[380px] h-[600px]',
              'md:w-[420px] md:h-[650px]',
              'max-w-[calc(100vw-48px)] max-h-[calc(100vh-48px)]'
            )}
          >
            <Header />
            
            <MessageList 
              messages={currentSession.messages} 
              isTyping={isTyping}
            />
            
            {quickReplies.length > 0 && (
              <QuickReplies 
                replies={quickReplies} 
                onSelect={handleQuickReply}
              />
            )}
            
            <MessageInput 
              onSendMessage={handleSendMessage}
              disabled={isTyping}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}