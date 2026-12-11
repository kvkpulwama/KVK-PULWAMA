import React, { useState } from 'react';
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, Calendar, Tag } from 'lucide-react';
import { PHOTO_GALLERY } from '../data/kvkData';
import { GalleryImage } from '../types/kvk';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxImg, setLightboxImg] = useState<GalleryImage | null>(null);

  const categories = ['All', 'Saffron', 'Apple Orchards', 'Trainings', 'Kisan Mela', 'Labs & Farm'];

  const filtered = PHOTO_GALLERY.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-800 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
              Photo &amp; Media Documentation
            </span>
            <span className="text-xs text-emerald-200">
              Field &amp; Lab Archives
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-amber-400" />
            <span>KVK Pulwama Photo Gallery</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Pictorial glimpses of Kisan Melas, saffron harvesting, orchard demonstrations, and vocational trainings.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-1 bg-emerald-950/70 p-1 rounded-lg border border-emerald-700">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                selectedCategory === c
                  ? 'bg-amber-400 text-stone-900 font-bold'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setLightboxImg(item)}
            className="group relative rounded-xl overflow-hidden border border-stone-200 cursor-pointer shadow-2xs hover:shadow-md transition aspect-4/3 bg-stone-100"
          >
            <img
              src={item.url}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent opacity-80 group-hover:opacity-95 transition" />

            <div className="absolute bottom-0 inset-x-0 p-3.5 text-white space-y-1">
              <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase bg-amber-400 text-stone-900 rounded inline-block">
                {item.category}
              </span>
              <h4 className="text-xs sm:text-sm font-bold leading-snug truncate">
                {item.title}
              </h4>
              <p className="text-[11px] text-stone-300 line-clamp-1">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-xs">
          <div className="relative max-w-3xl w-full bg-stone-900 text-white rounded-xl overflow-hidden shadow-2xl border border-stone-700 animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[60vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={lightboxImg.url}
                alt={lightboxImg.title}
                className="max-h-[60vh] w-auto object-contain mx-auto"
              />
            </div>

            <div className="p-4 sm:p-5 space-y-2 bg-stone-900 border-t border-stone-800">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-amber-400 text-stone-900 uppercase">
                  {lightboxImg.category}
                </span>
                <span className="text-xs text-stone-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {lightboxImg.date}
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold">{lightboxImg.title}</h4>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {lightboxImg.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
