/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, Globe, Music } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-500 py-12 px-6 md:px-12 text-xs border-t border-slate-800/50 relative overflow-hidden">
      {/* Decorative ambient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-end gap-8">
        {/* Left Side Branding */}
        <div className="space-y-2 text-center md:text-left">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
            Digital Portfolio 2026 · 港明熱音
          </p>
          <p className="text-slate-300 font-medium">
            台南私立港明高級中學 | 個人學習歷程展示網頁
          </p>
          <p className="text-slate-500">
            © 2026 張庭勛 TING-HSUN CHANG. All rights reserved.
          </p>
        </div>

        {/* Right Side Social Circles */}
        <div className="flex gap-4 shrink-0">
          <div className="w-8 h-8 rounded-full border border-slate-700 flex items-center justify-center hover:bg-slate-800 hover:text-white hover:border-slate-500 cursor-pointer transition-colors" title="Facebook">
            <span className="text-[10px] font-bold">FB</span>
          </div>
          <div className="w-8 h-8 rounded-full border border-slate-700 flex items-center justify-center hover:bg-slate-800 hover:text-white hover:border-slate-500 cursor-pointer transition-colors" title="Instagram">
            <span className="text-[10px] font-bold">IG</span>
          </div>
          <div className="w-8 h-8 rounded-full border border-slate-700 flex items-center justify-center hover:bg-slate-800 hover:text-white hover:border-slate-500 cursor-pointer transition-colors" title="YouTube">
            <span className="text-[10px] font-bold">YT</span>
          </div>
        </div>
      </div>

      {/* Disclaimer about local testing */}
      <div className="mt-10 pt-6 border-t border-slate-900/40 text-[10px] text-slate-600 flex items-center justify-center space-x-1.5 max-w-xl mx-auto leading-relaxed text-center">
        <ShieldAlert className="h-3.5 w-3.5 text-slate-700 shrink-0" />
        <span>此網頁為個人多元展現歷程，相片與影片上傳採用瀏覽器本機儲存與播放技術，絕不洩漏個人隱私。</span>
      </div>
    </footer>
  );
}
