'use client';

import { X, Minimize2, Moon, Sun, Download, Trash2 } from 'lucide-react';
import { useChatStore } from '@/app/lib/store/chat-store';
import { chatbotConfig } from '@/app/lib/config/chatbot.config';
import { downloadFile, generateSessionFilename } from '@/app/lib/utils/helpers';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const { 
    minimizeChat, 
    toggleChat, 
    currentSession, 
    theme, 
    setTheme,
    clearSessions,
    exportSession 
  } = useChatStore();
  
  const [showMenu, setShowMenu] = useState(false);

  const handleExport = () => {
    if (currentSession) {
      const data = exportSession(currentSession.id);
      downloadFile(data, generateSessionFilename());
    }
  };

  const handleClearChat = () => {
    if (confirm('Are you sure you want to clear all chat history?')) {
      clearSessions();
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark';
    setTheme(newTheme);
  };

  return (
    <div className="flex items-center justify-between p-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 
                    text-white relative overflow-hidden rounded-t-3xl">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-50" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent 
                    rounded-full blur-2xl" />
      
      <div className="relative flex items-center space-x-4">
        <div className="relative">
          <div className="w-12 h-12 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl 
                        flex items-center justify-center backdrop-blur-sm border border-white/20
                        animate-breathe">
            <span className="text-xl font-bold text-white">K</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full 
                        border-2 border-white animate-pulse" />
        </div>
        <div>
          <h3 className="font-bold text-lg">{chatbotConfig.botName}</h3>
          <p className="text-sm opacity-90 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Online & ready to help
          </p>
        </div>
      </div>
      
      <div className="relative flex items-center space-x-2">
        <button
          onClick={toggleTheme}
          className="p-2.5 hover:bg-white/20 rounded-xl transition-all duration-300 
                   backdrop-blur-sm border border-white/10 hover:border-white/20 focus-ring"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2.5 hover:bg-white/20 rounded-xl transition-all duration-300 
                     backdrop-blur-sm border border-white/10 hover:border-white/20 focus-ring"
            aria-label="More options"
          >
            <Download size={18} />
          </button>
          
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg 
                         border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
              >
                <button
                  onClick={handleExport}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 
                           hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                >
                  <Download size={16} />
                  <span>Export Chat</span>
                </button>
                <button
                  onClick={handleClearChat}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 
                           hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
                >
                  <Trash2 size={16} />
                  <span>Clear History</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <button
          onClick={minimizeChat}
          className="p-2.5 hover:bg-white/20 rounded-xl transition-all duration-300 
                   backdrop-blur-sm border border-white/10 hover:border-white/20 focus-ring"
          aria-label="Minimize chat"
        >
          <Minimize2 size={18} />
        </button>
        
        <button
          onClick={toggleChat}
          className="p-2.5 hover:bg-white/20 hover:bg-red-500/20 rounded-xl transition-all duration-300 
                   backdrop-blur-sm border border-white/10 hover:border-red-400/30 focus-ring"
          aria-label="Close chat"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}