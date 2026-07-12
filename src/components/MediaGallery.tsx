/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Video, Youtube, Upload, Film, Link as LinkIcon, AlertCircle, PlayCircle } from 'lucide-react';

export default function MediaGallery() {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoType, setVideoType] = useState<string>('');
  const [youtubeId, setYoutubeId] = useState<string>('072tU1H_0N4'); // Preloaded nice live performance example
  const [youtubeUrlInput, setYoutubeUrlInput] = useState<string>('https://www.youtube.com/watch?v=072tU1H_0N4');
  const [ytError, setYtError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    processVideoFile(file);
  };

  const processVideoFile = (file: File | undefined) => {
    if (file && file.type.startsWith('video/')) {
      if (videoSrc) {
        URL.revokeObjectURL(videoSrc);
      }
      const objectURL = URL.createObjectURL(file);
      setVideoSrc(objectURL);
      setVideoType(file.type);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    processVideoFile(file);
  };

  const triggerVideoInput = () => {
    fileInputRef.current?.click();
  };

  const parseYoutubeUrl = () => {
    const url = youtubeUrlInput.trim();
    if (!url) {
      setYtError('請輸入 YouTube 影片連結。');
      return;
    }

    let parsedId = '';
    try {
      if (url.includes('youtu.be/')) {
        parsedId = url.split('youtu.be/')[1]?.split('?')[0] || '';
      } else if (url.includes('youtube.com/watch')) {
        const urlParams = new URLSearchParams(url.split('?')[1]);
        parsedId = urlParams.get('v') || '';
      } else if (url.includes('youtube.com/embed/')) {
        parsedId = url.split('youtube.com/embed/')[1]?.split('?')[0] || '';
      }

      if (parsedId) {
        setYoutubeId(parsedId);
        setYtError(null);
      } else {
        setYtError('無法解析該 YouTube 網址，請確認格式。');
      }
    } catch (err) {
      setYtError('網址解析失敗，請確認 YouTube 連結是否完整。');
    }
  };

  const loadSampleUrl = (sampleUrl: string) => {
    setYoutubeUrlInput(sampleUrl);
    // Parse immediately
    let parsedId = '';
    if (sampleUrl.includes('youtu.be/')) {
      parsedId = sampleUrl.split('youtu.be/')[1]?.split('?')[0] || '';
    } else if (sampleUrl.includes('youtube.com/watch')) {
      const urlParams = new URLSearchParams(sampleUrl.split('?')[1]);
      parsedId = urlParams.get('v') || '';
    }
    if (parsedId) {
      setYoutubeId(parsedId);
      setYtError(null);
    }
  };

  // Clean up Object URL on unmount
  useEffect(() => {
    return () => {
      if (videoSrc) {
        URL.revokeObjectURL(videoSrc);
      }
    };
  }, [videoSrc]);

  return (
    <section id="gallery" className="bg-slate-950 py-24 px-6 border-t border-slate-900">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center space-x-3 mb-6"
        >
          <div className="h-8 w-1 bg-indigo-500 rounded-full" />
          <h2 className="text-3xl font-extrabold text-white tracking-wide">影音成果</h2>
        </motion.div>

        <p className="text-slate-400 mb-12 text-sm sm:text-base max-w-3xl font-light leading-relaxed">
          除了靜態照片，聲音與動態影像更是主唱掌控舞台溫度的最佳證明。您可以在下方拖曳或上傳現場演唱影片（.mp4 等格式），或是直接貼上 YouTube 連結在網頁中即時預覽播放。
        </p>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Section 1: Local Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300 shadow-2xl backdrop-blur-md"
          >
            <div>
              <div className="flex items-center space-x-2.5 mb-2">
                <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                  <Video className="h-4 w-4" />
                </div>
                <h4 className="font-bold text-lg text-white">本地影片上傳播放</h4>
              </div>
              <p className="text-xs text-slate-500 mb-4 font-sans leading-relaxed">
                選取您手邊的現場演出、排練短片，支援拖曳上傳直接解碼播放：
              </p>
            </div>

            {/* Drag and Drop Video area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerVideoInput}
              className={`aspect-video rounded-xl flex flex-col items-center justify-center text-sm mb-5 border transition-all duration-300 overflow-hidden cursor-pointer relative ${
                videoSrc
                  ? 'bg-slate-950 border-slate-800'
                  : isDragging
                  ? 'bg-indigo-500/10 border-indigo-500/60 scale-[0.99]'
                  : 'bg-slate-950/60 hover:bg-slate-950 border-slate-800/80 hover:border-slate-700 text-slate-500'
              }`}
            >
              {videoSrc ? (
                <video controls className="w-full h-full object-contain" key={videoSrc}>
                  <source src={videoSrc} type={videoType} />
                  您的瀏覽器不支援播放此影片。
                </video>
              ) : (
                <div className="p-6 text-center flex flex-col items-center space-y-2.5">
                  <div className="p-3 bg-slate-900 rounded-full text-slate-400 group-hover:scale-105 transition-transform">
                    <Film className="h-5 w-5" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-400">
                    {isDragging ? '放開以匯入影片' : '拖曳影片至此或點擊選取'}
                  </span>
                  <span className="text-[10px] text-slate-600 font-mono">支援 MP4, WebM, MOV</span>
                </div>
              )}
            </div>

            <div>
              <input
                type="file"
                ref={fileInputRef}
                id="video-input"
                accept="video/*"
                onChange={handleVideoChange}
                className="hidden"
              />
              <button
                onClick={triggerVideoInput}
                className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm py-2.5 px-4 rounded-xl transition-all duration-200 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 font-medium cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                <span>選擇並播放影片</span>
              </button>
            </div>
          </motion.div>

          {/* Section 2: YouTube Embed Player */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300 shadow-2xl backdrop-blur-md"
          >
            <div>
              <div className="flex items-center space-x-2.5 mb-2">
                <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                  <Youtube className="h-4 w-4" />
                </div>
                <h4 className="font-bold text-lg text-white">YouTube 影片連結</h4>
              </div>
              <p className="text-xs text-slate-500 mb-4 font-sans leading-relaxed">
                貼上您的 YouTube 影音作品連結，系統會自動在下方轉換並內嵌播放：
              </p>
            </div>

            {/* YouTube Player Container */}
            <div className="aspect-video bg-slate-950 rounded-xl flex items-center justify-center text-slate-500 text-xs sm:text-sm mb-5 border border-slate-800/80 overflow-hidden relative">
              {youtubeId ? (
                <iframe
                  id="youtube-player"
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${youtubeId}`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="p-4 text-center flex flex-col items-center space-y-2">
                  <Youtube className="h-8 w-8 text-slate-600 mb-1" />
                  <span className="text-slate-400">等待貼入連結...</span>
                  <span className="text-[10px] text-slate-600">（在下方欄位貼上網址並點擊載入）</span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {/* Quick Preset Samples */}
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500">
                <span className="mr-1">💡 範例作品試聽:</span>
                <button
                  onClick={() => loadSampleUrl('https://www.youtube.com/watch?v=072tU1H_0N4')}
                  className="px-2 py-1 bg-slate-850 hover:bg-slate-800 hover:text-indigo-400 rounded border border-slate-800/60 transition-colors cursor-pointer"
                >
                  告五人-披星戴月
                </button>
                <button
                  onClick={() => loadSampleUrl('https://www.youtube.com/watch?v=y8yv4fS5vUo')}
                  className="px-2 py-1 bg-slate-850 hover:bg-slate-800 hover:text-indigo-400 rounded border border-slate-800/60 transition-colors cursor-pointer"
                >
                  草東-大風吹
                </button>
              </div>

              {/* Input elements */}
              <div className="flex flex-col space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      id="yt-url"
                      value={youtubeUrlInput}
                      onChange={(e) => setYoutubeUrlInput(e.target.value)}
                      placeholder="貼上 YouTube 影片網址 (例如: https://youtu.be/... )"
                      className="w-full bg-slate-950 border border-slate-800 text-xs px-3 py-2.5 pl-8 rounded-xl focus:outline-none focus:border-indigo-500/60 text-slate-300 placeholder:text-slate-600 transition-colors"
                    />
                    <LinkIcon className="h-3 w-3 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                  <button
                    onClick={parseYoutubeUrl}
                    id="yt-btn"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-5 py-2.5 rounded-xl transition-all font-semibold shrink-0 cursor-pointer shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20"
                  >
                    載入
                  </button>
                </div>

                {ytError && (
                  <div className="flex items-center space-x-1.5 text-rose-400 text-[10px] mt-1 pl-1 font-sans">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{ytError}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
