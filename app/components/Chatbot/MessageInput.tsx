'use client';

import { useState, useRef, KeyboardEvent, ChangeEvent } from 'react';
import { Send, Paperclip, Mic, Image, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { chatbotConfig } from '@/app/lib/config/chatbot.config';
import { formatFileSize } from '@/app/lib/utils/helpers';
import { Attachment } from '@/app/lib/types/chat.types';

interface MessageInputProps {
  onSendMessage: (message: string, attachments?: Attachment[]) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function MessageInput({ 
  onSendMessage, 
  disabled = false,
  placeholder = "Type your message..."
}: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (message.trim() || attachments.length > 0) {
      onSendMessage(message.trim(), attachments);
      setMessage('');
      setAttachments([]);
      
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    const newAttachments: Attachment[] = files.map(file => ({
      id: `file_${Date.now()}_${Math.random()}`,
      name: file.name,
      type: file.type,
      size: file.size,
    }));
    
    setAttachments([...attachments, ...newAttachments]);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments(attachments.filter(a => a.id !== id));
  };

  const toggleRecording = () => {
    if (!chatbotConfig.features.voiceInput) return;
    
    setIsRecording(!isRecording);
    // Voice recording implementation would go here
  };

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 p-4">
      <AnimatePresence>
        {attachments.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-3 flex flex-wrap gap-2"
          >
            {attachments.map(attachment => (
              <div
                key={attachment.id}
                className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 
                         rounded-lg text-sm"
              >
                {attachment.type.startsWith('image/') ? (
                  <Image size={16} />
                ) : (
                  <Paperclip size={16} />
                )}
                <span className="max-w-[150px] truncate">{attachment.name}</span>
                <span className="text-xs text-gray-500">
                  {formatFileSize(attachment.size)}
                </span>
                <button
                  onClick={() => removeAttachment(attachment.id)}
                  className="ml-1 hover:text-red-500 transition-colors"
                  aria-label="Remove attachment"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="flex items-end space-x-2">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            className="w-full px-4 py-3 pr-12 bg-gray-50 dark:bg-gray-800 border border-gray-300 
                     dark:border-gray-600 rounded-2xl resize-none focus:outline-none 
                     focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 
                     disabled:opacity-50 disabled:cursor-not-allowed max-h-[150px]"
            rows={1}
          />
          
          <div className="absolute bottom-3 right-3 flex items-center space-x-1">
            {chatbotConfig.features.fileUpload && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                  accept="image/*,.pdf,.doc,.docx,.txt"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={disabled}
                  className="p-1.5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 
                           transition-colors disabled:opacity-50"
                  aria-label="Attach file"
                >
                  <Paperclip size={18} />
                </button>
              </>
            )}
            
            {chatbotConfig.features.voiceInput && (
              <button
                onClick={toggleRecording}
                disabled={disabled}
                className={`p-1.5 transition-colors disabled:opacity-50 ${
                  isRecording 
                    ? 'text-red-500 animate-pulse' 
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
                aria-label={isRecording ? 'Stop recording' : 'Start recording'}
              >
                <Mic size={18} />
              </button>
            )}
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSend}
          disabled={disabled || (!message.trim() && attachments.length === 0)}
          className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full 
                   hover:from-indigo-600 hover:to-purple-600 disabled:opacity-50 
                   disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
          aria-label="Send message"
        >
          <Send size={20} />
        </motion.button>
      </div>
    </div>
  );
}