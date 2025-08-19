'use client';

import { useState, useRef, KeyboardEvent, ChangeEvent } from 'react';
import { Send, Paperclip, Mic } from 'lucide-react';
import { motion } from 'framer-motion';
import { chatbotConfig } from '@/app/lib/config/chatbot.config';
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
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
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

  const toggleRecording = () => {
    if (!chatbotConfig.features.voiceInput) return;
    setIsRecording(!isRecording);
  };

  return (
    <div className="p-4 sm:p-6 border-t border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
      {/* Attachments Preview */}
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {attachments.map(attachment => (
            <div
              key={attachment.id}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 
                       rounded-lg text-sm border border-gray-200 dark:border-gray-700"
            >
              <Paperclip size={14} />
              <span className="max-w-[150px] truncate">{attachment.name}</span>
              <button
                onClick={() => setAttachments(attachments.filter(a => a.id !== attachment.id))}
                className="text-gray-500 hover:text-red-500 text-lg leading-none ml-1"
                aria-label="Remove attachment"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
      
      <div className="flex items-end gap-3 sm:gap-4">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="w-full px-4 py-3 pr-16 sm:px-6 sm:py-4 sm:pr-20 bg-gray-50/80 dark:bg-gray-800/80 
                     border border-gray-300/50 dark:border-gray-600/50 rounded-2xl resize-none focus:outline-none 
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm
                     disabled:opacity-50 disabled:cursor-not-allowed max-h-[120px]
                     text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 text-base"
          />
          
          {/* Input Actions */}
          <div className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 flex items-center gap-1">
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
                           transition-colors disabled:opacity-50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                  aria-label="Attach file"
                >
                  <Paperclip size={16} />
                </button>
              </>
            )}
            
            {chatbotConfig.features.voiceInput && (
              <button
                onClick={toggleRecording}
                disabled={disabled}
                className={`p-1.5 transition-colors disabled:opacity-50 rounded-lg ${
                  isRecording 
                    ? 'text-red-500 animate-pulse' 
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                aria-label={isRecording ? 'Stop recording' : 'Start recording'}
              >
                <Mic size={16} />
              </button>
            )}
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSend}
          disabled={disabled || (!message.trim() && attachments.length === 0)}
          className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-blue-600 to-indigo-600 
                   hover:from-blue-700 hover:to-indigo-700 disabled:bg-gray-300 
                   dark:disabled:bg-gray-600 text-white rounded-xl flex items-center 
                   justify-center transition-all duration-200 disabled:cursor-not-allowed 
                   shadow-lg hover:shadow-xl disabled:shadow-none"
          aria-label="Send message"
        >
          <Send size={16} className="sm:w-[18px] sm:h-[18px]" />
        </motion.button>
      </div>
    </div>
  );
}