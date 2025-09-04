# 🚀 Next.js AI Integration Demo

A comprehensive demonstration of modern AI integration with Next.js, showcasing multiple AI models, real-time streaming, and cutting-edge user experience.

![AI Demo Platform](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![AI SDK](https://img.shields.io/badge/AI_SDK-Latest-green?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🤖 AI Chat Assistant

- **Multiple AI Models**: GPT-4 Turbo, GPT-3.5 Turbo, Claude 3 Sonnet, Claude 3 Haiku
- **Real-time Streaming**: Live response streaming for better user experience
- **Model Switching**: Switch between different AI models on the fly
- **Message Management**: Copy messages, clear chat history
- **Responsive Design**: Works perfectly on desktop and mobile

### 🎨 Modern UI/UX

- **Framer Motion Animations**: Smooth, professional animations throughout
- **Glassmorphism Design**: Modern backdrop blur effects
- **Gradient Themes**: Beautiful color gradients for visual appeal
- **Dark Theme**: Optimized for extended usage
- **Mobile Responsive**: Fully responsive across all devices

### 🛠️ Technical Excellence

- **Next.js 15**: Latest version with App Router
- **TypeScript**: Full type safety
- **Server Components**: Optimized performance
- **Edge Runtime**: Fast API responses
- **Error Handling**: Comprehensive error management

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API Key (optional)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd nextjs-ai-demo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and add your API keys:

   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
nextjs-ai-demo/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts          # AI Chat API endpoint
│   │   ├── chat/
│   │   │   └── page.tsx              # Chat interface
│   │   ├── globals.css               # Global styles
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Homepage
│   └── components/
│       └── Navigation.tsx            # Navigation component
├── .env.local                        # Environment variables
├── package.json
└── README.md
```

## 🔧 Configuration

### AI Models Configuration

The demo supports multiple AI providers. Configure them in `src/app/api/chat/route.ts`:

```typescript
// Available models
const models = {
  "gpt-4": openai("gpt-4o"),
  "gpt-3.5": openai("gpt-3.5-turbo"),
  "claude-3": anthropic("claude-3-sonnet-20240229"),
  "claude-3-haiku": anthropic("claude-3-haiku-20240307"),
};
```

### Environment Variables

| Variable         | Description                   | Required   |
| ---------------- | ----------------------------- | ---------- |
| `OPENAI_API_KEY` | OpenAI API key for GPT models | Optional\* |

\*At least one API key is required for the chat functionality to work.

## 🎯 Key Features Demonstrated

### 1. **Real-time AI Streaming**

- Implements streaming responses for better UX
- Shows typing indicators and loading states
- Handles errors gracefully

### 2. **Multi-Model Support**

- Easy switching between different AI models
- Model-specific configurations
- Provider abstraction layer

### 3. **Modern React Patterns**

- Server and Client Components
- Custom hooks (useChat from AI SDK)
- TypeScript throughout

### 4. **Professional UI/UX**

- Framer Motion animations
- Responsive design
- Accessibility considerations
- Modern design patterns

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

### Adding New Features

1. **New AI Models**: Add to the models array in `route.ts`
2. **New Pages**: Create in `src/app/` directory
3. **New Components**: Add to `src/components/`
4. **Styling**: Use Tailwind CSS classes

## 📚 Technologies Used

- **[Next.js 15](https://nextjs.org/)** - React framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[AI SDK](https://sdk.vercel.ai/)** - AI integration
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[Framer Motion](https://www.framer.com/motion/)** - Animations
- **[Lucide React](https://lucide.dev/)** - Icons
- **[OpenAI](https://openai.com/)** - GPT models
