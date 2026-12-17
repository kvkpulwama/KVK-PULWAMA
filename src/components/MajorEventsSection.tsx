import React, { useState } from 'react';
import { Calendar, MapPin, Users, X } from 'lucide-react';
import { MajorEventItem } from '../data/kvkData';
import { ViksitKrishiGraphic } from './InstitutionalLogos';
import { useKvkCms } from '../context/KvkCmsContext';

export const MajorEventsSection: React.FC = () => {
  const { majorEvents, siteConfig } = useKvkCms();
  const [selectedEvent, setSelectedEvent] = useState<MajorEventItem | null>(null);

  const orderedEvents = [...majorEvents].sort(
    (a, b) => (a.sortOrder ?? 999999) - (b.sortOrder ?? 999999)
  );

  return (
    <section
      id="major-events"
      className="w-full bg-gradient-to-b from-slate-50 via-emerald-50/40 to-sky-50/50 border-t border-slate-200/80 py-14 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-2.5 mb-10">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Major <span className="section-title">Events</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {siteConfig.narsStatement}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {orderedEvents.map((evt) => (
            <article
              key={evt.id}
              onClick={() => setSelectedEvent(evt)}
              className="glass-card p-3.5 hover:-translate-y-1.5 transition-all duration-300 flex flex-col cursor-pointer group"
            >
              <div className="w-full aspect-16/10 overflow-hidden bg-slate-100 rounded-xl border border-slate-200/60">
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

              <div className="pt-4 px-1.5 pb-1.5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold text-sky-600 mb-1">
                    {evt.date}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug mb-2">
                    {evt.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-3">
                    {evt.summary}
                  </p>
                </div>
                <div className="text-xs font-semibold text-emerald-600 group-hover:text-sky-600 transition-colors">
                  Read Full Report →
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Event Full Report Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-700 to-sky-700 text-white px-5 py-4 flex items-center justify-between">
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
              <div className="w-full aspect-16/9 overflow-hidden bg-slate-100 rounded-xl border border-slate-200">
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

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 border-b border-slate-200 pb-3">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{selectedEvent.date}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-600" />
                  <span>{selectedEvent.venue}</span>
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedEvent.fullReport}
              </p>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
                <Users className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Organised / Collaborating Agencies: </strong>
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
