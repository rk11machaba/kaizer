import { Intent, Response, ConversationContext } from './types';
import { greetingsIntent } from './intents/greetings';
import { technicalIntent } from './intents/technical';
import { portfolioIntent } from './intents/portfolio';
import { contactIntent } from './intents/contact';
import { smalltalkIntent } from './intents/smalltalk';

export class IntentProcessor {
  private intents: Intent[] = [];
  private defaultResponse: Response = {
    message: "I'm not quite sure how to respond to that. Could you rephrase or ask me about:\n• Technical topics (React, Node.js, etc.)\n• My projects and portfolio\n• How to get in touch\n• General questions",
    quickReplies: ['View projects', 'Technical help', 'Contact info', 'Help']
  };

  constructor() {
    this.registerIntents();
  }

  private registerIntents() {
    this.intents = [
      greetingsIntent,
      contactIntent,
      technicalIntent,
      portfolioIntent,
      smalltalkIntent,
    ].sort((a, b) => b.priority - a.priority);
  }

  public process(input: string, context?: ConversationContext): Response {
    const normalizedInput = input.trim();
    
    if (!normalizedInput) {
      return {
        message: "I didn't catch that. How can I help you?",
        quickReplies: ['View projects', 'Technical help', 'Contact info']
      };
    }

    for (const intent of this.intents) {
      for (const pattern of intent.patterns) {
        if (pattern.test(normalizedInput)) {
          return intent.response(normalizedInput, context);
        }
      }
    }

    return this.handleFallback(normalizedInput);
  }

  private handleFallback(input: string): Response {
    const keywords = {
      code: ['code', 'programming', 'development', 'coding', 'software'],
      work: ['work', 'job', 'career', 'employment', 'opportunity'],
      learn: ['learn', 'tutorial', 'guide', 'teach', 'course'],
    };

    for (const [category, words] of Object.entries(keywords)) {
      if (words.some(word => input.toLowerCase().includes(word))) {
        switch (category) {
          case 'code':
            return {
              message: "I see you're interested in coding! I can help with various programming topics. What specific technology or concept would you like to discuss?",
              quickReplies: ['React', 'Node.js', 'TypeScript', 'Best practices']
            };
          case 'work':
            return {
              message: "Looking for collaboration opportunities? I'm open to freelance projects and full-time positions. Let's discuss your needs!",
              quickReplies: ['Send email', 'View portfolio', 'Download resume', 'Schedule call']
            };
          case 'learn':
            return {
              message: "I love sharing knowledge! What would you like to learn about? I can explain concepts, share best practices, or point you to resources.",
              quickReplies: ['Web development', 'React tutorials', 'Backend basics', 'Career advice']
            };
        }
      }
    }

    return this.defaultResponse;
  }
}