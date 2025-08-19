"use client"

import React from 'react'
import { X, Minimize2, Maximize2, Bot } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface ChatHeaderProps {
  onClose: () => void
  onMinimize: () => void
  isMinimized: boolean
}

export function ChatHeader({ onClose, onMinimize, isMinimized }: ChatHeaderProps) {
  return (
    <div className="glass-hover p-4 border-b border-zinc-800/50">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Kaizer</h3>
            <p className="text-xs text-zinc-400">AI Assistant</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={onMinimize}
            className={cn(
              "p-2 rounded-lg hover:bg-zinc-800/50 transition-colors",
              "text-zinc-400 hover:text-white"
            )}
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className={cn(
              "p-2 rounded-lg hover:bg-zinc-800/50 transition-colors",
              "text-zinc-400 hover:text-white"
            )}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}