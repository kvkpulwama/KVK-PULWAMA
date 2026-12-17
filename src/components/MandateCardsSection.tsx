import React, { useState } from 'react';
import { Phone, Sprout } from 'lucide-react';
import { NavTabId } from './Navbar';
import { useKvkCms } from '../context/KvkCmsContext';

interface MandateCardsSectionProps {
  onNavigateTab: (tab: NavTabId) => void;
  onOpenAskExpert: () => void;
}

export const MandateCardsSection: React.FC<MandateCardsSectionProps> = ({
  onNavigateTab,
  onOpenAskExpert,
}) => {
  const { frontCards } = useKvkCms();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  if (frontCards.length === 0) return null;

  return (
    <section className="w-full bg-white py-14 border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Field Mandates &amp; <span className="section-title">Extension Services</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Direct field-to-farmer advisory programs, orchard diagnostic visits, and cluster demonstrations across District Pulwama.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {frontCards.map((card) => {
            const hasValidImage = Boolean(card.image && !failedImages[card.id]);
            const handleAction = () => {
              if (card.actionType === 'ask-expert') {
                onOpenAskExpert();
              } else {
                const target = (card.targetTab || 'about') as NavTabId;
                onNavigateTab(target);
              }
            };

            return (
              <div
                key={card.id}
                className="glass-card group flex flex-col justify-between p-4 text-center hover:-translate-y-1.5 transition-all duration-300"
              >
                <div>
                  <div className="w-full aspect-4/3 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-50 to-sky-50 border border-slate-200/70">
                    {hasValidImage ? (
                      <img
                        src={card.image}
                        alt={card.alt || card.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-emerald-700/80 gap-2">
                        <Sprout className="w-8 h-8 text-emerald-600" />
                        <span className="text-[11px] font-semibold px-3">{card.title}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 px-1 pb-2">
                    <h3 className="text-base font-bold text-emerald-700 leading-snug mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 pb-1 flex justify-center">
                  <button
                    type="button"
                    onClick={handleAction}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 hover:opacity-95 text-white text-xs sm:text-[13px] font-semibold shadow-sm shadow-emerald-600/20 transition-all whitespace-nowrap shrink-0 tabular-nums"
                  >
                    {card.isPhone && <Phone className="w-3.5 h-3.5 text-white" />}
                    <span>{card.ctaLabel || 'Know More'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
