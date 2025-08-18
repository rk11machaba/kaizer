import { Intent, QuickReply } from '../types/chat.types';

const greetingQuickReplies: QuickReply[] = [
  { id: 'help', text: 'How can you help me?', value: 'help' },
  { id: 'about', text: 'Tell me about yourself', value: 'about' },
  { id: 'services', text: 'What services do you offer?', value: 'services' },
];

const helpQuickReplies: QuickReply[] = [
  { id: 'features', text: 'What are your features?', value: 'features' },
  { id: 'contact', text: 'Contact support', value: 'contact' },
  { id: 'faq', text: 'FAQ', value: 'faq' },
];

export const intents: Intent[] = [
  {
    id: 'greeting',
    name: 'Greeting',
    patterns: [
      /^(hi|hello|hey|greetings|good\s?(morning|afternoon|evening)|howdy|hola|bonjour)/i,
      /^(what'?s\s?up|sup|yo)/i,
    ],
    responses: [
      "Hello! I'm Kaizer, your virtual assistant. How can I help you today?",
      "Hi there! Welcome back. What can I assist you with?",
      "Greetings! I'm here to help. What would you like to know?",
    ],
    priority: 10,
    category: 'greeting',
    quickReplies: greetingQuickReplies,
  },
  {
    id: 'farewell',
    name: 'Farewell',
    patterns: [
      /^(bye|goodbye|see\s?you|farewell|take\s?care|have\s?a\s?good\s?day)/i,
      /^(gotta\s?go|got\s?to\s?go|talk\s?to\s?you\s?later|ttyl)/i,
    ],
    responses: [
      "Goodbye! Have a wonderful day!",
      "See you later! Feel free to come back anytime.",
      "Take care! I'm here whenever you need assistance.",
    ],
    priority: 10,
    category: 'farewell',
  },
  {
    id: 'help',
    name: 'Help',
    patterns: [
      /^(help|i\s?need\s?help|can\s?you\s?help|assist|assistance)/i,
      /^(what\s?can\s?you\s?do|how\s?can\s?you\s?help)/i,
      /^(support|i\s?need\s?support)/i,
    ],
    responses: [
      "I'm here to help! I can assist you with:\n• Answering questions about our services\n• Providing information\n• Guiding you through our features\n• Connecting you with support\n\nWhat would you like help with?",
      "I'd be happy to help! I can provide information, answer questions, and guide you through various topics. What specific assistance do you need?",
    ],
    priority: 9,
    category: 'help',
    quickReplies: helpQuickReplies,
  },
  {
    id: 'about',
    name: 'About',
    patterns: [
      /^(who\s?are\s?you|what\s?are\s?you|tell\s?me\s?about\s?yourself)/i,
      /^(about|about\s?you|your\s?name)/i,
      /^(what'?s\s?your\s?name|what\s?do\s?they\s?call\s?you)/i,
    ],
    responses: [
      "I'm Kaizer, your AI-powered virtual assistant! I'm here to help answer questions, provide information, and assist you with various tasks. I'm constantly learning and improving to serve you better.",
      "Hello! I'm Kaizer, a chatbot designed to make your experience smoother and more efficient. Think of me as your digital helper, ready to assist with information and support.",
    ],
    priority: 8,
    category: 'about',
  },
  {
    id: 'how_are_you',
    name: 'How Are You',
    patterns: [
      /^(how\s?are\s?you|how\s?do\s?you\s?do|how'?s\s?it\s?going)/i,
      /^(how\s?have\s?you\s?been|what'?s\s?up\s?with\s?you)/i,
    ],
    responses: [
      "I'm doing great, thank you for asking! Ready to help you with anything you need.",
      "I'm functioning perfectly and ready to assist! How are you doing today?",
      "All systems operational and ready to help! What brings you here today?",
    ],
    priority: 7,
    category: 'smalltalk',
  },
  {
    id: 'thank_you',
    name: 'Thank You',
    patterns: [
      /^(thank\s?you|thanks|thx|appreciate\s?it)/i,
      /^(much\s?appreciated|many\s?thanks)/i,
    ],
    responses: [
      "You're welcome! Happy to help!",
      "My pleasure! Is there anything else I can assist you with?",
      "Glad I could help! Feel free to ask if you need anything else.",
    ],
    priority: 7,
    category: 'smalltalk',
  },
  {
    id: 'weather',
    name: 'Weather',
    patterns: [
      /^(what'?s\s?the\s?weather|how'?s\s?the\s?weather|weather)/i,
      /^(is\s?it\s?raining|is\s?it\s?sunny|temperature)/i,
    ],
    responses: [
      "I don't have access to real-time weather data, but I recommend checking your local weather app or website for the most accurate information.",
      "For current weather conditions, please check a weather service like weather.com or your device's weather app. They'll have the most up-to-date information for your location.",
    ],
    priority: 6,
    category: 'smalltalk',
  },
  {
    id: 'time',
    name: 'Time',
    patterns: [
      /^(what\s?time\s?is\s?it|what'?s\s?the\s?time|current\s?time)/i,
      /^(tell\s?me\s?the\s?time|time\s?please)/i,
    ],
    responses: [
      "You can see the current time in your system clock. Is there anything else I can help you with?",
      "Please check your device's clock for the current time. Can I assist you with something else?",
    ],
    priority: 6,
    category: 'smalltalk',
    action: (context) => {
      const now = new Date();
      return `The current time is ${now.toLocaleTimeString()}. How can I assist you today?`;
    },
  },
  {
    id: 'services',
    name: 'Services',
    patterns: [
      /^(what\s?services|services|what\s?do\s?you\s?offer)/i,
      /^(products|what\s?products|offerings)/i,
      /^(features|what\s?features|capabilities)/i,
    ],
    responses: [
      "We offer a comprehensive range of services including:\n• 24/7 Customer Support\n• Information Assistance\n• Product Guidance\n• Technical Help\n• General Inquiries\n\nWhat specific service are you interested in?",
      "Our services are designed to help you with various needs. We provide support, information, and assistance across multiple areas. What particular service would you like to know more about?",
    ],
    priority: 8,
    category: 'product',
    quickReplies: [
      { id: 'support', text: 'Customer Support', value: 'support' },
      { id: 'technical', text: 'Technical Help', value: 'technical' },
      { id: 'general', text: 'General Info', value: 'general' },
    ],
  },
  {
    id: 'contact',
    name: 'Contact',
    patterns: [
      /^(contact|how\s?to\s?contact|contact\s?info)/i,
      /^(phone|email|reach\s?out|get\s?in\s?touch)/i,
      /^(business\s?hours|when\s?are\s?you\s?available)/i,
    ],
    responses: [
      "You can reach us through:\n📧 Email: support@example.com\n📱 Phone: 1-800-XXX-XXXX\n💬 Live Chat: Available 24/7\n\nBusiness Hours: Monday-Friday, 9 AM - 6 PM EST",
      "We're here to help! Contact us via:\n• Email: support@example.com\n• Phone: 1-800-XXX-XXXX\n• This chat is available 24/7\n\nHow would you prefer to get in touch?",
    ],
    priority: 8,
    category: 'contact',
  },
  {
    id: 'faq',
    name: 'FAQ',
    patterns: [
      /^(faq|frequently\s?asked|common\s?questions)/i,
      /^(popular\s?questions|what\s?do\s?people\s?ask)/i,
    ],
    responses: [
      "Here are our most frequently asked questions:\n1. How do I get started?\n2. What services do you offer?\n3. How can I contact support?\n4. What are your business hours?\n5. Is my data secure?\n\nWhich topic would you like to know more about?",
    ],
    priority: 7,
    category: 'faq',
    quickReplies: [
      { id: 'getting-started', text: 'Getting Started', value: 'how to get started' },
      { id: 'security', text: 'Data Security', value: 'is my data secure' },
      { id: 'pricing', text: 'Pricing', value: 'pricing information' },
    ],
  },
  {
    id: 'error_fallback',
    name: 'Error Fallback',
    patterns: [/.*/],
    responses: [
      "I'm not quite sure how to help with that. Could you please rephrase or ask something else?",
      "I didn't quite understand that. Could you provide more details or try asking in a different way?",
      "I'm still learning and couldn't understand that completely. Would you like to try asking something else or speak with a human assistant?",
    ],
    priority: 1,
    category: 'error',
    quickReplies: [
      { id: 'help', text: 'Get Help', value: 'help' },
      { id: 'contact', text: 'Contact Support', value: 'contact support' },
      { id: 'menu', text: 'Main Menu', value: 'main menu' },
    ],
  },
  {
    id: 'feedback',
    name: 'Feedback',
    patterns: [
      /^(feedback|give\s?feedback|leave\s?feedback)/i,
      /^(review|rate|rating|complaint|compliment)/i,
      /^(suggestion|suggest|improve)/i,
    ],
    responses: [
      "We value your feedback! Please share your thoughts, suggestions, or concerns. Your input helps us improve our services.",
      "Thank you for wanting to provide feedback! We're always looking to improve. What would you like to share with us?",
    ],
    priority: 7,
    category: 'feedback',
    quickReplies: [
      { id: 'positive', text: '😊 Positive Feedback', value: 'positive feedback' },
      { id: 'suggestion', text: '💡 Suggestion', value: 'suggestion' },
      { id: 'issue', text: '⚠️ Report Issue', value: 'report issue' },
    ],
  },
  {
    id: 'navigation',
    name: 'Navigation',
    patterns: [
      /^(navigate|navigation|where\s?is|how\s?to\s?find)/i,
      /^(menu|main\s?menu|options|show\s?options)/i,
      /^(home|go\s?home|start\s?over)/i,
    ],
    responses: [
      "I can help you navigate! Here are the main areas:\n• Home - Start page\n• Services - Our offerings\n• Support - Get help\n• Contact - Reach out to us\n• FAQ - Common questions\n\nWhere would you like to go?",
    ],
    priority: 7,
    category: 'navigation',
    quickReplies: [
      { id: 'home', text: '🏠 Home', value: 'home' },
      { id: 'services', text: '📋 Services', value: 'services' },
      { id: 'support', text: '🤝 Support', value: 'support' },
    ],
  },
];

export function getIntentById(id: string): Intent | undefined {
  return intents.find(intent => intent.id === id);
}

export function getIntentsByCategory(category: string): Intent[] {
  return intents.filter(intent => intent.category === category);
}