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
    <section className="w-full bg-white py-12 border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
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
                className="group flex flex-col justify-between bg-white border border-stone-200 hover:border-[#255234]/40 rounded-lg overflow-hidden text-center shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="w-full aspect-4/3 overflow-hidden bg-[#1b3c25]">
                    {hasValidImage ? (
                      <img
                        src={card.image}
                        alt={card.alt || card.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                        }
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-emerald-100/80 gap-2">
                        <Sprout className="w-8 h-8 text-[#e6b355]" />
                        <span className="text-[11px] font-semibold px-3">{card.title}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 pb-2">
                    <h3 className="text-base font-bold text-[#255234] leading-snug mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-5 pt-3 flex justify-center">
                  <button
                    type="button"
                    onClick={handleAction}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-[#255234] hover:bg-[#1b3c25] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    {card.isPhone && <Phone className="w-3.5 h-3.5 text-[#e6b355]" />}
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
