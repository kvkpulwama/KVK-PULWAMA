import React, { useState } from 'react';
import {
  CalendarCheck,
  TrendingUp,
  Users2,
  Compass,
  Award,
  Sparkles,
  Image as ImageIcon,
  X,
  Calendar,
} from 'lucide-react';
import { useKvkCms } from '../context/KvkCmsContext';
import { GalleryImage } from '../types/kvk';

interface ActivitiesSectionProps {
  initialMandate?: 'oft' | 'fld' | 'training' | 'extension' | 'flagship';
}

const STAT_COLOR_STYLES: Record<string, { box: string; value: string; title: string }> = {
  emerald: {
    box: 'bg-emerald-50/80 border-emerald-200/80',
    value: 'text-emerald-700',
    title: 'text-emerald-900',
  },
  blue: {
    box: 'bg-sky-50/80 border-sky-200/80',
    value: 'text-sky-700',
    title: 'text-sky-900',
  },
  amber: {
    box: 'bg-amber-50/80 border-amber-200/80',
    value: 'text-amber-700',
    title: 'text-amber-900',
  },
  purple: {
    box: 'bg-indigo-50/80 border-indigo-200/80',
    value: 'text-indigo-700',
    title: 'text-indigo-900',
  },
};

const FLAGSHIP_COLOR_STYLES: Record<string, { box: string; title: string }> = {
  emerald: { box: 'border-emerald-200/80 bg-emerald-50/60', title: 'text-emerald-800' },
  amber: { box: 'border-amber-200/80 bg-amber-50/60', title: 'text-amber-900' },
  blue: { box: 'border-sky-200/80 bg-sky-50/60', title: 'text-sky-900' },
  purple: { box: 'border-indigo-200/80 bg-indigo-50/60', title: 'text-indigo-900' },
};

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({ initialMandate = 'oft' }) => {
  const { oftDemos, fldDemos, infoCards, galleryItems } = useKvkCms();
  const [activeMandate, setActiveMandate] = useState<'oft' | 'fld' | 'training' | 'extension' | 'flagship'>(
    initialMandate
  );
  const [lightboxImg, setLightboxImg] = useState<GalleryImage | null>(null);

  React.useEffect(() => {
    setActiveMandate(initialMandate);
  }, [initialMandate]);

  const capacityStats = infoCards.filter((c) => c.section === 'activity-stat');
  const extensionCards = infoCards.filter((c) => c.section === 'activity-extension');
  const flagshipCards = infoCards.filter((c) => c.section === 'activity-flagship');
  const activityPhotos = galleryItems
    .filter((g) => ['Trainings', 'Kisan Mela', 'Events', 'Labs & Farm'].includes(g.category))
    .slice(0, 6);

  return (
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />

      {/* Header */}
      <div className="p-5 sm:p-7 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wider text-emerald-600">
              Core ICAR &amp; SKUAST-K Mandate
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-500">
              Technology Assessment &amp; Demonstration
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold section-title flex items-center gap-2">
            <CalendarCheck className="w-6 h-6 text-emerald-600 shrink-0" />
            <span>KVK Pulwama Mandates &amp; Extension Activities</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Systematic technology refinement, frontline field demonstrations, and farmer capacity development.
          </p>
        </div>

        {/* Mandate Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200/80">
          {[
            { id: 'oft' as const, label: 'On-Farm Testing (OFT)' },
            { id: 'fld' as const, label: 'Frontline Demos (FLD)' },
            { id: 'training' as const, label: 'Capacity Building' },
            { id: 'extension' as const, label: 'Extension & Melas' },
            { id: 'flagship' as const, label: 'Flagship Missions' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveMandate(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                activeMandate === tab.id
                  ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content based on Active Mandate */}
      <div className="p-5 sm:p-7 space-y-6">
        {/* OFT Tab */}
        {activeMandate === 'oft' && (
          <div className="space-y-4">
            <div className="border-b border-slate-200/80 pb-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-emerald-600" />
                <span>On-Farm Testing (OFT) — Technology Assessment &amp; Refinement</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                OFTs are conducted directly on representative farmer fields across Pulwama&apos;s diverse micro-ecological zones (Karewas, alluvial plains, foothills of Tral) to evaluate the location-specificity and economic viability of university-generated technologies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {oftDemos.map((oft) => (
                <div
                  key={oft.id}
                  className="bg-white/85 p-4 rounded-2xl border border-slate-200/80 hover:border-emerald-300 transition-colors space-y-2"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 block">
                    {oft.category}
                  </span>
                  <h5 className="text-sm font-bold text-slate-900">{oft.title}</h5>
                  <p className="text-xs text-slate-600 leading-relaxed">{oft.description}</p>
                  <div className="text-[11px] font-semibold text-sky-700 pt-1">{oft.result}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FLD Tab */}
        {activeMandate === 'fld' && (
          <div className="space-y-4">
            <div className="border-b border-slate-200/80 pb-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <span>Frontline Demonstrations (FLD) — Showcasing Production Potential</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                FLDs are organized under close scientific supervision on farmers&apos; own holdings to demonstrate superior yield advantages, input savings, and cost-benefit ratios of proven technologies over conventional local practices.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200/80 bg-white/80">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100/90 text-slate-700 font-semibold uppercase text-[11px] border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-3.5">Crop / Enterprise</th>
                    <th className="py-3 px-3.5">Demonstrated Technology</th>
                    <th className="py-3 px-3.5">Farmers / Area Covered</th>
                    <th className="py-3 px-3.5">Demo Yield</th>
                    <th className="py-3 px-3.5">Local Check Yield</th>
                    <th className="py-3 px-3.5">% Increase</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-slate-700">
                  {fldDemos.map((row) => (
                    <tr key={row.id} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="py-3 px-3.5 font-bold text-slate-900">{row.crop}</td>
                      <td className="py-3 px-3.5">{row.technology}</td>
                      <td className="py-3 px-3.5">{row.coverage}</td>
                      <td className="py-3 px-3.5 font-bold text-emerald-700 tabular-nums">{row.demoYield}</td>
                      <td className="py-3 px-3.5 text-slate-500 tabular-nums">{row.checkYield}</td>
                      <td className="py-3 px-3.5 font-bold text-sky-700 tabular-nums">{row.percentIncrease}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Capacity Building Tab */}
        {activeMandate === 'training' && (
          <div className="space-y-4">
            <div className="border-b border-slate-200/80 pb-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Users2 className="w-5 h-5 text-emerald-600" />
                <span>Capacity Building &amp; Skill Development Programmes</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                KVK Pulwama organizes on-campus and off-campus vocational courses for practicing farmers, farm women, and rural youth, providing practical skill orientation in high-income agro-enterprises.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-center">
              {capacityStats.map((stat) => {
                const style = STAT_COLOR_STYLES[stat.badge] ?? STAT_COLOR_STYLES.emerald;
                return (
                  <div key={stat.id} className={`p-4 rounded-2xl border ${style.box}`}>
                    <span className={`text-2xl font-bold tabular-nums ${style.value}`}>{stat.value}</span>
                    <p className={`text-xs font-bold mt-1 ${style.title}`}>{stat.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{stat.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Extension Tab */}
        {activeMandate === 'extension' && (
          <div className="space-y-4">
            <div className="border-b border-slate-200/80 pb-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <span>Frontline Extension Activities, Kisan Melas &amp; Diagnostic Visits</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                Direct engagement through mass contact programs, diagnostic plant clinics, radio talks on AIR Srinagar, and annual district agricultural exhibitions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600">
              {extensionCards.map((ext) => (
                <div key={ext.id} className="bg-white/85 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                  <strong className="text-sm font-bold text-slate-900 block">{ext.title}</strong>
                  <p className="leading-relaxed">{ext.description}</p>
                </div>
              ))}
            </div>

            {activityPhotos.length > 0 && (
              <div className="pt-2 space-y-3 border-t border-slate-200/80">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-emerald-600" />
                  <h5 className="text-sm font-bold text-slate-900">
                    Field Activity &amp; Extension Photographs
                  </h5>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {activityPhotos.map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setLightboxImg(photo)}
                      className="group relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md transition-all aspect-4/3 bg-slate-100 text-left"
                    >
                      <img
                        src={photo.url}
                        alt={photo.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                      <div className="absolute bottom-0 inset-x-0 p-3.5 text-white space-y-0.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300 block">
                          {photo.category}
                        </span>
                        <p className="text-xs font-bold leading-snug truncate">{photo.title}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Flagship Missions Tab */}
        {activeMandate === 'flagship' && (
          <div className="space-y-4">
            <div className="border-b border-slate-200/80 pb-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600" />
                <span>Special Flagship Schemes &amp; Projects</span>
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {flagshipCards.map((flag) => {
                const style = FLAGSHIP_COLOR_STYLES[flag.badge] ?? FLAGSHIP_COLOR_STYLES.emerald;
                return (
                  <div key={flag.id} className={`p-4 rounded-2xl border space-y-1.5 ${style.box}`}>
                    <span className={`font-bold text-sm block ${style.title}`}>{flag.title}</span>
                    <p className="text-slate-700 leading-relaxed">{flag.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {lightboxImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="relative max-w-3xl w-full bg-white text-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 animate-fade-up-soft">
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md"
              aria-label="Close photo preview"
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
