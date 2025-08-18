# Kaizer - Rule-Based Chatbot System

A modern, production-ready chatbot system built with Next.js 14+, featuring a rule-based conversation engine with pattern matching and intent recognition.

## Features

### Core Capabilities
- **Rule-based conversation engine** with intent recognition
- **Pattern matching** for user inputs
- **Predefined responses** based on intents
- **Conversation history persistence** using localStorage
- **Typing indicators** and smooth animations
- **Responsive design** (mobile-first approach)
- **Dark/light theme support** with system preference detection
- **Minimizable chat interface**
- **Quick reply suggestions** for faster interactions
- **File upload capability** (prepared for future AI features)
- **Export conversation history** as JSON
- **Multi-language support structure** (i18n ready)

### Intent Categories
- Greetings & Farewells
- Help & Support queries
- About/Identity questions
- Small talk (weather, time, date)
- Product/Service inquiries
- FAQ responses
- Error handling & fallback responses
- Contact & business hours
- Navigation assistance
- Feedback collection

## Tech Stack

- **Next.js 14+** with App Router
- **React** with hooks
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Zustand** for state management
- **Framer Motion** for animations
- **Lucide React** for icons
- **React Markdown** for message formatting
- **Sonner** for toast notifications

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/kaizer.git
cd kaizer
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.local.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Configuration

The chatbot can be configured through `app/lib/config/chatbot.config.ts`:

- Bot name, avatar, and description
- Welcome message customization
- Business hours (South African timezone)
- Response delay settings
- Theme configuration
- Feature flags

## Project Structure

```
app/
├── components/
│   └── Chatbot/
│       ├── ChatWindow.tsx      # Main chat component
│       ├── MessageList.tsx     # Message display
│       ├── MessageInput.tsx    # Input handling
│       ├── Header.tsx          # Chat header
│       ├── QuickReplies.tsx   # Quick reply buttons
│       └── TypingIndicator.tsx # Typing animation
├── lib/
│   ├── chatbot-engine/
│   │   ├── intents.ts         # Intent definitions
│   │   └── processor.ts       # Message processing
│   ├── config/
│   │   └── chatbot.config.ts  # Configuration
│   ├── store/
│   │   └── chat-store.ts      # State management
│   ├── types/
│   │   └── chat.types.ts      # TypeScript types
│   └── utils/
│       └── helpers.ts         # Utility functions
└── page.tsx                   # Main page
```

## Usage

### Basic Interaction
1. Click the chat button in the bottom-right corner
2. Type your message or use quick replies
3. The bot will respond based on pattern matching
4. Export conversations using the menu in the header

### Adding New Intents

To add new intents, edit `app/lib/chatbot-engine/intents.ts`:

```typescript
{
  id: 'custom_intent',
  name: 'Custom Intent',
  patterns: [
    /your pattern here/i,
  ],
  responses: [
    "Your response here",
  ],
  priority: 5,
  category: 'custom',
  quickReplies: [
    { id: '1', text: 'Option 1', value: 'option1' },
  ],
}
```

## Features in Detail

### Theme Support
- Light/Dark/System modes
- Persistent theme selection
- Smooth transitions

### Message Features
- Markdown support
- Code syntax highlighting
- Timestamp display
- Copy message functionality
- File attachments

### Session Management
- Automatic session creation
- Session persistence in localStorage
- Export/Import sessions
- Clear chat history

### Performance Optimizations
- Lazy loading components
- Debounced typing indicators
- Optimistic UI updates
- Smooth animations

## Future Enhancements

The system is designed to be easily extended with:
- AI integration (OpenAI, Anthropic, etc.)
- Webhook support for external services
- Admin panel for managing responses
- Voice input/output
- Analytics integration
- Multi-language support

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

## Deployment

The application is optimized for deployment on:
- Vercel
- Netlify
- Docker containers
- Any Node.js hosting platform

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

MIT

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## Support

For issues and questions, please use the GitHub issues page.