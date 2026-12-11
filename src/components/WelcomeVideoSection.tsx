import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, FileText, X } from 'lucide-react';
import { KVK_INFO, KVK_ASSETS } from '../data/kvkData';
import { NavTabId } from './Navbar';
import { useKvkCms } from '../context/KvkCmsContext';

interface WelcomeVideoSectionProps {
  onNavigateTab: (tab: NavTabId) => void;
}

export const WelcomeVideoSection: React.FC<WelcomeVideoSectionProps> = ({ onNavigateTab }) => {
  const { siteConfig } = useKvkCms();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showTranscriptModal, setShowTranscriptModal] = useState(false);
  const totalSeconds = 9 * 60 + 32; // 9:32 duration matching kvkmalangpora.com

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => (prev + 1 >= totalSeconds ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, totalSeconds]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = (elapsedSeconds / totalSeconds) * 100;

  return (
    <section className="w-full bg-[#f8f4eb] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: KVK Malangpora Intro */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#255234] text-center lg:text-left">
              {siteConfig.shortName}
            </h2>

            <p className="text-stone-800 text-sm sm:text-base leading-relaxed">
              {siteConfig.narsStatement}
            </p>

            <div className="pt-3 border-t border-[#e5decb] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600">
              <span>Established {KVK_INFO.establishedYear}</span>
              <span aria-hidden="true">·</span>
              <span>SKUAST-Kashmir &amp; ICAR ATARI Zone-I</span>
              <span aria-hidden="true">·</span>
              <span>Malangpora, Pulwama</span>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('about')}
                className="text-sm font-semibold text-[#255234] hover:text-[#163621] hover:underline"
              >
                About KVK Pulwama →
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('team')}
                className="text-sm font-semibold text-[#8c5d22] hover:underline"
              >
                Scientific Staff Directory →
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('soil-lab')}
                className="text-sm font-semibold text-[#255234] hover:text-[#163621] hover:underline"
              >
                NPK Fertilizer Calculator →
              </button>
            </div>
          </div>

          {/* Right Column: Message From Head KVK Pulwama Video Player */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#255234] text-center">
              Message From Head KVK Pulwama
            </h2>

            <div className="relative aspect-video w-full bg-stone-950 overflow-hidden border border-stone-200 shadow-xs">
              <img
                src={KVK_ASSETS.headKvkMessage}
                alt="Dr. Javaid Ahmad Mugloo — Head KVK Pulwama Video Address"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />

              {/* Subtle playing caption banner */}
              {isPlaying && (
                <div className="absolute top-3 left-3 right-3 bg-black/75 text-white px-3 py-2 text-xs leading-snug">
                  “{siteConfig.headMessage}”
                </div>
              )}

              {/* Center Play Button Overlay when paused */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play Video Message"
                  className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors group"
                >
                  <span className="w-14 h-14 rounded-full bg-black/75 group-hover:bg-[#4e8f17] text-white flex items-center justify-center transition-colors shadow-md">
                    <Play className="w-6 h-6 ml-0.5" />
                  </span>
                </button>
              )}

              {/* Bottom Media Control Bar matching Screenshot 4 */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/75 to-transparent px-3 pt-4 pb-2 text-white">
                {/* Progress Track */}
                <div
                  className="w-full h-1 bg-white/30 mb-2 cursor-pointer"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    setElapsedSeconds(Math.floor(pct * totalSeconds));
                  }}
                >
                  <div
                    className="h-full bg-white transition-all"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying(!isPlaying)}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      className="hover:text-emerald-300 transition-colors"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <span className="tabular-nums font-medium">
                      {formatTime(elapsedSeconds)} / 9:32
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                      className="hover:text-emerald-300 transition-colors"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowTranscriptModal(true)}
                      aria-label="Open full address and transcript"
                      title="Open Full Address"
                      className="hover:text-emerald-300 transition-colors"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-stone-600">
              <span>{siteConfig.headName} · {siteConfig.headRole}</span>
              <button
                type="button"
                onClick={() => setShowTranscriptModal(true)}
                className="inline-flex items-center gap-1 text-[#1d6ef5] hover:underline font-medium"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Read Full Message</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full Address & Transcript Modal */}
      {showTranscriptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75">
          <div className="bg-white max-w-2xl w-full rounded-lg shadow-xl border border-stone-200 overflow-hidden">
            <div className="bg-[#255234] text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold">Message From Head, KVK Pulwama</h3>
                <p className="text-xs text-white/90">{siteConfig.headName} · {siteConfig.headRole}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowTranscriptModal(false)}
                className="p-1 text-white/90 hover:text-white"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4 text-sm text-stone-700 leading-relaxed max-h-[75vh] overflow-y-auto">
              <div className="aspect-video w-full bg-stone-900 overflow-hidden">
                <img
                  src={KVK_ASSETS.headKvkMessage}
                  alt={siteConfig.headName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p>
                Dear Farmers, Orchardists, and Rural Youth of District Pulwama,
              </p>
              <p>
                {siteConfig.headMessage}
              </p>
              <p>
                Whether it is rejuvenating Pampore's GI-tagged Kashmiri Saffron through certified corm grading and micro-irrigation, transitioning traditional orchards to high-density clonal apple blocks, conducting Cluster Frontline Demonstrations on oilseeds and pulses, or providing timely Soil Health Cards and Agromet advisories — our Subject Matter Specialists are available on campus and in your villages.
              </p>
              <p className="font-semibold text-stone-900">
                Contact KVK Pulwama Office: {siteConfig.phone} / {siteConfig.mobile} · Email: {siteConfig.email}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
