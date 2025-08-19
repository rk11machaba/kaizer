"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

interface QuickActionsProps {
  suggestions: string[]
  onSelect: (suggestion: string) => void
}

export function QuickActions({ suggestions, onSelect }: QuickActionsProps) {
  return (
    <div className="px-4 pb-2">
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(suggestion)}
            className={cn(
              "px-3 py-1.5 rounded-full",
              "bg-zinc-800/50 hover:bg-zinc-700/50",
              "border border-zinc-700/50 hover:border-blue-500/50",
              "text-xs text-zinc-300 hover:text-white",
              "transition-all duration-200"
            )}
          >
            {suggestion}
          </motion.button>
        ))}
      </div>
    </div>
  )
}