'use client';

import { ChatWindow } from './components/Chatbot/ChatWindow';
import { Footer } from './components/Footer/Footer';
import { Toaster } from 'sonner';
import { useEffect } from 'react';
import { useChatStore } from './lib/store/chat-store';

export default function Home() {
  const { theme } = useChatStore();

  useEffect(() => {
    if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 
                      dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 gradient-text">
              Welcome to Kaizer
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Your intelligent virtual assistant, ready to help 24/7
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg 
                            hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-full 
                              flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">💬</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Instant Support</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Get immediate answers to your questions anytime
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg 
                            hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full 
                              flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Smart Responses</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Intelligent pattern matching for accurate assistance
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg 
                            hover:shadow-xl transition-shadow duration-300">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full 
                              flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Use quick replies for faster interactions
                </p>
              </div>
            </div>
            
            <div className="mt-16 p-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm 
                          rounded-2xl border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-semibold mb-4">How can Kaizer help you?</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <button className="px-4 py-2 bg-white dark:bg-gray-800 rounded-lg 
                                 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors 
                                 border border-gray-200 dark:border-gray-600">
                  📚 FAQs
                </button>
                <button className="px-4 py-2 bg-white dark:bg-gray-800 rounded-lg 
                                 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors 
                                 border border-gray-200 dark:border-gray-600">
                  🎯 Services
                </button>
                <button className="px-4 py-2 bg-white dark:bg-gray-800 rounded-lg 
                                 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors 
                                 border border-gray-200 dark:border-gray-600">
                  📞 Contact
                </button>
                <button className="px-4 py-2 bg-white dark:bg-gray-800 rounded-lg 
                                 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors 
                                 border border-gray-200 dark:border-gray-600">
                  💡 Support
                </button>
              </div>
            </div>
            
            <div className="mt-12 text-sm text-gray-500 dark:text-gray-400">
              <p>Click the chat button in the bottom right to start a conversation</p>
            </div>
          </div>
        </div>
      </div>
      
      <ChatWindow />
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: theme === 'dark' ? '#1f2937' : '#ffffff',
            color: theme === 'dark' ? '#f9fafb' : '#111827',
            border: theme === 'dark' ? '1px solid #374151' : '1px solid #e5e7eb',
          },
        }}
      />
    </>
  );
}