import React from 'react';
import { Award } from 'lucide-react';
import { useKvkCms } from '../context/KvkCmsContext';

export const LeadershipSection: React.FC = () => {
  const { leaders } = useKvkCms();

  return (
    <section className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />
      <div className="p-5 sm:p-7 border-b border-slate-200/80">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600">
          <Award className="w-4 h-4" />
          <span>Governance &amp; Direction</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold section-title mt-1">
          Institutional Leadership &amp; Governance
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl">
          Administrative and scientific leadership guiding Krishi Vigyan Kendra Pulwama under SKUAST-Kashmir &amp; ICAR-ATARI Zone-I.
        </p>
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-3 gap-5">
        {leaders.map((leader) => (
          <div
            key={leader.id}
            className="border border-slate-200/80 rounded-2xl p-5 bg-white/85 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-emerald-500/40 bg-gradient-to-br from-emerald-600 to-sky-600 text-white flex items-center justify-center shrink-0 font-display font-bold text-base shadow-xs">
                  {leader.photo ? (
                    <img
                      src={leader.photo}
                      alt={leader.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{leader.initials}</span>
                  )}
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {leader.name}
                  </h4>
                  <p className="text-xs font-semibold text-emerald-700">{leader.role}</p>
                </div>
              </div>
              <p className="text-[11px] font-medium text-slate-500">{leader.subtitle}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{leader.message}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
