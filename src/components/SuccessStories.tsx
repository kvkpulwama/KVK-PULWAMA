import React from 'react';
import { Award, CheckCircle, User, ImageIcon } from 'lucide-react';
import { useKvkCms } from '../context/KvkCmsContext';

export const SuccessStories: React.FC = () => {
  const { successStories } = useKvkCms();

  return (
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />

      {/* Header */}
      <div className="p-5 sm:p-7 border-b border-slate-200/80">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-emerald-600">
            Grassroots Innovation
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-slate-500">
            District Pulwama Champions
          </span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold section-title flex items-center gap-2 mt-1">
          <Award className="w-6 h-6 text-emerald-600 shrink-0" />
          <span>Success Stories &amp; Progressive Farmer Spotlights</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl">
          Inspiring accounts of local farmers who adopted KVK Pulwama technologies and transformed their agricultural enterprises.
        </p>
      </div>

      {/* Stories Grid */}
      <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-3 gap-5">
        {successStories.map((story) => (
          <div
            key={story.id}
            className="rounded-2xl border border-slate-200/80 bg-white/85 overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-emerald-300 transition-all"
          >
            <div>
              <div className="relative aspect-16/10 overflow-hidden bg-slate-100 flex items-center justify-center">
                {story.image ? (
                  <img
                    src={story.image}
                    alt={story.farmerName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-slate-400" />
                )}
                <div className="absolute bottom-2.5 left-2.5 bg-white/92 backdrop-blur-md text-slate-900 px-3 py-1 rounded-lg border border-white/60 text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                  <User className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{story.farmerName}</span>
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase text-emerald-700 tracking-wider">
                    {story.village}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug mt-0.5">
                    {story.enterprise}
                  </h4>
                </div>

                <div className="text-xs text-slate-600 bg-slate-50/90 p-3 rounded-xl border border-slate-200/80 space-y-1">
                  <strong className="block text-[10px] uppercase font-bold text-emerald-800">
                    Technology Adopted:
                  </strong>
                  <p className="leading-relaxed">{story.innovation}</p>
                </div>

                {/* Income Comparison */}
                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="bg-slate-100/90 p-2.5 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] text-slate-500 block">Baseline Income</span>
                    <span className="font-bold text-slate-700 tabular-nums">{story.annualIncomeBefore}</span>
                  </div>
                  <div className="bg-emerald-50/90 p-2.5 rounded-xl border border-emerald-200/80">
                    <span className="text-[10px] text-emerald-700 block font-semibold">Post KVK Intervention</span>
                    <span className="font-bold text-emerald-900 tabular-nums">{story.annualIncomeAfter}</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-600 pt-1">
                  <strong className="text-slate-800">Field Impact:</strong> {story.impact}
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-100/80 border-t border-slate-200/80 text-center">
              <span className="text-[11px] font-semibold text-emerald-700 flex items-center justify-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" />
                Validated by SKUAST-K Impact Assessment Cell
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
