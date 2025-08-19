"use client"

import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Minimize2, Maximize2 } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { ChatHeader } from './ChatHeader'
import { MessageList } from './MessageList'
import { InputArea } from './InputArea'
import { QuickActions } from './QuickActions'
import { Message } from '@/lib/kaizer-engine/types'
import { IntentProcessor } from '@/lib/kaizer-engine/processor'

interface ChatInterfaceProps {
  onClose: () => void
}

export function ChatInterface({ onClose }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm Kaizer, your AI assistant. How can I help you today?",
      timestamp: new Date(),
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const processor = useRef(new IntentProcessor())

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }
    
    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    setTimeout(() => {
      const response = processor.current.process(content, {
        messages: messages,
        sessionId: 'session-' + Date.now(),
        startTime: new Date(),
        lastInteraction: new Date(),
      })

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date(),
        metadata: {
          actions: response.actions,
        }
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 800)
  }

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply)
  }

  return (
    <div className={cn(
      "glass rounded-2xl shadow-2xl flex flex-col overflow-hidden",
      "border border-zinc-800/50",
      isMinimized ? "h-[60px]" : "h-[600px] max-h-[80vh]"
    )}>
      <ChatHeader 
        onClose={onClose}
        onMinimize={() => setIsMinimized(!isMinimized)}
        isMinimized={isMinimized}
      />
      
      {!isMinimized && (
        <>
          <MessageList 
            messages={messages} 
            isTyping={isTyping}
          />
          
          <QuickActions 
            suggestions={['View Portfolio', 'Technical Skills', 'Contact Me']}
            onSelect={handleQuickReply}
          />
          
          <InputArea onSend={handleSendMessage} />
        </>
      )}
    </div>
  )
}