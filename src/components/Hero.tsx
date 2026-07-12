/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, Quote } from 'lucide-react';

export default function Hero() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  const musicQuotes = [
    "在音樂的國度裡，每一聲吶喊，都是與青春的熱烈共鳴。",
    "排練室裡的吉他聲與鼓點，是我們攜手度過高中的最美和弦。",
    "當舞台燈光亮起，主唱的責任就是將所有人的心跳頻率連繫在一起。",
    "音樂，是把我的心跳調頻到與你同等的頻率。"
  ];

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % musicQuotes.length);
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/80 border-b border-indigo-950/40">
      {/* Abstract Background Design - Grid Overlay and Ambient Spotlights */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#4f46e5_1.2px,transparent_1.2px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse duration-5000" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none animate-pulse duration-7000" />

      {/* Main Hero Container */}
      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-indigo-400 text-xs sm:text-sm font-bold tracking-[0.15em] uppercase mb-6 cursor-default shadow-md shadow-indigo-950/50"
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          <span>Student & Lead Vocalist · 港明高中熱音社主唱</span>
        </motion.div>

        {/* Animated Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="text-5xl sm:text-6xl md:text-7xl font-light tracking-tight text-white leading-tight"
        >
          張庭勛 <span className="font-black text-indigo-500 tracking-wide uppercase">TING-HSUN</span>
          <br />
          <span className="text-2xl sm:text-3xl md:text-4xl font-normal text-slate-300 tracking-normal block mt-4">
            用歌聲詮釋青春的溫度
          </span>
        </motion.h1>

        {/* Animated Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl font-light leading-relaxed px-2"
        >
          在舞台上，我透過旋律與觀眾對話；在舞台下，我用文字與程式記錄我的成長軌跡。這是我高中階段的自主學習與多元表現成果展示。
        </motion.p>

        {/* Animated Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto"
        >
          <button
            onClick={scrollToAbout}
            className="group w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-full font-medium shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <span>了解庭勛的歷程</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </motion.div>

        {/* Interactive Lyrical Quote box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 max-w-lg mx-auto bg-slate-900/40 backdrop-blur-sm border border-slate-800/80 rounded-2xl p-5 shadow-inner cursor-pointer hover:bg-slate-900/60 transition-colors group"
          onClick={handleNextQuote}
        >
          <div className="flex items-start space-x-3 text-left">
            <Quote className="h-4 w-4 text-indigo-400/70 shrink-0 mt-1 group-hover:text-indigo-400 transition-colors" />
            <div className="flex-1 min-h-[3rem] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={quoteIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="text-slate-400 text-xs sm:text-sm font-sans italic leading-relaxed"
                >
                  {musicQuotes[quoteIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
          <div className="mt-2.5 flex justify-end items-center space-x-1 text-[10px] text-slate-500 select-none">
            <span>💡 點擊切換靈感小語</span>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
