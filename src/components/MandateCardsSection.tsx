import React from 'react';
import { Phone } from 'lucide-react';
import { KVK_ASSETS } from '../data/kvkData';
import { NavTabId } from './Navbar';

interface MandateCardsSectionProps {
  onNavigateTab: (tab: NavTabId) => void;
  onOpenAskExpert: () => void;
}

export const MandateCardsSection: React.FC<MandateCardsSectionProps> = ({
  onNavigateTab,
  onOpenAskExpert,
}) => {
  const cards = [
    {
      id: 'cfld',
      title: "CFLD's On Oilseed & Pulses",
      description:
        'Quality seed of improved varieties being provided to farmers during mega seed distribution cum awareness program under Cluster Front-line Demonstrations.',
      image: KVK_ASSETS.fieldDayFarmers,
      alt: 'Mega seed distribution cum awareness program under Cluster Front-Line Demonstrations',
      ctaLabel: 'Know More',
      onClick: () => onNavigateTab('custom-hiring'),
    },
    {
      id: 'field-days',
      title: 'Field Days',
      description:
        'Field days are organised at demonstration sites to provide the opportunities for other farmers to witness the benefits of demonstrated crop.',
      image: KVK_ASSETS.saffronKarewa,
      alt: 'Field day organized at KVK Pulwama demonstration site',
      ctaLabel: 'Know More',
      onClick: () => onNavigateTab('fld'),
    },
    {
      id: 'diagnostic',
      title: 'Diagnostic Visit',
      description:
        'Diagnostic visits to orchards and livestock units for redressal of different problems encountered by farming community.',
      image: KVK_ASSETS.orchardDiagnostic,
      alt: 'Orchard diagnostic visit by KVK Pulwama scientists',
      ctaLabel: 'Know More',
      onClick: onOpenAskExpert,
    },
    {
      id: 'agro-advisory',
      title: 'Agro Advisory Services',
      description:
        'Kissan Sarthi and Umang and informative and communication tech (ICT) based platform to support agriculture at local level with a national perspective.',
      image: KVK_ASSETS.appleMotherBlock,
      alt: 'Agro Advisory Services at KVK Pulwama orchard unit',
      ctaLabel: '1800-123-2175',
      isPhone: true,
      onClick: () => onNavigateTab('weather'),
    },
  ];

  return (
    <section className="w-full bg-white py-12 border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {cards.map((card) => (
            <div
              key={card.id}
              className="group flex flex-col justify-between bg-white border border-stone-200 hover:border-[#255234]/40 rounded-lg overflow-hidden text-center shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="w-full aspect-4/3 overflow-hidden bg-stone-100">
                  <img
                    src={card.image}
                    alt={card.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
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
                  onClick={card.onClick}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-[#255234] hover:bg-[#1b3c25] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  {card.isPhone && <Phone className="w-3.5 h-3.5 text-[#e6b355]" />}
                  <span>{card.ctaLabel}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
