import { Message, SessionContext, Intent } from '../types/chat.types';
import { intents } from './intents';

export class ChatbotProcessor {
  private intents: Intent[];

  constructor() {
    this.intents = intents.sort((a, b) => b.priority - a.priority);
  }

  async processMessage(
    userMessage: string,
    context: SessionContext
  ): Promise<Message> {
    const intent = this.findIntent(userMessage);
    const response = this.generateResponse(intent, context);
    
    return {
      id: this.generateId(),
      role: 'assistant',
      content: response.content,
      timestamp: new Date(),
      quickReplies: response.quickReplies,
      metadata: {
        intentId: intent?.id,
        intentName: intent?.name,
        confidence: response.confidence,
      },
    };
  }

  private findIntent(message: string): Intent | null {
    const normalizedMessage = message.trim().toLowerCase();
    
    for (const intent of this.intents) {
      for (const pattern of intent.patterns) {
        if (pattern.test(normalizedMessage)) {
          return intent;
        }
      }
    }
    
    return this.intents.find(i => i.id === 'error_fallback') || null;
  }

  private generateResponse(
    intent: Intent | null,
    context: SessionContext
  ): {
    content: string;
    quickReplies?: any[];
    confidence: number;
  } {
    if (!intent) {
      return {
        content: "I'm sorry, I didn't understand that. Could you please rephrase?",
        confidence: 0,
      };
    }

    let content: string;
    
    if (intent.action) {
      content = intent.action(context);
    } else {
      const randomIndex = Math.floor(Math.random() * intent.responses.length);
      content = intent.responses[randomIndex];
    }

    return {
      content,
      quickReplies: intent.quickReplies,
      confidence: intent.priority / 10,
    };
  }

  private generateId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  public getSuggestions(partialMessage: string): string[] {
    const suggestions: string[] = [];
    const normalized = partialMessage.trim().toLowerCase();
    
    if (normalized.length < 2) return suggestions;
    
    const commonPhrases = [
      'Hello',
      'How can you help me?',
      'What services do you offer?',
      'Contact support',
      'I need help with',
      'Tell me about',
      'How do I',
      'Where can I find',
      'What is',
      'Can you explain',
    ];
    
    return commonPhrases
      .filter(phrase => phrase.toLowerCase().startsWith(normalized))
      .slice(0, 5);
  }

  public getIntentCategories(): string[] {
    const categories = new Set(this.intents.map(intent => intent.category));
    return Array.from(categories);
  }

  public trainIntent(newIntent: Intent): void {
    const existingIndex = this.intents.findIndex(i => i.id === newIntent.id);
    
    if (existingIndex !== -1) {
      this.intents[existingIndex] = newIntent;
    } else {
      this.intents.push(newIntent);
    }
    
    this.intents.sort((a, b) => b.priority - a.priority);
  }
}