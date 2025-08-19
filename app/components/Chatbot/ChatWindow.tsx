'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Minimize2, Sun, Moon, Download } from 'lucide-react';
import { useChatStore } from '@/app/lib/store/chat-store';
import { ChatbotProcessor } from '@/app/lib/chatbot-engine/processor';
import { chatbotConfig } from '@/app/lib/config/chatbot.config';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { QuickReplies } from './QuickReplies';
import { Message, Attachment } from '@/app/lib/types/chat.types';
import { playNotificationSound, downloadFile, generateSessionFilename } from '@/app/lib/utils/helpers';
import { toast } from 'sonner';

export function ChatWindow() {
  const {
    isOpen,
    isMinimized,
    isTyping,
    currentSession,
    unreadCount,
    toggleChat,
    minimizeChat,
    setTyping,
    addMessage,
    markAsRead,
    theme,
    setTheme,
    exportSession,
    clearSessions,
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
  }, [currentSession, addMessage]);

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

  const handleExport = () => {
    if (currentSession) {
      const data = exportSession(currentSession.id);
      downloadFile(data, generateSessionFilename());
      toast.success('Chat history exported successfully!');
    }
  };

  const handleClearChat = () => {
    if (confirm('Are you sure you want to clear all chat history?')) {
      clearSessions();
      toast.success('Chat history cleared.');
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark';
    setTheme(newTheme);
  };

  return (
    <>
      {/* Chat FAB */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleChat}
            className="fixed bottom-4 right-4 w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 
                     hover:from-blue-700 hover:to-indigo-700 text-white rounded-full shadow-xl 
                     flex items-center justify-center z-50 transition-all duration-200 
                     hover:shadow-2xl border-2 border-white/20"
            aria-label="Open chat"
          >
            <MessageCircle size={24} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs 
                             rounded-full w-5 h-5 flex items-center justify-center font-medium">
                {unreadCount}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && currentSession && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="fixed inset-x-2 bottom-2 top-2 
                     sm:inset-x-auto sm:top-auto sm:bottom-6 sm:right-6 sm:w-96 sm:h-[600px] 
                     sm:max-w-[calc(100vw-3rem)] sm:max-h-[calc(100vh-3rem)] 
                     bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl border 
                     border-white/50 dark:border-gray-700/50 overflow-hidden z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 sm:p-4 
                          flex items-center justify-between rounded-t-2xl sm:rounded-t-3xl">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-sm sm:text-lg font-bold">K</span>
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 sm:-bottom-1 sm:-right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-400 rounded-full border-1 sm:border-2 border-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">{chatbotConfig.botName}</h3>
                  <p className="text-xs opacity-90">Online & ready to help</p>
                </div>
              </div>
              
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  onClick={toggleTheme}
                  className="p-1.5 sm:p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun size={14} className="sm:w-4 sm:h-4" /> : <Moon size={14} className="sm:w-4 sm:h-4" />}
                </button>
                
                <button
                  onClick={handleExport}
                  className="hidden xs:block p-1.5 sm:p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Export chat"
                >
                  <Download size={14} className="sm:w-4 sm:h-4" />
                </button>
                
                <button
                  onClick={minimizeChat}
                  className="hidden xs:block p-1.5 sm:p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Minimize"
                >
                  <Minimize2 size={14} className="sm:w-4 sm:h-4" />
                </button>
                
                <button
                  onClick={toggleChat}
                  className="p-1.5 sm:p-2 rounded-lg text-white/80 hover:text-white hover:bg-red-400/20 transition-colors"
                  aria-label="Close"
                >
                  <X size={14} className="sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
            
            {/* Messages */}
            <div className="flex-1 flex flex-col min-h-0">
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}