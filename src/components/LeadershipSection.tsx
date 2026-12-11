import React from 'react';
import { Award } from 'lucide-react';
import { KVK_ASSETS } from '../data/kvkData';

export const LeadershipSection: React.FC = () => {
  const leaders = [
    {
      name: 'Prof. Nazir Ahmad Ganai',
      role: "Hon'ble Vice Chancellor, SKUAST-Kashmir",
      subtitle: 'Patron & Chief Institutional Head · Shalimar, Srinagar',
      message:
        'Steering SKUAST-Kashmir towards technology-led mountain agriculture, high-density horticulture, and GI saffron rejuvenation across Kashmir Valley.',
      initials: 'NG',
    },
    {
      name: 'Director of Extension, SKUAST-K',
      role: 'Directorate of Extension Education',
      subtitle: 'Administrative & Technical Oversight · Zone-I KVKs',
      message:
        'Coordinating frontline demonstrations, on-farm trials, and district KVK capacity building programs across all districts of Kashmir.',
      initials: 'DE',
    },
    {
      name: 'Dr. Javaid Ahmad Mugloo',
      role: 'Professor & Head / Programme Coordinator',
      subtitle: 'Krishi Vigyan Kendra Pulwama · Malangpora Campus',
      message:
        'Leading KVK Pulwama’s multi-disciplinary team in technology assessment, soil diagnostics, saffron mission demos, and farmer entrepreneurship.',
      photo: KVK_ASSETS.headKvkMessage,
      initials: 'JM',
    },
  ];

  return (
    <section className="w-full bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
      <div className="bg-[#255234] text-white p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
          <Award className="w-5 h-5 text-[#e6b355]" />
          <span>Institutional Leadership &amp; Governance</span>
        </h3>
        <p className="text-xs sm:text-sm text-emerald-100 mt-1">
          Administrative and scientific leadership guiding Krishi Vigyan Kendra Pulwama under SKUAST-Kashmir &amp; ICAR-ATARI Zone-I.
        </p>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        {leaders.map((leader) => (
          <div
            key={leader.name}
            className="border border-stone-200 rounded-lg p-5 bg-[#f8f4eb]/60 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#255234] bg-[#255234] text-white flex items-center justify-center shrink-0 font-display font-bold text-base">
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
                  <h4 className="text-sm sm:text-base font-bold text-stone-900 leading-snug">
                    {leader.name}
                  </h4>
                  <p className="text-xs font-semibold text-[#255234]">{leader.role}</p>
                </div>
              </div>
              <p className="text-[11px] font-medium text-stone-500">{leader.subtitle}</p>
              <p className="text-xs text-stone-700 leading-relaxed">{leader.message}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
