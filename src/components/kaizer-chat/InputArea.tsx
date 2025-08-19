"use client"

import React, { useState, useRef, KeyboardEvent } from 'react'
import { Send, Paperclip, Mic } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { motion } from 'framer-motion'

interface InputAreaProps {
  onSend: (message: string) => void
}

export function InputArea({ onSend }: InputAreaProps) {
  const [input, setInput] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (input.trim()) {
      onSend(input.trim())
      setInput('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
    }
  }

  return (
    <div className="p-4 border-t border-zinc-800/50">
      <div className="flex items-end space-x-2">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className={cn(
              "w-full px-4 py-3 pr-12",
              "bg-zinc-900/50 border border-zinc-800/50",
              "rounded-xl resize-none",
              "text-sm text-zinc-100 placeholder-zinc-500",
              "focus:outline-none focus:border-blue-500/50",
              "transition-all duration-200",
              "min-h-[48px] max-h-[120px]"
            )}
            rows={1}
          />
          <div className="absolute bottom-3 right-3 flex items-center space-x-1">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-1.5 rounded-lg hover:bg-zinc-800/50 text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <Paperclip className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-1.5 rounded-lg hover:bg-zinc-800/50 text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <Mic className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSend}
          disabled={!input.trim()}
          className={cn(
            "p-3 rounded-xl transition-all duration-200",
            "flex items-center justify-center",
            input.trim()
              ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40"
              : "bg-zinc-800/50 text-zinc-600 cursor-not-allowed"
          )}
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  )
}