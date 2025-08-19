import { Intent, Response } from '../types';

export const contactIntent: Intent = {
  name: 'contact',
  priority: 9,
  patterns: [
    /(?:how\s+)?(?:can\s+i\s+)?(?:contact|reach|email|call|get\s+in\s+touch)/i,
    /(?:what's\s+your\s+)?(?:email|phone|contact)/i,
    /(?:i\s+want\s+to\s+)?(?:hire|work\s+with|collaborate)/i,
    /(?:let's\s+)?(?:connect|talk|discuss|meet)/i,
  ],
  response: (input: string): Response => {
    return {
      message: `I'd love to connect with you! Here are the best ways to reach me:

📧 **Email:** contact@machabakaizer.com
💼 **LinkedIn:** linkedin.com/in/machabakaizer
🐦 **Twitter:** @machabakaizer
📅 **Schedule a Call:** Use the calendar link below

I typically respond within 24 hours. For urgent matters, email is best. Looking forward to hearing from you!`,
      quickReplies: [
        'Send an email',
        'Schedule a meeting',
        'View resume',
        'Connect on LinkedIn'
      ],
      actions: [
        {
          type: 'email',
          label: 'Send Email',
          value: 'contact@machabakaizer.com'
        },
        {
          type: 'link',
          label: 'Schedule Meeting',
          value: 'https://calendly.com/machabakaizer'
        },
        {
          type: 'download',
          label: 'Download Resume',
          value: '/resume.pdf'
        }
      ]
    };
  }
};