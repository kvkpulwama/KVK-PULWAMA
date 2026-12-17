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
      <section className="relative w-full h-[calc(100svh-194px)] min-h-[380px] max-h-[520px] sm:h-[calc(100svh-212px)] sm:min-h-[440px] sm:max-h-[660px] bg-gradient-to-br from-emerald-50 via-slate-50 to-sky-50 border-b border-slate-200/80 overflow-hidden">
        <div className="relative z-10 h-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-3 mb-5">
            <img
              src="/assets/aistudio/SKUASTK_LOGO_48850306.png"
              alt="SKUAST-Kashmir"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-16 w-auto object-contain"
            />
            <span className="h-8 w-px bg-slate-300" aria-hidden="true" />
            <img
              src="/assets/aistudio/icar_logo_c9bdb7b9.png"
              alt="ICAR"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </div>
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-emerald-700 mb-2">
            SKUAST-Kashmir · ICAR-ATARI Zone-I · District Pulwama
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-tight text-slate-900">
            Krishi Vigyan Kendra
            <span className="block section-title mt-1">Malangpora, Pulwama</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Empowering farmers and orchardists across District Pulwama through On-Farm Testing, Frontline Demonstrations, Soil Diagnostics, and Climate-Resilient Extension.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigateTab('about')}
              className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 hover:opacity-95 text-white text-xs sm:text-sm font-semibold shadow-md shadow-emerald-600/20 transition-all whitespace-nowrap"
            >
              Explore KVK Pulwama
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('contact')}
              className="px-6 py-2.5 rounded-lg bg-white/90 border border-slate-300 hover:border-emerald-500 text-slate-700 hover:text-emerald-700 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Contact Kendra
            </button>
          </div>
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
      className="relative w-full h-[calc(100svh-194px)] min-h-[380px] max-h-[520px] sm:h-[calc(100svh-212px)] sm:min-h-[440px] sm:max-h-[660px] bg-gradient-to-br from-emerald-50 via-slate-50 to-sky-50 border-b border-slate-200/80 overflow-hidden"
    >
      {/* Top Gradient Slide Progress Indicator */}
      {slides.length > 1 && !isPaused && (
        <div className="absolute inset-x-0 top-0 z-30 h-0.5 bg-slate-200/60 pointer-events-none">
          <div
            key={`${slide.id}-${currentSlide}`}
            className="h-full bg-gradient-to-r from-emerald-500 to-sky-500 animate-slide-progress"
          />
        </div>
      )}

      {/* Background / Poster Media — bright, crisp, and unblurred */}
      {!hasValidImage ? (
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-slate-50 to-sky-50" />
      ) : useContainMode ? (
        <>
          <img
            src={slide.image}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-slate-50/40 to-white/60" />
          <img
            key={`${slide.id}-contain`}
            src={slide.image}
            alt={slide.alt || slide.titleLine1 || 'KVK Pulwama Banner'}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedSrcs((prev) => ({ ...prev, [slide.image]: true }))
            }
            className="relative z-10 w-full h-full object-contain object-center px-2 sm:px-8 py-3 sm:py-5"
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

      {/* Compact Frosted Glass Caption Bar at Bottom (keeps photo 100% crisp & unobstructed) */}
      {hasOverlayText && (
        <div
          key={`${slide.id}-caption`}
          className="absolute inset-x-0 bottom-10 sm:bottom-12 z-20 px-12 sm:px-16 flex justify-center pointer-events-none animate-fade-up-soft"
        >
          <div className="pointer-events-auto max-w-3xl w-full sm:w-auto bg-white/88 backdrop-blur-md border border-slate-200/90 rounded-2xl px-5 py-3 sm:px-7 sm:py-4 text-center shadow-lg">
            {hasKicker && (
              <p className="text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-emerald-700">
                {slide.kicker}
              </p>
            )}
            {(hasTitle1 || hasTitle2) && (
              <h1 className="font-display font-extrabold text-lg sm:text-2xl lg:text-[28px] leading-tight text-slate-900 mt-0.5">
                {hasTitle1 && <span>{slide.titleLine1}</span>}
                {hasTitle1 && hasTitle2 && ' '}
                {hasTitle2 && <span className="section-title">{slide.titleLine2}</span>}
              </h1>
            )}
            {hasDesc && (
              <p className="mt-1 text-[11px] sm:text-xs text-slate-600 max-w-2xl mx-auto line-clamp-2">
                {slide.description}
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigateTab('about')}
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 hover:opacity-95 text-white text-[11px] sm:text-xs font-semibold shadow-xs transition-all whitespace-nowrap"
              >
                Learn more
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('contact')}
                className="px-4 py-1.5 rounded-lg border border-slate-300 bg-white hover:border-emerald-500 text-slate-700 hover:text-emerald-700 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap"
              >
                Get in touch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Left / Right Frosted Glass Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
            aria-label="Previous slide"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/85 hover:bg-white border border-slate-200 text-slate-700 hover:text-emerald-700 flex items-center justify-center shadow-sm transition-colors backdrop-blur-xs"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
            aria-label="Next slide"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/85 hover:bg-white border border-slate-200 text-slate-700 hover:text-emerald-700 flex items-center justify-center shadow-sm transition-colors backdrop-blur-xs"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Pagination Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-white/80 backdrop-blur-xs px-3 py-1 rounded-full border border-slate-200/80 shadow-2xs">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide
                  ? 'w-5 bg-gradient-to-r from-emerald-500 to-sky-500'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};
