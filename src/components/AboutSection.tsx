import React from 'react';
import {
  Building2,
  MapPin,
  Compass,
  Award,
  CheckCircle,
  Landmark,
  ShieldCheck,
  Globe2,
  Calendar
} from 'lucide-react';
import { KVK_INFO } from '../data/kvkData';
import { useKvkCms } from '../context/KvkCmsContext';

export const AboutSection: React.FC = () => {
  const { siteConfig } = useKvkCms();
  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden space-y-6">
      {/* Header */}
      <div className="bg-emerald-950 text-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
            Institutional Profile
          </span>
          <span className="text-xs text-emerald-300">
            Est. 1983 at Malangpora
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
          About Krishi Vigyan Kendra Pulwama
        </h3>
        <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-3xl leading-relaxed">
          The Krishi Vigyan Kendra (Farm Science Centre) Pulwama is a premier agricultural institution functioning under the administrative control of Directorate of Extension, Sher-e-Kashmir University of Agricultural Sciences and Technology of Kashmir (SKUAST-K), fully sponsored by the Indian Council of Agricultural Research (ICAR), Government of India through ATARI Zone-I, Ludhiana.
        </p>
      </div>

      {/* History and Location Grid */}
      <div className="px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Historical Background & Mandate */}
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-2">
            <h4 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-emerald-700" />
              <span>Genesis &amp; Historical Background</span>
            </h4>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {siteConfig.aboutGenesis}
            </p>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              KVK Pulwama acts as a two-way institutional bridge between SKUAST-K agricultural scientists and progressive cultivators, testing cutting-edge research under local Karewa and valley agro-ecologies while relaying grassroot farming challenges back to the university research system.
            </p>
          </div>

          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2">
            <h5 className="text-xs font-bold text-emerald-950 uppercase tracking-wide">
              Key Strategic Mandates (ICAR):
            </h5>
            <ul className="space-y-1.5 text-xs text-stone-700">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Technology Assessment &amp; Refinement:</strong> Conducting on-farm testing (OFT) to gauge location-specificity of agricultural technologies across local farming systems.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Frontline Demonstrations (FLD):</strong> Establishing field-scale demonstrations of high-yielding crop varieties and horticultural practices to show production potential.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Capacity Development:</strong> Imparting vocational training to practicing farmers, rural youth, and grassroots extension officers in modern farm enterprises.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Seed &amp; Planting Material Production:</strong> Supplying pure foundation seeds, disease-free saffron corms, clonal apple rootstocks, and bio-fertilizers.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: District Agro-Climatic Profile */}
        <div className="lg:col-span-5 bg-stone-50 p-5 rounded-xl border border-stone-200 space-y-4">
          <h4 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-700" />
            <span>District Pulwama Agro-Climatic Profile</span>
          </h4>

          <div className="space-y-2.5 text-xs text-stone-700">
            <div className="flex justify-between py-1 border-b border-stone-200">
              <span className="font-semibold text-stone-500">Agro-Climatic Zone:</span>
              <span className="font-bold text-stone-900 text-right">{KVK_INFO.districtProfile.agroClimaticZone}</span>
            </div>

            <div className="flex justify-between py-1 border-b border-stone-200">
              <span className="font-semibold text-stone-500">Geographical Area:</span>
              <span className="font-bold text-stone-900">{KVK_INFO.districtProfile.area}</span>
            </div>

            <div className="flex justify-between py-1 border-b border-stone-200">
              <span className="font-semibold text-stone-500">Altitude:</span>
              <span className="font-bold text-stone-900">{KVK_INFO.districtProfile.altitude}</span>
            </div>

            <div className="flex justify-between py-1 border-b border-stone-200">
              <span className="font-semibold text-stone-500">Annual Rainfall:</span>
              <span className="font-bold text-stone-900">{KVK_INFO.districtProfile.rainfall}</span>
            </div>

            <div className="flex justify-between py-1 border-b border-stone-200">
              <span className="font-semibold text-stone-500">Dominant Soils:</span>
              <span className="font-bold text-stone-900 text-right">{KVK_INFO.districtProfile.soilTypes}</span>
            </div>

            <div className="pt-2">
              <span className="font-semibold text-stone-500 block mb-1">Key Agricultural &amp; Horticultural Crops:</span>
              <p className="text-stone-800 font-medium leading-relaxed bg-white p-2.5 rounded border border-stone-200">
                {KVK_INFO.districtProfile.majorCrops}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Campus Infrastructure Highlights */}
      <div className="px-4 sm:px-6 pb-6 space-y-3">
        <h4 className="text-base font-extrabold text-stone-900 border-t border-stone-200 pt-5">
          Campus Infrastructure &amp; Instructional Facilities at Malangpora
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 space-y-1">
            <span className="font-bold text-emerald-900 block text-xs">Instructional Farm (40 Acres)</span>
            <p className="text-stone-600">Demonstration blocks for High-Density Apple, Shalimar Rice seed multiplication, Saffron germplasm nursery, and fodder plots.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 space-y-1">
            <span className="font-bold text-emerald-900 block text-xs">Soil, Water &amp; Plant Testing Lab</span>
            <p className="text-stone-600">Equipped with spectrophotometers, flame photometers, and analytical balances for instant Soil Health Card generation.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 space-y-1">
            <span className="font-bold text-emerald-900 block text-xs">Modern Farmer Hostel</span>
            <p className="text-stone-600">Residential lodging and dining facilities accommodating 35 trainees during intensive vocational skill programs.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 space-y-1">
            <span className="font-bold text-emerald-900 block text-xs">Apiary &amp; Mushroom Units</span>
            <p className="text-stone-600">Commercial 25-hive demonstration apiary and climate-controlled mushroom cropping chamber for round-the-year training.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
