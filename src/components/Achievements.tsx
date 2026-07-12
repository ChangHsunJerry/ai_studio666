/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Calendar, Award, ChevronDown, ChevronUp, Music, Star } from 'lucide-react';

export default function Achievements() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="achievements" className="max-w-5xl mx-auto py-24 px-6 relative">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center space-x-3 mb-12"
      >
        <div className="h-8 w-1 bg-indigo-500 rounded-full" />
        <h2 className="text-3xl font-extrabold text-white tracking-wide">競賽成果</h2>
      </motion.div>

      {/* Achievement Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-2xl hover:border-white/20 transition-all duration-300 cursor-pointer group relative overflow-hidden backdrop-blur-xl"
      >
        {/* Subtle hover background light */}
        <div className="absolute -inset-x-0 -inset-y-0 bg-indigo-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        {/* Left Side: Trophy Icon & Award Titles */}
        <div className="flex items-start space-x-5 z-10">
          <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-400 shrink-0 group-hover:scale-105 group-hover:rotate-6 transition-all duration-300 shadow-md shadow-amber-950/20">
            <Trophy className="h-7 w-7" />
          </div>
          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="inline-flex items-center space-x-1 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold rounded-full uppercase tracking-wider">
                <Award className="h-3 w-3" />
                <span>Excellent Mention | 佳作</span>
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-400 border border-slate-700 px-2.5 py-0.5 rounded-full font-mono">
                高中校級賽事
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">
              高一下學期 校園音樂才藝競賽
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-3xl font-light">
              在高手雲集的校園才藝競賽中，我代表熱音社以主唱身份參賽，憑藉穩定的音準表現與具感染力的舞台詮釋，最終在眾多參賽隊伍中脫穎而出，取得「佳作」的優異成績。這項肯定加深了我對聲樂技巧探索的熱情。
            </p>
          </div>
        </div>

        {/* Right Side: Date badge & Chevron */}
        <div className="flex md:flex-col justify-between md:justify-center items-center md:items-end shrink-0 border-t border-slate-800/80 md:border-t-0 pt-4 md:pt-0 gap-3 z-10">
          <div className="text-left md:text-right">
            <span className="text-[10px] text-slate-500 block uppercase font-mono tracking-wider">競賽時間</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-300 flex items-center space-x-1.5 md:justify-end mt-0.5">
              <Calendar className="h-3.5 w-3.5 text-indigo-400/80" />
              <span>高一下學期</span>
            </span>
          </div>

          <div className="text-indigo-400/80 group-hover:text-indigo-400 transition-colors bg-indigo-500/5 group-hover:bg-indigo-500/10 p-1.5 rounded-full border border-slate-800 group-hover:border-indigo-500/20">
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </div>
        </div>

        {/* Dropdown details content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="col-span-full w-full z-10 border-t border-slate-800/80 mt-6 pt-6 grid grid-cols-1 md:grid-cols-2 gap-5"
              onClick={(e) => e.stopPropagation()} // Prevent card toggle on details click
            >
              {/* Cover Song Details */}
              <div className="bg-slate-900/60 p-4.5 rounded-xl border border-slate-800/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold mb-2">
                    <Music className="h-3.5 w-3.5" />
                    <span>參賽曲目資訊</span>
                  </div>
                  <h4 className="font-bold text-white text-sm">《披星戴月的想你》- 告五人（Cover）</h4>
                  <p className="text-xs text-slate-400 mt-2 font-light leading-relaxed">
                    在這次競賽中，我們樂團重新編曲了這首經典的華語獨立搖滾名作。我負責主唱部分的詮釋，從前段的溫柔敘事、中段的真假音轉換、到副歌的高音爆發，對我而言是一次全方位的歌唱實力檢驗。
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800/40 flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>主音：張庭勛</span>
                  <span>編制：熱音社樂團 (五人制)</span>
                </div>
              </div>

              {/* Judges Comments */}
              <div className="bg-slate-900/60 p-4.5 rounded-xl border border-slate-800/50">
                <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold mb-2">
                  <Star className="h-3.5 w-3.5" />
                  <span>評審團評語</span>
                </div>
                <div className="space-y-2.5">
                  <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800/40">
                    <p className="text-slate-300 text-xs font-serif italic leading-relaxed">
                      「主唱音色清亮，副歌的高音具有極強的穿透力與舞台渲染力。真假音切換圓滑，與鼓手及貝斯的律動咬合得十分精準。」
                    </p>
                    <span className="text-[9px] text-slate-500 font-sans block text-right mt-1.5">—— 賽事聲樂組評審</span>
                  </div>
                  <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800/40">
                    <p className="text-slate-300 text-xs font-serif italic leading-relaxed">
                      「舞台颱風穩健，能將情感完全注入歌詞中，副歌現場氣氛帶動得極佳，與台下觀眾的眼神交流非常生動。」
                    </p>
                    <span className="text-[9px] text-slate-500 font-sans block text-right mt-1.5">—— 舞台展演組評審</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
