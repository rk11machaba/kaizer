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

📧 **Email:** machabarotshidzwakaizer@gmail.com
💼 **Portfolio:** https://machabakaizer.vercel.app/
🐙 **GitHub:** https://github.com/rk11machaba
📅 **Let's Connect:** I'm always open to collaboration!

I typically respond within 24 hours. For urgent matters, email is best. Looking forward to hearing from you!`,
      quickReplies: [
        'Send an email',
        'View portfolio',
        'Check GitHub',
        'Technical discussion'
      ],
      actions: [
        {
          type: 'email',
          label: 'Send Email',
          value: 'machabarotshidzwakaizer@gmail.com'
        },
        {
          type: 'link',
          label: 'View Portfolio',
          value: 'https://machabakaizer.vercel.app/'
        },
        {
          type: 'link',
          label: 'GitHub Profile',
          value: 'https://github.com/rk11machaba'
        }
      ]
    };
  }
};