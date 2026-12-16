import React, { useState } from 'react';
import { Calendar, MapPin, Users, X } from 'lucide-react';
import { MajorEventItem } from '../data/kvkData';
import { ViksitKrishiGraphic } from './InstitutionalLogos';
import { useKvkCms } from '../context/KvkCmsContext';

export const MajorEventsSection: React.FC = () => {
  const { majorEvents, siteConfig } = useKvkCms();
  const [selectedEvent, setSelectedEvent] = useState<MajorEventItem | null>(null);

  return (
    <section id="major-events" className="w-full bg-[#255234] py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Major <span className="text-[#e6b355]">Events</span>
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
            {siteConfig.narsStatement}
          </p>
        </div>

        {/* 3-Column Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {majorEvents.map((evt) => (
            <article
              key={evt.id}
              onClick={() => setSelectedEvent(evt)}
              className="bg-white rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group"
            >
              <div className="p-2 pb-0">
                <div className="w-full aspect-16/10 overflow-hidden bg-stone-100 rounded-sm">
                  {evt.customGraphic === 'viksit-krishi' ? (
                    <ViksitKrishiGraphic />
                  ) : (
                    <img
                      src={evt.image}
                      alt={evt.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#8c5d22] mb-1">
                    {evt.date}
                  </div>
                  <h3 className="text-base font-bold text-[#255234] group-hover:text-[#173621] transition-colors leading-snug mb-2">
                    {evt.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed line-clamp-3">
                    {evt.summary}
                  </p>
                </div>
                <div className="text-xs font-bold text-[#255234] group-hover:text-[#8c5d22] transition-colors">
                  Read Full Report →
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Event Full Report Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75">
          <div className="bg-white max-w-2xl w-full rounded-lg shadow-xl border border-stone-200 overflow-hidden">
            <div className="bg-[#255234] text-white px-5 py-4 flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-bold pr-4">{selectedEvent.title}</h3>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="p-1 text-white/90 hover:text-white shrink-0"
                aria-label="Close event report"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="w-full aspect-16/9 overflow-hidden bg-stone-100 rounded-sm border border-stone-200">
                {selectedEvent.customGraphic === 'viksit-krishi' ? (
                  <ViksitKrishiGraphic />
                ) : (
                  <img
                    src={selectedEvent.image}
                    alt={selectedEvent.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 border-b border-stone-200 pb-3">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#4e8f17]" />
                  <span>{selectedEvent.date}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#4e8f17]" />
                  <span>{selectedEvent.venue}</span>
                </span>
              </div>

              <p className="text-sm text-stone-700 leading-relaxed">
                {selectedEvent.fullReport}
              </p>

              <div className="bg-stone-50 p-3.5 rounded border border-stone-200 text-xs text-stone-700 flex items-start gap-2">
                <Users className="w-4 h-4 text-[#4e8f17] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-900">Organised / Collaborating Agencies: </strong>
                  {selectedEvent.collaborators}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
