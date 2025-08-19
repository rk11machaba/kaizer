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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-72 lg:h-72 bg-blue-400/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-72 lg:h-72 bg-purple-400/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-700"></div>
        <div className="absolute bottom-1/4 left-1/3 w-32 h-32 sm:w-48 sm:h-48 lg:w-72 lg:h-72 bg-indigo-400/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative px-6 py-16 sm:py-20 lg:py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            {/* Logo */}
            <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 mb-8 sm:mb-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl sm:rounded-3xl shadow-lg">
              <span className="text-3xl sm:text-4xl font-bold text-white">K</span>
            </div>
            
            {/* Main Title */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 sm:mb-10">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Kaizer
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl sm:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 mb-12 sm:mb-16 max-w-4xl mx-auto leading-relaxed px-4">
              Your intelligent AI assistant ready to help with anything you need
            </p>
            
            {/* Status badges */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-16 sm:mb-20 px-4">
              <div className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-green-200 dark:border-green-700 text-green-700 dark:text-green-300 rounded-full text-sm sm:text-base font-medium shadow-sm">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                Online Now
              </div>
              <div className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 rounded-full text-sm sm:text-base font-medium shadow-sm">
                <span className="text-blue-500 text-lg sm:text-xl">⚡</span>
                Instant Responses
              </div>
              <div className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-300 rounded-full text-sm sm:text-base font-medium shadow-sm">
                <span className="text-purple-500 text-lg sm:text-xl">🧠</span>
                AI Powered
              </div>
            </div>

            {/* CTA Button */}
            <div className="mb-20 sm:mb-24 px-4">
              <button className="w-full xs:w-auto inline-flex items-center justify-center gap-3 sm:gap-4 px-10 sm:px-12 py-4 sm:py-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-lg sm:text-xl rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <span className="text-2xl sm:text-3xl">💬</span>
                Start Chatting Now
              </button>
              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-6 sm:mt-8">
                Click the chat button in the bottom right corner
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16 sm:mb-20 lg:mb-24">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 sm:mb-8">
              Why Choose Kaizer?
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto px-4">
              Experience the future of AI assistance with our advanced features
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
            <div className="group bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-3xl p-8 sm:p-10 lg:p-12 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-8 sm:mb-10 group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl sm:text-3xl lg:text-4xl">🚀</span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">Lightning Fast</h3>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Get instant responses with our optimized AI engine. No waiting, just immediate help when you need it.
              </p>
            </div>
            
            <div className="group bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-3xl p-8 sm:p-10 lg:p-12 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-8 sm:mb-10 group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl sm:text-3xl lg:text-4xl">🎯</span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">Smart & Accurate</h3>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Advanced pattern matching and context awareness ensure you get relevant and helpful responses every time.
              </p>
            </div>
            
            <div className="group bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-3xl p-8 sm:p-10 lg:p-12 shadow-lg border border-white/50 dark:border-gray-700/50 hover:shadow-xl hover:scale-105 transition-all duration-300 sm:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mb-8 sm:mb-10 group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl sm:text-3xl lg:text-4xl">💡</span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">Always Learning</h3>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Our AI continuously improves to provide better assistance and more personalized interactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="relative py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-12 sm:mb-16">
            What can I help you with?
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            <button className="group p-8 sm:p-10 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/50 dark:border-gray-700/50 hover:shadow-lg hover:scale-105 transition-all duration-200">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-200">❓</div>
              <div className="font-semibold text-gray-900 dark:text-white text-base sm:text-lg lg:text-xl">General Help</div>
            </button>
            <button className="group p-8 sm:p-10 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/50 dark:border-gray-700/50 hover:shadow-lg hover:scale-105 transition-all duration-200">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-200">🛠️</div>
              <div className="font-semibold text-gray-900 dark:text-white text-base sm:text-lg lg:text-xl">Our Services</div>
            </button>
            <button className="group p-8 sm:p-10 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/50 dark:border-gray-700/50 hover:shadow-lg hover:scale-105 transition-all duration-200">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-200">📞</div>
              <div className="font-semibold text-gray-900 dark:text-white text-base sm:text-lg lg:text-xl">Contact Info</div>
            </button>
            <button className="group p-8 sm:p-10 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/50 dark:border-gray-700/50 hover:shadow-lg hover:scale-105 transition-all duration-200">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-200">📚</div>
              <div className="font-semibold text-gray-900 dark:text-white text-base sm:text-lg lg:text-xl">Learn More</div>
            </button>
          </div>
        </div>
      </section>
      
      <Footer />
      <ChatWindow />
      
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: theme === 'dark' ? 'rgba(31, 41, 55, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            color: theme === 'dark' ? '#f9fafb' : '#111827',
            border: theme === 'dark' ? '1px solid rgba(55, 65, 81, 0.5)' : '1px solid rgba(229, 231, 235, 0.5)',
            backdropFilter: 'blur(10px)',
            borderRadius: '16px',
          },
        }}
      />
    </div>
  );
}