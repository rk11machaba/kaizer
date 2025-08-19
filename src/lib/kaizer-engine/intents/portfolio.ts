import { Intent, Response } from '../types';

const projects = [
  {
    name: 'E-Commerce Platform',
    tech: 'Next.js, TypeScript, Stripe, PostgreSQL',
    description: 'Full-stack marketplace with real-time inventory'
  },
  {
    name: 'SaaS Dashboard',
    tech: 'React, Node.js, MongoDB, WebSockets',
    description: 'Analytics dashboard with real-time data visualization'
  },
  {
    name: 'Mobile Banking App',
    tech: 'React Native, GraphQL, JWT Auth',
    description: 'Secure financial management application'
  }
];

export const portfolioIntent: Intent = {
  name: 'portfolio',
  priority: 7,
  patterns: [
    /(?:show|tell|what)\s+(?:me\s+)?(?:about\s+)?(?:your\s+)?(?:projects?|portfolio|work|experience)/i,
    /(?:what\s+)?(?:have\s+you\s+)?(?:built|created|developed|made)/i,
    /(?:examples?\s+of\s+)?(?:your\s+)?work/i,
  ],
  response: (input: string): Response => {
    const projectList = projects.map((p, i) => 
      `${i + 1}. **${p.name}**\n   Tech: ${p.tech}\n   ${p.description}`
    ).join('\n\n');
    
    return {
      message: `Here are some of my recent projects:\n\n${projectList}\n\nEach project demonstrates my commitment to clean code, performance, and user experience. Would you like to know more about any specific project?`,
      quickReplies: projects.map(p => p.name),
      actions: [
        {
          type: 'link',
          label: 'View Full Portfolio',
          value: 'https://machabakaizer.vercel.app/projects'
        },
        {
          type: 'link',
          label: 'GitHub',
          value: 'https://github.com/yourusername'
        }
      ]
    };
  }
};