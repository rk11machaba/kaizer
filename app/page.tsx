"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Bot, Zap, Brain, Shield, Code, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-cyan-600/5" />
      
      <section className="relative px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 mb-8 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 shadow-2xl shadow-blue-500/25">
              <Bot className="w-12 h-12 text-white" />
            </div>
            
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-8">
              <span className="text-gradient">Kaizer</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
              Professional AI Assistant powered by advanced NLP, ready to help with technical questions, project discussions, and more.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="glass px-6 py-3 rounded-full flex items-center gap-2"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium">Online Now</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="glass px-6 py-3 rounded-full flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium">Instant Response</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="glass px-6 py-3 rounded-full flex items-center gap-2"
              >
                <Brain className="w-4 h-4 text-purple-500" />
                <span className="text-sm font-medium">AI Powered</span>
              </motion.div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glow-hover bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg shadow-blue-500/25"
            >
              Click the chat button to start →
            </motion.button>
          </motion.div>
        </div>
      </section>

      <section className="relative py-24 px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="text-gradient">Professional Features</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience cutting-edge AI assistance with enterprise-grade capabilities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Code className="w-8 h-8" />,
                title: "Technical Expertise",
                description: "Deep knowledge of React, Next.js, TypeScript, and modern web technologies",
                gradient: "from-blue-600 to-cyan-600"
              },
              {
                icon: <Brain className="w-8 h-8" />,
                title: "Context Awareness",
                description: "Understands conversation context to provide relevant and accurate responses",
                gradient: "from-purple-600 to-pink-600"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Secure & Private",
                description: "Your conversations are private and secure with enterprise-grade protection",
                gradient: "from-green-600 to-teal-600"
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Lightning Fast",
                description: "Optimized for instant responses with zero latency",
                gradient: "from-yellow-600 to-orange-600"
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: "Smart Actions",
                description: "Quick actions, file downloads, and direct integrations",
                gradient: "from-pink-600 to-rose-600"
              },
              {
                icon: <Bot className="w-8 h-8" />,
                title: "Always Learning",
                description: "Continuously improving to provide better assistance",
                gradient: "from-indigo-600 to-blue-600"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass glass-hover p-8 rounded-2xl group"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass gradient-border p-12 rounded-3xl"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Experience the Future?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start a conversation with Kaizer and discover how AI can transform your workflow
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold shadow-lg shadow-blue-500/25"
              >
                Open Chat
              </motion.button>
              <motion.a
                href="https://github.com/yourusername/kaizer"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-xl glass glass-hover font-semibold"
              >
                View on GitHub
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="relative py-12 px-6 border-t border-zinc-800/50">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold text-lg">Kaizer</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Kaizer Chat. Built with Next.js & TypeScript.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}