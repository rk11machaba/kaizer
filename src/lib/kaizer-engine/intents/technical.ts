import { Intent, Response } from '../types';

const technicalTopics = {
  react: {
    keywords: ['react', 'hooks', 'component', 'jsx', 'state', 'props'],
    response: `I have extensive experience with React and modern React patterns. I work with:
    • React 18+ with Hooks and Suspense
    • State management (Redux, Zustand, Context)
    • Server Components and Next.js
    • Performance optimization techniques
    
What specific React topic would you like to discuss?`
  },
  nextjs: {
    keywords: ['next.js', 'nextjs', 'app router', 'pages router', 'ssr', 'ssg'],
    response: `Next.js is my go-to framework for production React apps. I'm proficient in:
    • App Router (Next.js 14+)
    • Server Components & Actions
    • Static & Dynamic rendering
    • API Routes and middleware
    • Performance optimization
    
What would you like to know about Next.js?`
  },
  typescript: {
    keywords: ['typescript', 'types', 'interface', 'generics', 'type-safe'],
    response: `TypeScript is essential for scalable applications. I use:
    • Advanced type systems and generics
    • Type-safe API contracts
    • Discriminated unions and utility types
    • Strict mode configurations
    
How can I help with TypeScript?`
  },
  backend: {
    keywords: ['backend', 'api', 'database', 'node', 'express', 'prisma'],
    response: `I build robust backend systems with:
    • Node.js & Express/Fastify
    • PostgreSQL, MongoDB, Redis
    • Prisma ORM & Raw SQL
    • RESTful & GraphQL APIs
    • Authentication & Authorization
    
What backend challenge are you facing?`
  }
};

export const technicalIntent: Intent = {
  name: 'technical',
  priority: 8,
  patterns: [
    /(?:tell\s+me\s+about|explain|what\s+is|how\s+(?:do|does|to))\s+.*(react|next|typescript|javascript|node|api|database)/i,
    /(?:help|assist|guide)\s+(?:me\s+)?(?:with\s+)?(.+)/i,
    /(?:i\s+need|looking\s+for|want)\s+(?:help\s+with\s+)?(.+)/i,
  ],
  response: (input: string): Response => {
    const lowerInput = input.toLowerCase();
    
    for (const [topic, data] of Object.entries(technicalTopics)) {
      if (data.keywords.some(keyword => lowerInput.includes(keyword))) {
        return {
          message: data.response,
          quickReplies: [
            'Show code example',
            'Best practices',
            'Common pitfalls',
            'Other topics'
          ],
          actions: [
            {
              type: 'code',
              label: 'View Example',
              value: topic
            }
          ]
        };
      }
    }
    
    return {
      message: `I'm a Full Stack Developer with expertise in:
      
**Frontend:** React, Next.js, TypeScript, Tailwind CSS
**Backend:** Node.js, Express, PostgreSQL, MongoDB
**Tools:** Git, Docker, AWS, Vercel
**Practices:** TDD, CI/CD, Agile

What technical topic would you like to explore?`,
      quickReplies: [
        'React & Next.js',
        'Backend Development',
        'TypeScript',
        'Best Practices'
      ]
    };
  }
};