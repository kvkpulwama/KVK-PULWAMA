import React, { useState } from 'react';
import {
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Award,
  Layers,
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { NavTabId } from './Navbar';
import { KVK_ASSETS } from '../data/kvkData';

interface ThrustAreasSectionProps {
  onNavigateTab?: (tab: NavTabId) => void;
  onOpenAskExpert?: () => void;
}

export const ThrustAreasSection: React.FC<ThrustAreasSectionProps> = ({ onNavigateTab, onOpenAskExpert }) => {
  const [activeArea, setActiveArea] = useState<number>(0);

  const thrustItems = [
    {
      id: 'saffron',
      title: 'GI-Tagged Kashmiri Saffron (Crocus sativus)',
      subtitle: 'Pampore Karewa Plateau · Pride of Pulwama',
      badge: 'Geographical Indication (GI)',
      image: KVK_ASSETS.saffronKarewa,
      description: 'District Pulwama is globally synonymous with Kashmiri Saffron (Kong/Zafran). KVK Pulwama spearheads scientific interventions under the National Saffron Mission (NSM) to restore corm health and boost stigma yields.',
      points: [
        'Selection of certified, disease-free mother corms weighing >10 grams.',
        'Pre-planting corm dip in Trichoderma viride or Carbendazim to combat Fusarium corm rot.',
        'Raised-bed configuration (width 1.5m, height 15cm) with micro-drainage channels to prevent water stagnation.',
        'Micro-sprinkler and drip-fertigation schedules during corm differentiation (August–October).',
        'Scientific post-harvest stigma detachment within 10–12 hours followed by solar tunnel drying to preserve crocin and safranal potency.'
      ],
      impactStat: 'Yield improved from 1.8 kg/ha to 5.2+ kg/ha in KVK demonstration plots',
    },
    {
      id: 'apple',
      title: 'High-Density Apple Orchards & Canopy Architecture',
      subtitle: 'Clonal Rootstocks M9 & MM106 · Modern Trellis',
      badge: 'Horticulture Mission',
      image: KVK_ASSETS.appleMotherBlock,
      description: 'Transitioning Pulwama orchardists from traditional 30-year seedling trees to dwarf, precocious High-Density Plantations yielding export-grade apples from the 2nd year.',
      points: [
        'Dwarf rootstocks (M9, Pajam, MM106) planted at intensive spacing (3.0m x 1.0m, ~3,333 trees/ha).',
        'Canopy training systems: Tall Spindle and Slender Spindle with 4-wire galvanized support trellis.',
        'Scientific spray schedule adhering strictly to SKUAST-K guidelines for Apple Scab and Alternaria blight.',
        'Dormant Horticultural Mineral Oil (HMO 2%) application for complete San Jose scale and mite eradication.',
        'Automated drip fertigation conserving 45% irrigation water in Karewa terrains.'
      ],
      impactStat: '90%+ Fruit graded A-Category with commercial returns within 24 months',
    },
    {
      id: 'almond',
      title: 'Almond & Walnut Nut-Crop Value Chains',
      subtitle: 'Karewa Slopes of Tral & Rajpora',
      badge: 'Temperate Nut Crops',
      image: KVK_ASSETS.orchardDiagnostic,
      description: 'Strengthening dryland almond orchards on undulating Karewas where irrigation is scarce, introducing high-yielding thin-shelled varieties and organic walnut processing.',
      points: [
        'Introduction of late-blooming almond varieties (Waris, Makhdoom, Nonpareil) to avoid spring frost damage.',
        'Micro-catchment rainwater harvesting in Karewa hillslopes.',
        'Grafting and top-working of wild walnuts with superior thin-shelled commercial selections.',
        'Organic biocontrol of walnut weevil and stem borer without chemical contamination.'
      ],
      impactStat: 'Frost-induced flower drop reduced by 60% with late-flowering selections',
    },
    {
      id: 'cereals',
      title: 'Cereal & Oilseed Intensive Crop Rotation',
      subtitle: 'Paddy (SR-4) — Yellow Sarson Farming Systems',
      badge: 'Food & Edible Oil Security',
      image: KVK_ASSETS.fieldDayFarmers,
      description: 'Maximizing valley land productivity by synchronizing high-yielding cold-tolerant paddy with quick-maturing mustard (Sarson) to ensure two bumper crops per year.',
      points: [
        'Popularization of Shalimar Rice-4 (SR-4) and Jhelum with high lodging resistance and blast tolerance.',
        'Timely sowing of Shalimar Sarson-2 immediately after paddy harvest to capture residual moisture.',
        'Zero-tillage / reduced tillage mustard sowing saving land preparation costs for farmers.',
        'Integrated Nutrient Management combining green manuring (dhaincha) with balanced NPK.'
      ],
      impactStat: 'Cropping intensity elevated to 200% with double cropping model',
    },
    {
      id: 'livestock',
      title: 'Dairy Herd Development & Coldwater Trout Farming',
      subtitle: 'Livestock Science & Mountain Fisheries',
      badge: 'Animal Science & ARYA',
      image: KVK_ASSETS.eventsSeminar,
      description: 'Supporting Pulwama rural households with crossbred dairy animal management, winter silage production, and tapping snow-fed stream tributaries in Tral/Aripal for commercial Rainbow Trout raceways.',
      points: [
        'Silage preparation from green maize and fodder sorghum in polythene silo pits for winter milk sustenance.',
        'Total Mixed Ration (TMR) formulation and calf vaccination schedules (FMD, Black Quarter).',
        'Scientific trout hatchery & raceway water quality management (dissolved oxygen >7 ppm).',
        'Promotion of backyard poultry (Kashmir Commercial Cross & Vanaraja) for rural women empowerment.'
      ],
      impactStat: 'Winter milk decline checked by 35% using low-cost silage technology',
    }
  ];

  const current = thrustItems[activeArea];

  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-800 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
              District Pulwama Agro-Ecological Focus
            </span>
            <span className="text-xs text-emerald-200">
              Technology Demonstrations
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>Thrust Areas &amp; Key Agro-Enterprises of Pulwama</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Tailored technological packages designed specifically for the unique Karewa soils, valleys, and micro-climates of District Pulwama.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-stone-100 border-b border-stone-200 p-2 overflow-x-auto flex gap-2 scrollbar-none">
        {thrustItems.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => setActiveArea(idx)}
            className={`px-3 py-2 text-xs font-bold whitespace-nowrap rounded-lg transition flex items-center gap-1.5 ${
              activeArea === idx
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'bg-white hover:bg-stone-200 text-stone-700 border border-stone-200'
            }`}
          >
            <span>{item.title.split('(')[0]}</span>
            {activeArea === idx && <CheckCircle className="w-3.5 h-3.5 text-amber-400" />}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Left Column: Image & Impact */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative rounded-xl overflow-hidden shadow-md aspect-4/3 border border-stone-200">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-1 text-xs font-extrabold bg-amber-400 text-stone-950 rounded-md shadow-xs uppercase">
                {current.badge}
              </span>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950">
            <strong className="block text-emerald-900 font-bold mb-0.5">Verified Field Impact:</strong>
            {current.impactStat}
          </div>
        </div>

        {/* Right Column: Detailed points */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
              {current.subtitle}
            </span>
            <h4 className="text-xl font-extrabold text-stone-900 mt-0.5">
              {current.title}
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
              {current.description}
            </p>
          </div>

          {/* Key Technology Points */}
          <div className="space-y-2">
            <strong className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
              KVK Pulwama Standard Technology Package:
            </strong>
            <div className="space-y-1.5 text-xs text-stone-700">
              {current.points.map((pt, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span className="leading-snug">{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('custom-hiring')}
                className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition shadow-xs"
              >
                View Planting Material for this Crop
              </button>
            )}
            {onOpenAskExpert && (
              <button
                onClick={onOpenAskExpert}
                className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-900 text-xs font-bold transition shadow-xs"
              >
                Ask Scientist about this Crop
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
