import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NavTabId } from './Navbar';
import { useKvkCms } from '../context/KvkCmsContext';

interface HeroSliderProps {
  onNavigateTab: (tab: NavTabId) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigateTab }) => {
  const { heroSlides: slides } = useKvkCms();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    if (currentSlide >= slides.length && slides.length > 0) {
      setCurrentSlide(0);
    }
  }, [currentSlide, slides.length]);

  const slide = slides[currentSlide] ?? slides[0];
  if (!slide) return null;

  return (
    <section className="relative w-full h-[460px] sm:h-[520px] lg:h-[560px] bg-stone-900 overflow-hidden">
      {/* Full-Bleed Scenic Background Image */}
      <img
        src={slide.image}
        alt={slide.alt}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
      />

      {/* Measured Contrast Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/60" />

      {/* Centered Editorial Hero Content */}
      <div className="relative z-10 h-full max-w-4xl mx-auto px-10 sm:px-14 flex flex-col items-center justify-center text-center pb-10">
        <p className="text-[10px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#e6b355] mb-3">
          {slide.kicker}
        </p>

        <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight text-white text-balance drop-shadow-sm">
          <span className="block">{slide.titleLine1}</span>
          <span className="block text-[#e6b355]">{slide.titleLine2}</span>
        </h1>

        <p className="mt-4 text-xs sm:text-base text-white/95 max-w-xl leading-relaxed drop-shadow-xs">
          {slide.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigateTab('about')}
            className="px-6 py-2.5 rounded-full bg-[#e6b355] hover:bg-[#d8a03f] text-stone-950 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            Learn more
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('contact')}
            className="px-6 py-2.5 rounded-full border border-white/80 bg-black/20 hover:bg-white hover:text-stone-900 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            Get in touch
          </button>
        </div>
      </div>

      {/* Left / Right Circular Navigation Arrows */}
      <button
        type="button"
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Dots above Mountain Ridge */}
      <div className="absolute bottom-11 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              idx === currentSlide ? 'w-2.5 bg-[#e6b355]' : 'w-2 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>

      {/* Signature Himalayan Mountain Ridge Silhouette Cutout */}
      <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none leading-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block"
          aria-hidden="true"
        >
          {/* Back semi-transparent green mountain ridge */}
          <polygon
            points="0,72 0,44 135,16 320,48 525,22 720,52 935,18 1140,46 1315,24 1440,42 1440,72"
            fill="#1f462c"
            fillOpacity="0.65"
          />
          {/* Front warm alabaster ridge transitioning smoothly into Notices strip */}
          <polygon
            points="0,72 0,56 165,30 355,58 555,34 745,60 950,32 1175,58 1345,38 1440,54 1440,72"
            fill="#f8f4eb"
          />
        </svg>
      </div>
    </section>
  );
};
