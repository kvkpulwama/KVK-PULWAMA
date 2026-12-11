import React from 'react';
import { Award, TrendingUp, CheckCircle, Quote, User } from 'lucide-react';
import { SUCCESS_STORIES } from '../data/kvkData';

export const SuccessStories: React.FC = () => {
  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-900 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
              Grassroots Innovation
            </span>
            <span className="text-xs text-emerald-200">
              District Pulwama Champions
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span>Success Stories &amp; Progressive Farmer Spotlights</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Inspiring accounts of local farmers who adopted KVK Pulwama technologies and transformed their agricultural enterprises.
          </p>
        </div>
      </div>

      {/* Stories Grid */}
      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        {SUCCESS_STORIES.map((story) => (
          <div
            key={story.id}
            className="rounded-xl border border-stone-200 bg-stone-50/50 overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-emerald-600 transition"
          >
            <div>
              <div className="relative aspect-16/10 overflow-hidden bg-stone-200">
                <img
                  src={story.image}
                  alt={story.farmerName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-stone-900/80 backdrop-blur-xs text-white px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>{story.farmerName}</span>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-800 tracking-wider">
                    {story.village}
                  </span>
                  <h4 className="text-sm font-extrabold text-stone-900 leading-snug">
                    {story.enterprise}
                  </h4>
                </div>

                <div className="text-xs text-stone-600 bg-white p-3 rounded-lg border border-stone-200 space-y-1">
                  <strong className="text-stone-900 block text-[11px] uppercase text-emerald-900">
                    Technology Adopted:
                  </strong>
                  <p className="leading-relaxed">{story.innovation}</p>
                </div>

                {/* Income Comparison Pill */}
                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="bg-stone-100 p-2 rounded-lg border border-stone-200">
                    <span className="text-[10px] text-stone-500 block">Baseline Income</span>
                    <span className="font-bold text-stone-700">{story.annualIncomeBefore}</span>
                  </div>
                  <div className="bg-emerald-100 p-2 rounded-lg border border-emerald-300">
                    <span className="text-[10px] text-emerald-800 block font-semibold">Post KVK Intervention</span>
                    <span className="font-extrabold text-emerald-950">{story.annualIncomeAfter}</span>
                  </div>
                </div>

                <div className="text-[11px] text-stone-600 pt-1">
                  <strong className="text-stone-800">Field Impact:</strong> {story.impact}
                </div>
              </div>
            </div>

            <div className="p-3 bg-stone-100 border-t border-stone-200 text-center">
              <span className="text-[11px] font-bold text-emerald-800 flex items-center justify-center gap-1">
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
