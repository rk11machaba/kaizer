'use client';

import { motion } from 'framer-motion';
import { QuickReply } from '@/app/lib/types/chat.types';

interface QuickRepliesProps {
  replies: QuickReply[];
  onSelect: (value: string) => void;
}

export function QuickReplies({ replies, onSelect }: QuickRepliesProps) {
  return (
    <div className="flex flex-wrap gap-2 px-4 py-2">
      {replies.map((reply, index) => (
        <motion.button
          key={reply.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => onSelect(reply.value)}
          className="px-3 py-1.5 text-sm bg-white dark:bg-gray-800 border border-gray-300 
                   dark:border-gray-600 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 
                   transition-colors duration-200 focus:outline-none focus:ring-2 
                   focus:ring-indigo-500 dark:focus:ring-indigo-400"
        >
          {reply.icon && <span className="mr-1">{reply.icon}</span>}
          {reply.text}
        </motion.button>
      ))}
    </div>
  );
}