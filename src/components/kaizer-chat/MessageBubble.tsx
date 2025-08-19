"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { User, Bot, ExternalLink, Download, Mail } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { Message } from '@/lib/kaizer-engine/types'

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  const renderActions = () => {
    if (!message.metadata?.actions) return null

    return (
      <div className="mt-2 flex flex-wrap gap-2">
        {message.metadata.actions.map((action, index) => {
          const Icon = action.type === 'link' ? ExternalLink :
                      action.type === 'download' ? Download :
                      action.type === 'email' ? Mail : null

          if (!Icon) return null

          return (
            <motion.a
              key={index}
              href={action.type === 'email' ? `mailto:${action.value}` : action.value}
              target={action.type === 'link' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg",
                "bg-zinc-800/50 hover:bg-zinc-700/50",
                "text-xs text-zinc-300 hover:text-white",
                "transition-all duration-200"
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="w-3 h-3" />
              {action.label}
            </motion.a>
          )
        })}
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "flex items-start space-x-2",
        isUser && "flex-row-reverse space-x-reverse"
      )}
    >
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
        isUser 
          ? "bg-gradient-to-r from-purple-600 to-pink-600" 
          : "bg-gradient-to-r from-blue-600 to-cyan-600"
      )}>
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-white" />
        )}
      </div>
      
      <div className={cn(
        "max-w-[80%]",
        isUser && "items-end"
      )}>
        <div className={cn(
          "px-4 py-3 rounded-2xl",
          isUser 
            ? "bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/20 rounded-tr-sm" 
            : "glass rounded-tl-sm"
        )}>
          <p className="text-sm text-zinc-100 whitespace-pre-wrap">
            {message.content}
          </p>
          {renderActions()}
        </div>
        <p className="text-xs text-zinc-500 mt-1 px-1">
          {new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
    </motion.div>
  )
}