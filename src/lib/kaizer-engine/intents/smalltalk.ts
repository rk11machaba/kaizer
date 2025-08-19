import { Intent, Response } from '../types';

const responses: Record<string, string> = {
  thanks: "You're welcome! Is there anything else I can help you with?",
  bye: "Goodbye! Feel free to come back anytime if you have questions.",
  help: "I'm here to help! You can ask me about:\n• Technical topics and programming\n• My projects and experience\n• Contact information\n• Or just have a chat!\n\nWhat interests you?",
  joke: "Why do programmers prefer dark mode?\n\nBecause light attracts bugs! 🐛\n\n(I know, I know... but debugging jokes are my specialty!)",
  about: "I'm Kaizer, an AI assistant created to help answer questions about development, projects, and connect with potential collaborators. I'm powered by advanced NLP to provide helpful, context-aware responses.",
  how: "I'm doing great, thanks for asking! Ready to help with any questions you might have.",
};

export const smalltalkIntent: Intent = {
  name: 'smalltalk',
  priority: 5,
  patterns: [
    /^(thanks?|thank\s+you|thx|ty)$/i,
    /^(bye|goodbye|see\s+ya|later|farewell)$/i,
    /^(help|help\s+me|what\s+can\s+you\s+do)$/i,
    /^(tell\s+me\s+a\s+)?joke$/i,
    /^(who|what)\s+are\s+you$/i,
    /^how\s+are\s+you$/i,
  ],
  response: (input: string): Response => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.match(/thank/i)) {
      return { 
        message: responses.thanks,
        quickReplies: ['Ask another question', 'View portfolio', 'Contact info']
      };
    }
    
    if (lowerInput.match(/bye|goodbye/i)) {
      return { message: responses.bye };
    }
    
    if (lowerInput.match(/^help/i)) {
      return { 
        message: responses.help,
        quickReplies: ['Technical help', 'View projects', 'Contact', 'Tell me a joke']
      };
    }
    
    if (lowerInput.match(/joke/i)) {
      return { 
        message: responses.joke,
        quickReplies: ['Another joke', 'Back to business', 'View projects']
      };
    }
    
    if (lowerInput.match(/who|what.*you/i)) {
      return { 
        message: responses.about,
        quickReplies: ['What can you do?', 'Show projects', 'Technical topics']
      };
    }
    
    if (lowerInput.match(/how.*you/i)) {
      return { 
        message: responses.how,
        quickReplies: ['I have a question', 'Show portfolio', 'Technical help']
      };
    }
    
    return {
      message: "I'm here to help! What would you like to know?",
      quickReplies: ['View projects', 'Technical help', 'Contact info']
    };
  }
};