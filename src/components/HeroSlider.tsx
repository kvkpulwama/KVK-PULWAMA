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
  const [isPaused, setIsPaused] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  useEffect(() => {
    if (currentSlide >= slides.length && slides.length > 0) {
      setCurrentSlide(0);
    }
  }, [currentSlide, slides.length]);

  const slide = slides[currentSlide] ?? slides[0];

  if (!slide) {
    return (
      <section className="relative w-full h-[calc(100svh-194px)] min-h-[380px] max-h-[500px] sm:h-[calc(100svh-212px)] sm:min-h-[420px] sm:max-h-[680px] bg-gradient-to-b from-[#1e462b] to-[#142e1d] overflow-hidden">
        <div className="relative z-10 h-full max-w-4xl mx-auto px-8 flex flex-col items-center justify-center text-center pb-12">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#e6b355] mb-3">
            SKUAST-KASHMIR · ICAR · DISTRICT PULWAMA
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[52px] leading-[1.08] tracking-tight text-white">
            <span className="block">Krishi Vigyan Kendra</span>
            <span className="block text-[#e6b355]">Malangpora, Pulwama</span>
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigateTab('about')}
              className="px-6 py-2.5 rounded-full bg-[#e6b355] hover:bg-[#d8a03f] text-stone-950 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              Learn more
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('contact')}
              className="px-6 py-2.5 rounded-full border border-white/80 bg-black/20 hover:bg-white hover:text-stone-900 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              Get in touch
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none leading-none">
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="w-full h-9 sm:h-12 block"
            aria-hidden="true"
          >
            <polygon
              points="0,72 0,44 135,16 320,48 525,22 720,52 935,18 1140,46 1315,24 1440,42 1440,72"
              fill="#1f462c"
              fillOpacity="0.65"
            />
            <polygon
              points="0,72 0,56 165,30 355,58 555,34 745,60 950,32 1175,58 1345,38 1440,54 1440,72"
              fill="#f8f4eb"
            />
          </svg>
        </div>
      </section>
    );
  }

  const hasKicker = Boolean(slide.kicker?.trim());
  const hasTitle1 = Boolean(slide.titleLine1?.trim());
  const hasTitle2 = Boolean(slide.titleLine2?.trim());
  const hasDesc = Boolean(slide.description?.trim());
  const hasOverlayText = hasKicker || hasTitle1 || hasTitle2 || hasDesc;

  const useContainMode =
    slide.imageFit === 'contain' ||
    ((!slide.imageFit || slide.imageFit === 'auto') && !hasOverlayText);

  const hasValidImage = Boolean(slide.image && !failedSrcs[slide.image]);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[calc(100svh-194px)] min-h-[380px] max-h-[500px] sm:h-[calc(100svh-212px)] sm:min-h-[420px] sm:max-h-[680px] bg-[#142e1d] overflow-hidden"
    >
      {/* Top Animated Slide Progress Indicator */}
      {slides.length > 1 && !isPaused && (
        <div className="absolute inset-x-0 top-0 z-30 h-0.5 bg-white/15 pointer-events-none">
          <div
            key={`${slide.id}-${currentSlide}`}
            className="h-full bg-[#e6b355] animate-slide-progress"
          />
        </div>
      )}

      {/* Background / Poster Media — always bright, crisp, and unblurred */}
      {!hasValidImage ? (
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e462b] to-[#142e1d]" />
      ) : useContainMode ? (
        <>
          <img
            src={slide.image}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45"
          />
          <div className="absolute inset-0 bg-[#102618]/40" />
          <img
            key={`${slide.id}-contain`}
            src={slide.image}
            alt={slide.alt || slide.titleLine1 || 'KVK Pulwama Banner'}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedSrcs((prev) => ({ ...prev, [slide.image]: true }))
            }
            className="relative z-10 w-full h-full object-contain object-center px-2 sm:px-8 pt-2 pb-10 sm:pb-12"
          />
        </>
      ) : (
        <img
          key={`${slide.id}-cover`}
          src={slide.image}
          alt={slide.alt || slide.titleLine1 || 'KVK Pulwama Banner'}
          referrerPolicy="no-referrer"
          onError={() =>
            setFailedSrcs((prev) => ({ ...prev, [slide.image]: true }))
          }
          className="absolute inset-0 w-full h-full object-cover object-[center_22%]"
        />
      )}

      {/* Compact Floating Glass Caption Bar at Bottom (keeps 100% of photo bright, crisp, and unobstructed) */}
      {hasOverlayText && (
        <div
          key={`${slide.id}-caption`}
          className="absolute inset-x-0 bottom-14 sm:bottom-16 z-20 px-12 sm:px-16 flex justify-center pointer-events-none animate-fade-up-soft"
        >
          <div className="pointer-events-auto max-w-3xl w-full sm:w-auto bg-black/70 backdrop-blur-sm border border-white/15 rounded-xl px-4 py-2.5 sm:px-6 sm:py-3.5 text-center shadow-lg">
            {hasKicker && (
              <p className="text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#e6b355]">
                {slide.kicker}
              </p>
            )}
            {(hasTitle1 || hasTitle2) && (
              <h1 className="font-display font-bold text-lg sm:text-2xl lg:text-[28px] leading-tight text-white mt-0.5">
                {hasTitle1 && <span>{slide.titleLine1}</span>}
                {hasTitle1 && hasTitle2 && ' '}
                {hasTitle2 && <span className="text-[#e6b355]">{slide.titleLine2}</span>}
              </h1>
            )}
            {hasDesc && (
              <p className="mt-1 text-[11px] sm:text-xs text-white/90 max-w-2xl mx-auto line-clamp-2">
                {slide.description}
              </p>
            )}
            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigateTab('about')}
                className="px-4 py-1.5 rounded-full bg-[#e6b355] hover:bg-[#d8a03f] text-stone-950 text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap"
              >
                Learn more
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('contact')}
                className="px-4 py-1.5 rounded-full border border-white/75 bg-black/25 hover:bg-white hover:text-stone-900 text-white text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap"
              >
                Get in touch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Left / Right Circular Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center transition-colors backdrop-blur-xs"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center transition-colors backdrop-blur-xs"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Pagination Dots above Mountain Ridge */}
      {slides.length > 1 && (
        <div className="absolute bottom-10 sm:bottom-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide ? 'w-5 bg-[#e6b355]' : 'w-2 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      )}

      {/* Signature Himalayan Mountain Ridge Silhouette Cutout */}
      <div className="absolute inset-x-0 bottom-0 z-10 pointer-events-none leading-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 block"
          aria-hidden="true"
        >
          <polygon
            points="0,72 0,44 135,16 320,48 525,22 720,52 935,18 1140,46 1315,24 1440,42 1440,72"
            fill="#1f462c"
            fillOpacity="0.65"
          />
          <polygon
            points="0,72 0,56 165,30 355,58 555,34 745,60 950,32 1175,58 1345,38 1440,54 1440,72"
            fill="#f8f4eb"
          />
        </svg>
      </div>
    </section>
  );
};
