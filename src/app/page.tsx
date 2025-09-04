"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Sparkles,
  Code,
  Image,
  FileText,
  Brain,
  Zap,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: MessageCircle,
    title: "AI Chat Assistant",
    description:
      "Interactive chat with multiple AI models including GPT-4 and Claude",
    href: "/chat",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Code,
    title: "Code Generator",
    description:
      "Generate, explain, and optimize code in multiple programming languages",
    href: "/coming-soon",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: FileText,
    title: "Content Creator",
    description:
      "Generate blogs, articles, and creative writing with AI assistance",
    href: "/coming-soon",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Image,
    title: "Image Analysis",
    description:
      "Upload and analyze images with AI-powered vision capabilities",
    href: "/coming-soon",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Brain,
    title: "AI Playground",
    description:
      "Experiment with different AI models and compare their responses",
    href: "/playground",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Zap,
    title: "Quick Actions",
    description:
      "Fast AI-powered tools for summarization, translation, and more",
    href: "/coming-soon",
    color: "from-yellow-500 to-orange-500",
  },
];

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-800/20 to-cyan-800/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mb-8"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                AI Integration
              </span>
              <br />
              <span className="text-white">Demo Platform</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Experience the power of modern AI integration with Next.js.
              Featuring multiple AI models, real-time streaming, and
              cutting-edge user experience.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/chat">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                >
                  Start Chatting
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link href="/playground">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  Explore Features
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Powerful AI Features
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore our comprehensive suite of AI-powered tools and capabilities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.1 }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <Link href={feature.href}>
                <div className="relative group">
                  <div
                    className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl blur-xl"
                    style={{
                      background: `linear-gradient(to right, ${
                        feature.color.split(" ")[1]
                      }, ${feature.color.split(" ")[3]})`,
                    }}
                  />

                  <motion.div
                    whileHover={{ y: -5 }}
                    className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
                  >
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg mb-4`}
                    >
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-2">
                      {feature.title}
                    </h3>

                    <p className="text-gray-300 mb-4">{feature.description}</p>

                    <motion.div
                      initial={{ x: 0 }}
                      animate={{ x: hoveredCard === index ? 5 : 0 }}
                      className="flex items-center text-purple-400 font-medium"
                    >
                      Explore
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </motion.div>
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-8">
            Built with Modern Technologies
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              "Next.js 15",
              "TypeScript",
              "Tailwind CSS",
              "Framer Motion",
              "AI SDK",
              "OpenAI",
              "Anthropic",
            ].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 + index * 0.1 }}
                className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white border border-white/20"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
