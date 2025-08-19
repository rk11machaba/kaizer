'use client';

import { motion } from 'framer-motion';
import { QuickReply } from '@/app/lib/types/chat.types';

interface QuickRepliesProps {
  replies: QuickReply[];
  onSelect: (value: string) => void;
}

export function QuickReplies({ replies, onSelect }: QuickRepliesProps) {
  return (
    <div className="flex flex-wrap gap-3 sm:gap-4 px-4 py-4 sm:px-6 sm:py-5 bg-gray-50/80 dark:bg-gray-800/50 border-t border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">
      {replies.map((reply, index) => (
        <motion.button
          key={reply.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => onSelect(reply.value)}
          className="px-4 py-2 sm:px-5 sm:py-2.5 text-sm sm:text-base bg-white/80 dark:bg-gray-800/80 
                   border border-gray-300/50 dark:border-gray-600/50 rounded-full hover:bg-blue-50 
                   dark:hover:bg-gray-700 hover:border-blue-300 dark:hover:border-blue-500 backdrop-blur-sm
                   transition-all duration-200 text-gray-700 dark:text-gray-300 shadow-sm font-medium
                   hover:text-blue-700 dark:hover:text-blue-300 hover:shadow-md"
        >
          {reply.icon && <span className="mr-1">{reply.icon}</span>}
          {reply.text}
        </motion.button>
      ))}
    </div>
  );
}