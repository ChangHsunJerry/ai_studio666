/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Camera, User, School, Music, Heart, Calendar } from 'lucide-react';

export default function About() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (avatarUrl) {
        URL.revokeObjectURL(avatarUrl);
      }
      const objectURL = URL.createObjectURL(file);
      setAvatarUrl(objectURL);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <section id="about" className="py-24 px-6 bg-slate-900/20 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center space-x-3 mb-12"
        >
          <div className="h-8 w-1 bg-indigo-500 rounded-full" />
          <h2 className="text-3xl font-extrabold text-white tracking-wide">個人簡介</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10 items-center">
          {/* Avatar Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-1 flex flex-col items-center"
          >
            {/* Avatar Frame Container */}
            <div
              onClick={triggerFileInput}
              className="w-56 h-56 rounded-full overflow-hidden border-4 border-indigo-500/20 hover:border-indigo-500/50 shadow-2xl relative group bg-slate-800/80 cursor-pointer transition-all duration-300 flex items-center justify-center text-center"
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="張庭勛的大頭貼"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-slate-400 group-hover:text-slate-200 transition-colors">
                  <div className="p-3 bg-indigo-500/10 rounded-full mb-3 group-hover:bg-indigo-500/20 transition-colors">
                    <User className="h-8 w-8 text-indigo-400" />
                  </div>
                  <span className="text-sm font-semibold mb-1">📷</span>
                  <span className="text-xs text-slate-500 leading-normal">
                    點擊上傳<br />張庭勛的個人照片
                  </span>
                </div>
              )}

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="flex flex-col items-center space-y-1.5 text-white">
                  <Camera className="h-5 w-5 text-indigo-400" />
                  <span className="text-xs font-medium">更換相片</span>
                </div>
              </div>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              id="avatar-input"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />

            <button
              onClick={triggerFileInput}
              className="mt-5 px-5 py-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium rounded-xl transition-all border border-slate-700/60 hover:border-slate-600 shadow-md cursor-pointer flex items-center space-x-1.5"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>上傳個人照</span>
            </button>
          </motion.div>

          {/* Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 space-y-6"
          >
            {/* Metadata Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl backdrop-blur-md flex items-center space-x-3.5 shadow-xl shadow-slate-950/20 hover:border-indigo-500/30 transition-colors">
                <div className="p-2.5 bg-indigo-500/10 rounded-xl shrink-0">
                  <User className="h-4.5 w-4.5 text-indigo-400" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] tracking-widest uppercase mb-0.5">姓名</span>
                  <span className="font-bold text-white text-base">張庭勛</span>
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl backdrop-blur-md flex items-center space-x-3.5 shadow-xl shadow-slate-950/20 hover:border-indigo-500/30 transition-colors">
                <div className="p-2.5 bg-indigo-500/10 rounded-xl shrink-0">
                  <School className="h-4.5 w-4.5 text-indigo-400" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] tracking-widest uppercase mb-0.5">學校與年級</span>
                  <span className="font-semibold text-slate-200 text-sm">港明高中 / 高中二年級</span>
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl backdrop-blur-md flex items-center space-x-3.5 shadow-xl shadow-slate-950/20 hover:border-indigo-500/30 transition-colors">
                <div className="p-2.5 bg-indigo-500/10 rounded-xl shrink-0">
                  <Music className="h-4.5 w-4.5 text-indigo-400" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] tracking-widest uppercase mb-0.5">社團與定位</span>
                  <span className="font-semibold text-slate-200 text-sm">熱音社 / 樂團主唱</span>
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl backdrop-blur-md flex items-center space-x-3.5 shadow-xl shadow-slate-950/20 hover:border-indigo-500/30 transition-colors">
                <div className="p-2.5 bg-indigo-500/10 rounded-xl shrink-0">
                  <Heart className="h-4.5 w-4.5 text-indigo-400" />
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] tracking-widest uppercase mb-0.5">核心專長</span>
                  <span className="font-semibold text-slate-200 text-sm">聲樂掌控、舞台展演、多元溝通</span>
                </div>
              </div>
            </div>

            {/* Narrative Paragraphs */}
            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base font-light">
              <p>
                你好，我是<strong className="text-white font-semibold">張庭勛</strong>，目前就讀於台南私立港明高中。音樂對我而言不僅是興趣，更是一種表達自我與團隊協作的獨特媒介。作為熱音社的主唱，我不僅在鍛鍊聲音的表現力，更在每一次與樂手們（吉他、貝斯、鼓、鍵盤）的排練與磨合中，深刻體會到「聆聽」與「溝通」的重要性。
              </p>
              <p>
                對我來說，樂團並非主唱一人的獨秀，而是五個靈魂的完美契合。每一次舞台演出的成功，都源於排練室中無數次的微調、包容與協作。這份歷練也培養了我在群體中引領氣氛與耐心溝通的能力。
              </p>
              <p>
                這份網頁是我在高中階段的自主學習與多元表現成果展示，記錄了我從初次登台到在校園競賽中獲獎的點滴歷程，期待能向您展現我在課業之外的熱情與實踐力。
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
