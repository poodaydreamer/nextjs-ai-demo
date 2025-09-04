"use client";

import { useState, useRef, useEffect } from "react";
import { useChat, type UIMessage } from "@ai-sdk/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Bot,
  User,
  Loader2,
  Trash2,
  Copy,
  Check,
  Settings,
  Sparkles,
} from "lucide-react";

const models = [
  {
    id: "gpt-4",
    name: "GPT-4o",
    provider: "OpenAI",
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "gpt-3.5",
    name: "GPT-3.5 Turbo",
    provider: "OpenAI",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "claude-3",
    name: "Claude 3 Sonnet",
    provider: "Anthropic",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "claude-3-haiku",
    name: "Claude 3 Haiku",
    provider: "Anthropic",
    color: "from-orange-500 to-red-500",
  },
];

export default function ChatPage() {
  const [selectedModel, setSelectedModel] = useState("gpt-4");
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat();

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const copyToClipboard = async (text: string, messageId: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedMessageId(messageId);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput("");
  };

  const getMessageText = (message: UIMessage): string => {
    if (message.parts) {
      return message.parts
        .filter((part) => part.type === "text")
        .map((part) => (part as any).text)
        .join("");
    }
    return (message as any).content || "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            AI Chat Assistant
          </h1>
          <p className="text-gray-300">
            Chat with multiple AI models in real-time
          </p>
        </motion.div>

        {/* Model Selection & Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-6"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {models.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setSelectedModel(model.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedModel === model.id
                      ? `bg-gradient-to-r ${model.color} text-white shadow-lg`
                      : "bg-white/10 text-gray-300 hover:bg-white/20"
                  }`}
                >
                  {model.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Model Info */}
          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-white/10"
              >
                <div className="text-sm text-gray-300">
                  <p>
                    <span className="font-medium">Current Model:</span>{" "}
                    {models.find((m) => m.id === selectedModel)?.name}
                  </p>
                  <p>
                    <span className="font-medium">Provider:</span>{" "}
                    {models.find((m) => m.id === selectedModel)?.provider}
                  </p>
                  <p>
                    <span className="font-medium">Features:</span> Real-time
                    streaming, Context awareness
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Chat Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 mb-6 min-h-[500px] max-h-[600px] overflow-y-auto"
        >
          <AnimatePresence>
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                <Bot className="w-16 h-16 text-gray-500 mb-4" />
                <h3 className="text-xl font-semibold text-gray-400 mb-2">
                  Start a conversation
                </h3>
                <p className="text-gray-500">
                  Ask me anything! I&apos;m here to help with coding, writing,
                  analysis, and more.
                </p>
              </motion.div>
            ) : (
              <div className="space-y-6">
                {messages.map((message: UIMessage, index: number) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex gap-4 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                    )}

                    <div
                      className={`max-w-[80%] ${
                        message.role === "user" ? "order-1" : ""
                      }`}
                    >
                      <div
                        className={`p-4 rounded-2xl ${
                          message.role === "user"
                            ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
                            : "bg-white/10 text-gray-100"
                        }`}
                      >
                        <div className="whitespace-pre-wrap">
                          {getMessageText(message)}
                        </div>
                      </div>

                      {message.role === "assistant" && (
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() =>
                              copyToClipboard(
                                getMessageText(message),
                                message.id
                              )
                            }
                            className="p-1 text-gray-500 hover:text-gray-300 transition-colors"
                          >
                            {copiedMessageId === message.id ? (
                              <Check className="w-4 h-4 text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                          <span className="text-xs text-gray-500">
                            {models.find((m) => m.id === selectedModel)?.name}
                          </span>
                        </div>
                      )}
                    </div>

                    {message.role === "user" && (
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </motion.div>
                ))}
                {/* Invisible element to scroll to */}
                <div ref={messagesEndRef} />
              </div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Input Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onSubmit={onSubmit}
          className="relative"
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={status !== "ready"}
              />
              <button
                type="submit"
                disabled={status !== "ready" || !input.trim()}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {status === "streaming" || status === "submitted" ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
