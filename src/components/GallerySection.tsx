import React, { useState } from 'react';
import { Image as ImageIcon, X, Calendar } from 'lucide-react';
import { GalleryImage } from '../types/kvk';
import { useKvkCms } from '../context/KvkCmsContext';

export const GallerySection: React.FC = () => {
  const { galleryItems } = useKvkCms();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxImg, setLightboxImg] = useState<GalleryImage | null>(null);

  const categories = ['All', 'Saffron', 'Apple Orchards', 'Trainings', 'Kisan Mela', 'Labs & Farm', 'Events'];

  const filtered = galleryItems.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />

      {/* Header */}
      <div className="p-5 sm:p-7 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wider text-emerald-600">
              Photo &amp; Media Documentation
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-500">
              Field &amp; Lab Archives
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold section-title flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-emerald-600 shrink-0" />
            <span>KVK Pulwama Photo Gallery</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Pictorial glimpses of Kisan Melas, saffron harvesting, orchard demonstrations, and vocational trainings.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200/80">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCategory(c)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                selectedCategory === c
                  ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setLightboxImg(item)}
            className="group relative rounded-2xl overflow-hidden border border-slate-200/80 cursor-pointer shadow-xs hover:shadow-lg transition-all aspect-4/3 bg-slate-100"
          >
            <img
              src={item.url}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

            <div className="absolute bottom-0 inset-x-0 p-4 text-white space-y-1">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300 block">
                {item.category}
              </span>
              <h4 className="text-xs sm:text-sm font-bold leading-snug truncate">
                {item.title}
              </h4>
              <p className="text-[11px] text-slate-300 line-clamp-1">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="relative max-w-3xl w-full bg-white text-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 animate-fade-up-soft">
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[60vh] overflow-hidden bg-slate-950 flex items-center justify-center">
              <img
                src={lightboxImg.url}
                alt={lightboxImg.title}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto object-contain mx-auto"
              />
            </div>

            <div className="p-5 space-y-2 bg-white border-t border-slate-200">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wider text-emerald-700">
                  {lightboxImg.category}
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-slate-500 flex items-center gap-1 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-sky-600" />
                  {lightboxImg.date}
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900">{lightboxImg.title}</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lightboxImg.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
