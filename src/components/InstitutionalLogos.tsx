import React from 'react';

export const IcarKvkLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="flex items-center gap-3">
    <img
      src="/assets/aistudio/icar_logo_c9bdb7b9.png"
      alt="ICAR Logo"
      referrerPolicy="no-referrer"
      className={compact ? 'w-12 h-12 object-contain shrink-0' : 'w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0'}
    />

    <div className="leading-tight">
      <div className="font-display font-bold text-[#1f6b14] text-sm sm:text-base tracking-wide">
        KRISHI
      </div>
      <div className="font-display font-bold text-[#1f6b14] text-sm sm:text-lg tracking-wide -mt-0.5">
        VIGYAN KENDRA
      </div>
      <div className="text-[11px] sm:text-xs font-semibold text-[#2d7a1c]">
        Malangpora, Pulwama, J&amp;K
      </div>
    </div>
  </div>
);

export const SkuastKashmirLogo: React.FC = () => (
  <div className="flex items-center gap-3">
    <img
      src="/assets/aistudio/SKUASTK_LOGO_48850306.png"
      alt="SKUAST-Kashmir Official Logo"
      referrerPolicy="no-referrer"
      className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0"
    />
    <div className="leading-none text-left">
      <div className="text-xl sm:text-2xl font-extrabold text-stone-700 tracking-tight">
        SKUAST
      </div>
      <div className="text-sm sm:text-base font-medium text-stone-600 tracking-wide">
        Kashmir
      </div>
    </div>
  </div>
);

export const ViksitKrishiGraphic: React.FC = () => (
  <div className="w-full h-full bg-gradient-to-b from-stone-50 via-amber-50/40 to-emerald-50 flex flex-col justify-between p-4 border-b border-stone-200 select-none">
    <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-stone-600 uppercase tracking-wider">
      <span>ICAR</span>
      <span aria-hidden="true">·</span>
      <span>SKUAST-Kashmir</span>
      <span aria-hidden="true">·</span>
      <span>KVK Pulwama</span>
    </div>

    <div className="text-center space-y-1.5 my-auto">
      <h5 className="text-base sm:text-lg font-extrabold text-[#166534] tracking-tight leading-tight">
        VIKSIT KRISHI SANKALP ABHIYAN
      </h5>
      <p className="text-xs font-bold text-[#c2410c] tabular-nums">
        29 May – 12 June 2025
      </p>
      <p className="text-[11px] font-semibold text-stone-700 leading-snug">
        700+ Districts · 2,000+ Scientific Teams · 1.5 Crore+ Direct Farmers Reach
      </p>
      <p className="text-[10px] text-stone-600">
        Awareness Creation on Improved Agricultural Practices &amp; Farmer Feedback
      </p>
    </div>

    <div className="bg-[#1b5e20] text-amber-300 text-center py-1.5 px-2 rounded text-[10px] font-bold tracking-wide">
      Organised Jointly By: KVK Pulwama &amp; Agriculture Production Deptt.
    </div>
  </div>
);
