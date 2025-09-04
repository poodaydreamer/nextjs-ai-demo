import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Integration Demo - Next.js & AI SDK",
  description: "A comprehensive demo showcasing Next.js integration with multiple AI models including OpenAI GPT-4 and Anthropic Claude. Features real-time streaming, modern UI, and cutting-edge AI capabilities.",
  keywords: ["Next.js", "AI", "OpenAI", "Anthropic", "TypeScript", "React", "AI SDK"],
  authors: [{ name: "AI Integration Demo" }],
  openGraph: {
    title: "AI Integration Demo Platform",
    description: "Experience the power of modern AI integration with Next.js",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
