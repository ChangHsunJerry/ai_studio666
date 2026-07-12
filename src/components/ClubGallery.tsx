/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, Upload, Trash2, Calendar, Music, MapPin } from 'lucide-react';
import { PhotoItem } from '../types';

export default function ClubGallery() {
  const [photos, setPhotos] = useState<PhotoItem[]>([
    {
      id: 'preset-1',
      url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=600',
      title: '社團聯合理念成果發表',
      subtitle: '熱音社年度舞台盛典 · 擔任主唱現場引燃全場',
      isUserUploaded: false,
    },
    {
      id: 'preset-2',
      url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600',
      title: '排練室中的聲樂技巧磨合',
      subtitle: '每週固定排練 · 與吉他、貝斯、鼓手高度契合',
      isUserUploaded: false,
    },
    {
      id: 'preset-3',
      url: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&q=80&w=600',
      title: '草地音樂祭小型彈唱會',
      subtitle: '不插電 (Unplugged) 彈唱 · 溫暖傳遞旋律的本質',
      isUserUploaded: false,
    },
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newItems: PhotoItem[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.type.startsWith('image/')) {
          const objectURL = URL.createObjectURL(file);
          newItems.push({
            id: `user-${Date.now()}-${i}`,
            url: objectURL,
            title: file.name.split('.')[0] || '張庭勛 現場演出剪影',
            subtitle: '熱音社主唱 · 自訂上傳精彩瞬間',
            isUserUploaded: true,
          });
        }
      }
      // Put user uploaded photos at the beginning
      setPhotos((prev) => [...newItems, ...prev]);
    }
  };

  const deletePhoto = (id: string, url: string, isUser: boolean) => {
    if (isUser) {
      URL.revokeObjectURL(url);
    }
    setPhotos((prev) => prev.filter((photo) => photo.id !== id));
  };

  // Clean up object URLs on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      photos.forEach((photo) => {
        if (photo.isUserUploaded) {
          URL.revokeObjectURL(photo.url);
        }
      });
    };
  }, []);

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <section id="club" className="bg-slate-950 py-24 px-6 border-y border-slate-900">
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
          <h2 className="text-3xl font-extrabold text-white tracking-wide">熱音社經歷</h2>
        </motion.div>

        <p className="text-slate-400 mb-10 text-sm sm:text-base max-w-3xl font-light leading-relaxed">
          熱音社主唱的訓練讓我學會了如何掌控舞台張力、與聽眾建立強烈的情感共鳴。在每一次排練與校內外演出中，我更學習到一個優秀的樂團主唱必須具備「聆聽他人，包容協作」的謙遜心態。以下是我在社團活動中的重要足跡，您可以透過下方的按鈕，選取手邊的精彩表演照片進行上傳。
        </p>

        {/* Upload Panel */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 p-8 bg-slate-900/60 border border-dashed border-slate-800 rounded-2xl text-center hover:border-indigo-500/40 transition-colors"
        >
          <input
            type="file"
            ref={fileInputRef}
            id="photo-input"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="hidden"
          />
          <button
            onClick={triggerFileInput}
            className="group inline-flex items-center space-x-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-3 rounded-xl text-sm transition-all shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/30 hover:-translate-y-0.5 cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            <span>📥 上傳庭勛的表演照片 (支援多選)</span>
          </button>
          <p className="text-xs text-slate-500 mt-3 font-sans">
            （照片僅儲存於您目前的瀏覽器中，重新整理網頁後需重新選取）
          </p>
        </motion.div>

        {/* Dynamic Photo Wall Bento Grid */}
        <div id="photo-gallery" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {photos.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full bg-slate-900/30 border border-slate-800/80 rounded-xl overflow-hidden h-64 flex flex-col justify-center items-center text-slate-500 p-6 text-center"
              >
                <ImageIcon className="h-10 w-10 text-slate-600 mb-3 animate-pulse" />
                <span className="text-sm font-semibold text-slate-400">尚未上傳相片</span>
                <span className="text-xs text-slate-600 mt-1">上傳後，照片將在此以精美卡片呈現</span>
              </motion.div>
            ) : (
              photos.map((photo) => (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{ duration: 0.4 }}
                  className="bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md group hover:border-indigo-500/40 hover:shadow-indigo-950/60 transition-all duration-300 flex flex-col h-full relative"
                >
                  {/* Photo Container */}
                  <div className="h-56 overflow-hidden bg-slate-950 relative">
                    <img
                      src={photo.url}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      alt={photo.title}
                    />

                    {/* Delete button (only for user uploaded) */}
                    {photo.isUserUploaded && (
                      <button
                        onClick={() => deletePhoto(photo.id, photo.url, photo.isUserUploaded)}
                        className="absolute top-3 right-3 p-2 bg-rose-500/90 hover:bg-rose-600 text-white rounded-lg shadow-md hover:scale-105 transition-all cursor-pointer backdrop-blur-sm"
                        title="刪除此相片"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}

                    {/* Metadata badge */}
                    <div className="absolute bottom-3 left-3 flex items-center space-x-1 px-2 py-1 bg-slate-950/70 backdrop-blur-sm rounded text-[10px] text-indigo-400 font-mono">
                      <Music className="h-3 w-3" />
                      <span>LIVE</span>
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm tracking-wide group-hover:text-indigo-400 transition-colors">
                        {photo.title}
                      </h4>
                      <p className="text-slate-400 text-xs mt-1.5 leading-relaxed font-light">
                        {photo.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800/60 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                      <span className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3 text-slate-600" />
                        <span>港明高中</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3 text-slate-600" />
                        <span>{photo.isUserUploaded ? '自訂新增' : '高中歷程'}</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
