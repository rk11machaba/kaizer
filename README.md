# Kaizer Chat - Professional AI Assistant

A sophisticated chatbot system built with Next.js 14, TypeScript, and Framer Motion, featuring a professional dark-themed design with glass morphism effects.

## Features

- 🤖 **Advanced Intent Processing** - Rule-based NLP engine with pattern matching
- 🎨 **Professional Design** - Dark theme with glass morphism and gradient effects
- ⚡ **Lightning Fast** - Optimized performance with instant responses
- 🎯 **Context Aware** - Maintains conversation context for relevant responses
- 🔧 **Technical Expertise** - Specialized in development topics and portfolio discussions
- 📱 **Fully Responsive** - Works seamlessly on all devices
- ✨ **Smooth Animations** - Powered by Framer Motion for professional transitions

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom utility classes
- **Animations:** Framer Motion
- **UI Components:** Radix UI primitives
- **Icons:** Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── components/
│   ├── kaizer-chat/    # Main chat components
│   └── ui/             # Reusable UI components
├── lib/
│   ├── kaizer-engine/  # Intent processing engine
│   │   ├── intents/    # Intent handlers
│   │   ├── processor.ts
│   │   └── types.ts
│   └── utils/          # Utility functions
└── app/                # Next.js app directory
```

## Key Components

- **KaizerChat:** Main chat widget with floating button
- **ChatInterface:** Full chat window with messages and input
- **IntentProcessor:** Core NLP engine for understanding user input
- **MessageBubble:** Individual message components with actions

## Customization

The chatbot can be customized through various configuration files and intent handlers. Add new intents in `src/lib/kaizer-engine/intents/` to expand capabilities.

## License

MIT