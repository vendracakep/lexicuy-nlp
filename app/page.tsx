"use client";

import { useState } from "react";
import { Header } from "../src/components/Header";
import { useTextAnalysis } from "../src/hooks/useTextAnalysis";
import { SentimentDisplay } from "../src/components/SentimentDisplay";
import { KeywordCloud } from "../src/components/KeywordCloud";
import { TextStatistics } from "../src/components/TextStatistics";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, FileText } from "lucide-react";

export default function Home() {
  const [text, setText] = useState("");
  const { stats, keywords, basicSentiment } = useTextAnalysis(text);
  const hasText = text.trim().length > 0;

  return (
    <main className="min-h-screen bg-[#4a1024] text-white pb-20 selection:bg-wine-400 selection:text-white">
      <Header />

      <div className="max-w-6xl mx-auto px-6 mt-12">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cream-100 to-wine-200">
            Analyze Your Text
          </h1>
          <p className="text-wine-200 text-lg">
            Get instant insights on sentiment, readability, and keywords.
          </p>
        </motion.div>

        {/* Input Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative group mb-12"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-wine-500 to-pink-500 rounded-3xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your article, essay, or thoughts here..."
              className="w-full h-72 p-8 rounded-3xl bg-[#2d0a16]/80 border border-white/10 text-white text-lg placeholder:text-white/20 focus:outline-none focus:border-wine-400/50 transition-all backdrop-blur-xl shadow-2xl"
            />
            <div className="absolute bottom-4 right-6 flex items-center gap-4 text-sm text-wine-300">
              <span className="flex items-center gap-1">
                <FileText className="w-4 h-4" /> {stats.words} words
              </span>
              <span className="bg-wine-800/50 px-3 py-1 rounded-full border border-white/5">
                {text.length} characters
              </span>
            </div>
          </div>
        </motion.div>

        {/* Results Dashboard */}
        <AnimatePresence>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Sentiment & Statistics */}
            <div className="lg:col-span-2 space-y-8">
              <SentimentDisplay 
                basicSentiment={basicSentiment} 
                hasText={hasText} 
              />
              
              {hasText && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <TextStatistics stats={stats} />
                </motion.div>
              )}
            </div>

            {/* Right Column: Keywords */}
            <div className="space-y-8">
              <KeywordCloud keywords={keywords} />
              
              {/* Extra UI: Pro Tip Card */}
              {!hasText && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 border-dashed text-center"
                >
                  <Sparkles className="w-8 h-8 text-wine-400 mx-auto mb-3" />
                  <p className="text-sm text-wine-200">
                    Try entering a long paragraph to see how the Keyword Cloud and Readability Score work!
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </AnimatePresence>
      </div>
    </main>
  );
}