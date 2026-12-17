import React from 'react';
import { Compass, CheckCircle, Landmark } from 'lucide-react';
import { useKvkCms } from '../context/KvkCmsContext';

export const AboutSection: React.FC = () => {
  const { siteConfig, infoCards } = useKvkCms();
  const mandates = infoCards.filter((c) => c.section === 'about-mandate');
  const facilities = infoCards.filter((c) => c.section === 'about-facility');

  return (
    <div className="w-full glass-card overflow-hidden space-y-6">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />

      {/* Header */}
      <div className="px-5 sm:px-7 pt-2 pb-4 border-b border-slate-200/80">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-emerald-600">
            Institutional Profile
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-slate-500 font-medium">
            Est. 1983 at Malangpora
          </span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold section-title mt-1">
          About Krishi Vigyan Kendra Pulwama
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
          {siteConfig.aboutHeaderDesc}
        </p>
      </div>

      {/* History and Location Grid */}
      <div className="px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Historical Background & Mandate */}
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-2.5">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-emerald-600" />
              <span>Genesis &amp; Historical Background</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {siteConfig.aboutGenesis}
            </p>
            {siteConfig.aboutSecondPara && (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {siteConfig.aboutSecondPara}
              </p>
            )}
          </div>

          <div className="p-4 sm:p-5 bg-emerald-50/70 rounded-2xl border border-emerald-200/70 space-y-2.5">
            <h5 className="text-xs font-bold text-emerald-900 uppercase tracking-wide">
              Key Strategic Mandates (ICAR):
            </h5>
            <ul className="space-y-2 text-xs text-slate-700">
              {mandates.map((m) => (
                <li key={m.id} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">{m.title}:</strong> {m.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: District Agro-Climatic Profile */}
        <div className="lg:col-span-5 bg-white/80 p-5 rounded-2xl border border-slate-200/80 space-y-4 shadow-xs">
          <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Compass className="w-5 h-5 text-sky-600" />
            <span>District Pulwama Agro-Climatic Profile</span>
          </h4>

          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="flex justify-between gap-2 py-1.5 border-b border-slate-200/80">
              <span className="font-medium text-slate-500">Agro-Climatic Zone:</span>
              <span className="font-semibold text-slate-900 text-right">{siteConfig.agroClimaticZone}</span>
            </div>

            <div className="flex justify-between gap-2 py-1.5 border-b border-slate-200/80">
              <span className="font-medium text-slate-500">Geographical Area:</span>
              <span className="font-semibold text-slate-900 tabular-nums">{siteConfig.districtArea}</span>
            </div>

            <div className="flex justify-between gap-2 py-1.5 border-b border-slate-200/80">
              <span className="font-medium text-slate-500">Altitude:</span>
              <span className="font-semibold text-slate-900 tabular-nums">{siteConfig.districtAltitude}</span>
            </div>

            <div className="flex justify-between gap-2 py-1.5 border-b border-slate-200/80">
              <span className="font-medium text-slate-500">Annual Rainfall:</span>
              <span className="font-semibold text-slate-900 tabular-nums">{siteConfig.districtRainfall}</span>
            </div>

            <div className="flex justify-between gap-2 py-1.5 border-b border-slate-200/80">
              <span className="font-medium text-slate-500">Dominant Soils:</span>
              <span className="font-semibold text-slate-900 text-right">{siteConfig.districtSoils}</span>
            </div>

            <div className="pt-1.5">
              <span className="font-medium text-slate-500 block mb-1.5">
                Key Agricultural &amp; Horticultural Crops:
              </span>
              <p className="text-slate-700 font-medium leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                {siteConfig.districtCrops}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Campus Infrastructure Highlights */}
      <div className="px-5 sm:px-7 pb-7 space-y-3.5">
        <h4 className="text-base font-bold text-slate-900 border-t border-slate-200/80 pt-5">
          Campus Infrastructure &amp; Instructional Facilities at Malangpora
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
          {facilities.map((fac) => (
            <div
              key={fac.id}
              className="p-4 rounded-xl border border-slate-200/80 bg-white/80 hover:border-emerald-300 transition-colors space-y-1.5"
            >
              <span className="font-bold text-emerald-700 block text-xs">{fac.title}</span>
              <p className="text-slate-600 leading-relaxed">{fac.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
