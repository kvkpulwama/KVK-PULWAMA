import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle, ImageIcon } from 'lucide-react';
import { NavTabId } from './Navbar';
import { useKvkCms } from '../context/KvkCmsContext';

interface ThrustAreasSectionProps {
  onNavigateTab?: (tab: NavTabId) => void;
  onOpenAskExpert?: () => void;
}

export const ThrustAreasSection: React.FC<ThrustAreasSectionProps> = ({
  onNavigateTab,
  onOpenAskExpert,
}) => {
  const { thrustAreas } = useKvkCms();
  const [activeArea, setActiveArea] = useState<number>(0);

  useEffect(() => {
    if (activeArea >= thrustAreas.length && thrustAreas.length > 0) {
      setActiveArea(0);
    }
  }, [activeArea, thrustAreas.length]);

  const current = thrustAreas[activeArea] ?? thrustAreas[0];

  if (!current) {
    return (
      <div className="w-full glass-card p-6 text-center text-xs text-slate-500">
        No thrust areas configured yet. Add thrust areas from the Admin Console.
      </div>
    );
  }

  return (
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />

      {/* Header */}
      <div className="p-5 sm:p-7 border-b border-slate-200/80">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-emerald-600">
            District Pulwama Agro-Ecological Focus
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-slate-500">
            Technology Demonstrations
          </span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold section-title flex items-center gap-2 mt-1">
          <Sparkles className="w-6 h-6 text-emerald-600 shrink-0" />
          <span>Thrust Areas &amp; Key Agro-Enterprises of Pulwama</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl">
          Tailored technological packages designed specifically for the unique Karewa soils, valleys, and micro-climates of District Pulwama.
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-slate-100/80 border-b border-slate-200/80 p-2.5 overflow-x-auto flex gap-2 scrollbar-none">
        {thrustAreas.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveArea(idx)}
            className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap rounded-xl transition-all flex items-center gap-1.5 ${
              activeArea === idx
                ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow-xs'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/80'
            }`}
          >
            <span>{item.title.split('(')[0]}</span>
            {activeArea === idx && <CheckCircle className="w-3.5 h-3.5 text-white" />}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Image & Impact */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="relative rounded-2xl overflow-hidden shadow-md aspect-4/3 border border-slate-200/80 bg-slate-100 flex items-center justify-center">
            {current.image ? (
              <img
                src={current.image}
                alt={current.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-slate-400 flex flex-col items-center gap-1 text-xs">
                <ImageIcon className="w-7 h-7" />
                <span>Photo available via Admin</span>
              </div>
            )}
          </div>

          <div className="p-3.5 bg-emerald-50/70 rounded-xl border border-emerald-200/70 text-xs text-emerald-950">
            <div className="flex items-center justify-between gap-2 mb-1">
              <strong className="text-emerald-800 font-bold">Verified Field Impact</strong>
              {current.badge && (
                <span className="text-[11px] font-semibold text-sky-700 uppercase tracking-wide">
                  {current.badge}
                </span>
              )}
            </div>
            <p className="text-slate-700 leading-relaxed">{current.impactStat}</p>
          </div>
        </div>

        {/* Right Column: Detailed points */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
              {current.subtitle}
            </span>
            <h4 className="text-xl font-bold text-slate-900 mt-0.5">
              {current.title}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              {current.description}
            </p>
          </div>

          {/* Key Technology Points */}
          <div className="space-y-2">
            <strong className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
              KVK Pulwama Standard Technology Package:
            </strong>
            <div className="space-y-2 text-xs text-slate-700">
              {current.points.map((pt, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-snug">{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {onNavigateTab && (
              <button
                type="button"
                onClick={() => onNavigateTab('custom-hiring')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white text-xs font-semibold transition-all shadow-xs"
              >
                View Planting Material for this Crop
              </button>
            )}
            {onOpenAskExpert && (
              <button
                type="button"
                onClick={onOpenAskExpert}
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-semibold transition-all"
              >
                Ask Scientist about this Crop
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
