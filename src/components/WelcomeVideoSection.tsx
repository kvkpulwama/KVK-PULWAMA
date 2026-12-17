import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, FileText, X, Video } from 'lucide-react';
import { KVK_INFO, KVK_ASSETS } from '../data/kvkData';
import { NavTabId } from './Navbar';
import { useKvkCms } from '../context/KvkCmsContext';

interface WelcomeVideoSectionProps {
  onNavigateTab: (tab: NavTabId) => void;
}

export function parseHodVideoSource(rawUrl: string | undefined): {
  kind: 'none' | 'youtube' | 'drive' | 'direct';
  embedUrl: string;
} {
  const url = (rawUrl || '').trim();
  if (!url) return { kind: 'none', embedUrl: '' };

  const ytMatch =
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/.exec(url);
  if (ytMatch?.[1]) {
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  const driveMatch = /drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/.exec(url);
  if (driveMatch?.[1]) {
    return {
      kind: 'drive',
      embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  if (/^https?:\/\//i.test(url)) {
    return { kind: 'direct', embedUrl: url };
  }

  return { kind: 'none', embedUrl: '' };
}

export const WelcomeVideoSection: React.FC<WelcomeVideoSectionProps> = ({ onNavigateTab }) => {
  const { siteConfig } = useKvkCms();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showTranscriptModal, setShowTranscriptModal] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const totalSeconds = 9 * 60 + 32;

  const headPosterSrc = siteConfig.headImage?.trim() || KVK_ASSETS.headKvkMessage;
  const videoSource = useMemo(
    () => parseHodVideoSource(siteConfig.headVideoUrl),
    [siteConfig.headVideoUrl]
  );

  useEffect(() => {
    setImgFailed(false);
  }, [headPosterSrc]);

  useEffect(() => {
    setIsPlaying(false);
    setElapsedSeconds(0);
  }, [siteConfig.headVideoUrl]);

  useEffect(() => {
    if (!isPlaying || videoSource.kind !== 'none') return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => (prev + 1 >= totalSeconds ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, totalSeconds, videoSource.kind]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = (elapsedSeconds / totalSeconds) * 100;

  return (
    <section className="w-full bg-slate-50 py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: KVK Malangpora Overview + Vision/Mission Glass Cards */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold section-title text-center lg:text-left">
                {siteConfig.shortName}
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                {siteConfig.narsStatement}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="glass-card p-4">
                <h3 className="text-sm font-bold text-emerald-600 mb-1">Core Mandate</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Location-specific technology assessment, refinement, and frontline demonstrations across 94 villages.
                </p>
              </div>
              <div className="glass-card p-4">
                <h3 className="text-sm font-bold text-sky-600 mb-1">District Focus</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  High-density apple orchards, GI Saffron rejuvenation, soil health cards, and agromet advisories.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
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
                className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
              >
                About KVK Pulwama →
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('team')}
                className="text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-800 hover:underline"
              >
                Scientific Staff Directory →
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('soil-lab')}
                className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
              >
                NPK Fertilizer Calculator →
              </button>
            </div>
          </div>

          {/* Right Column: Message From Head KVK Pulwama Glass Video Frame */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold section-title text-center">
              Message From Head KVK Pulwama
            </h2>

            <div className="glass-card p-2.5">
              <div className="relative aspect-video w-full bg-slate-900 overflow-hidden rounded-xl border border-slate-200/70">
                {isPlaying && videoSource.kind === 'youtube' ? (
                  <iframe
                    src={videoSource.embedUrl}
                    title={`${siteConfig.headName} — Head KVK Pulwama Video Address`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : isPlaying && videoSource.kind === 'drive' ? (
                  <iframe
                    src={videoSource.embedUrl}
                    title={`${siteConfig.headName} — Head KVK Pulwama Video Address`}
                    allow="autoplay"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : isPlaying && videoSource.kind === 'direct' ? (
                  <video
                    src={videoSource.embedUrl}
                    poster={headPosterSrc}
                    controls
                    autoPlay
                    muted={isMuted}
                    className="w-full h-full object-cover bg-black"
                  />
                ) : (
                  <>
                    {!imgFailed ? (
                      <img
                        src={headPosterSrc}
                        alt={`${siteConfig.headName} — Head KVK Pulwama Video Address`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-emerald-800 to-sky-900 flex items-center justify-center text-emerald-50 text-xs">
                        {siteConfig.headName}
                      </div>
                    )}

                    {isPlaying && (
                      <div className="absolute top-3 left-3 right-3 bg-slate-900/85 backdrop-blur-xs text-white px-3.5 py-2 text-xs leading-snug rounded-lg">
                        “{siteConfig.headMessage}”
                      </div>
                    )}

                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={() => setIsPlaying(true)}
                        aria-label="Play Video Message"
                        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/20 hover:bg-slate-950/35 transition-colors group"
                      >
                        <span className="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 group-hover:scale-105 text-white flex items-center justify-center transition-transform shadow-lg">
                          <Play className="w-6 h-6 ml-0.5" />
                        </span>
                        {videoSource.kind !== 'none' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 text-white text-[11px] font-semibold">
                            <Video className="w-3 h-3 text-emerald-400" />
                            <span>Watch HoD Video</span>
                          </span>
                        )}
                      </button>
                    )}

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-900/70 to-transparent px-3.5 pt-5 pb-2.5 text-white">
                      <div
                        className="w-full h-1 bg-white/30 rounded-full mb-2 cursor-pointer overflow-hidden"
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                          setElapsedSeconds(Math.floor(pct * totalSeconds));
                        }}
                      >
                        <div
                          className="h-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all"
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
                            {videoSource.kind !== 'none'
                              ? 'HoD Video Ready'
                              : `${formatTime(elapsedSeconds)} / 9:32`}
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
                  </>
                )}

                {isPlaying && videoSource.kind !== 'none' && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(false)}
                    aria-label="Close video player"
                    className="absolute top-2.5 right-2.5 z-20 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white text-[11px] font-semibold flex items-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Close Video</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-600 gap-3 px-1">
              <span>{siteConfig.headName} · {siteConfig.headRole}</span>
              <button
                type="button"
                onClick={() => setShowTranscriptModal(true)}
                className="inline-flex items-center gap-1 text-sky-600 hover:text-sky-700 hover:underline font-semibold shrink-0"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-700 to-sky-700 text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold">Message From Head, KVK Pulwama</h3>
                <p className="text-xs text-emerald-100">{siteConfig.headName} · {siteConfig.headRole}</p>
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

            <div className="p-5 sm:p-6 space-y-4 text-sm text-slate-700 leading-relaxed max-h-[75vh] overflow-y-auto">
              <div className="aspect-video w-full bg-slate-900 overflow-hidden rounded-xl">
                {videoSource.kind === 'youtube' || videoSource.kind === 'drive' ? (
                  <iframe
                    src={videoSource.embedUrl.replace('autoplay=1', 'autoplay=0')}
                    title={siteConfig.headName}
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : videoSource.kind === 'direct' ? (
                  <video
                    src={videoSource.embedUrl}
                    poster={headPosterSrc}
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={headPosterSrc}
                    alt={siteConfig.headName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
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
              <p className="font-semibold text-slate-900">
                Contact KVK Pulwama Office: {siteConfig.phone} / {siteConfig.mobile} · Email: {siteConfig.email}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
