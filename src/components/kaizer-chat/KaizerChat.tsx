"use client"

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { ChatInterface } from './ChatInterface'

export function KaizerChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('kaizer-chat-interacted')
    if (stored) setHasInteracted(true)
  }, [])

  const handleOpen = () => {
    setIsOpen(true)
    if (!hasInteracted) {
      setHasInteracted(true)
      localStorage.setItem('kaizer-chat-interacted', 'true')
    }
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-50 sm:w-[440px] w-[calc(100vw-3rem)]"
          >
            <ChatInterface onClose={() => setIsOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpen}
            className={cn(
              "fixed bottom-6 right-6 z-50",
              "w-14 h-14 rounded-full",
              "bg-gradient-to-r from-blue-600 to-cyan-600",
              "text-white shadow-2xl",
              "flex items-center justify-center",
              "hover:shadow-blue-500/40",
              "transition-shadow duration-300",
              "group"
            )}
          >
            <MessageCircle className="w-6 h-6" />
            {!hasInteracted && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, duration: 0.3 }}
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"
              />
            )}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}