import { Intent, Response } from '../types';

export const greetingsIntent: Intent = {
  name: 'greetings',
  priority: 10,
  patterns: [
    /^(hi|hey|hello|greetings|good\s+(morning|afternoon|evening))(\s+there)?$/i,
    /^(what's\s+up|wassup|sup|yo)$/i,
    /^(howdy|hola|bonjour|namaste)$/i,
  ],
  response: (input: string): Response => {
    const hour = new Date().getHours();
    let greeting = 'Hello';
    
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 17) greeting = 'Good afternoon';
    else greeting = 'Good evening';
    
    return {
      message: `${greeting}! I'm Kaizer, your AI assistant. I can help you with technical questions, information about projects, or just have a conversation. What can I do for you today?`,
      quickReplies: [
        'Tell me about your projects',
        'I need technical help',
        'Let\'s chat',
        'Contact information'
      ],
      actions: [
        {
          type: 'quickReply',
          label: 'View Portfolio',
          value: 'Show me your portfolio'
        }
      ]
    };
  }
};