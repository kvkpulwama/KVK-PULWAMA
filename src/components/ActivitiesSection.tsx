import React, { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  TrendingUp,
  FileCheck,
  Users2,
  Compass,
  Award,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { KVK_INFO } from '../data/kvkData';

interface ActivitiesSectionProps {
  initialMandate?: 'oft' | 'fld' | 'training' | 'extension' | 'flagship';
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({ initialMandate = 'oft' }) => {
  const [activeMandate, setActiveMandate] = useState<'oft' | 'fld' | 'training' | 'extension' | 'flagship'>(initialMandate);

  React.useEffect(() => {
    setActiveMandate(initialMandate);
  }, [initialMandate]);

  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-800 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
              Core ICAR &amp; SKUAST-K Mandate
            </span>
            <span className="text-xs text-emerald-200">
              Technology Assessment &amp; Demonstration
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-amber-400" />
            <span>KVK Pulwama Mandates &amp; Extension Activities</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Systematic technology refinement, frontline field demonstrations, and farmer capacity development.
          </p>
        </div>

        {/* Mandate Tabs */}
        <div className="flex flex-wrap gap-1 bg-emerald-950/70 p-1 rounded-lg border border-emerald-700">
          <button
            onClick={() => setActiveMandate('oft')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition ${
              activeMandate === 'oft' ? 'bg-amber-400 text-stone-950 font-black' : 'text-emerald-100 hover:text-white'
            }`}
          >
            On-Farm Testing (OFT)
          </button>
          <button
            onClick={() => setActiveMandate('fld')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition ${
              activeMandate === 'fld' ? 'bg-amber-400 text-stone-950 font-black' : 'text-emerald-100 hover:text-white'
            }`}
          >
            Frontline Demos (FLD)
          </button>
          <button
            onClick={() => setActiveMandate('training')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition ${
              activeMandate === 'training' ? 'bg-amber-400 text-stone-950 font-black' : 'text-emerald-100 hover:text-white'
            }`}
          >
            Capacity Building
          </button>
          <button
            onClick={() => setActiveMandate('extension')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition ${
              activeMandate === 'extension' ? 'bg-amber-400 text-stone-950 font-black' : 'text-emerald-100 hover:text-white'
            }`}
          >
            Extension &amp; Melas
          </button>
          <button
            onClick={() => setActiveMandate('flagship')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition ${
              activeMandate === 'flagship' ? 'bg-amber-400 text-stone-950 font-black' : 'text-emerald-100 hover:text-white'
            }`}
          >
            Flagship Missions
          </button>
        </div>
      </div>

      {/* Content based on Active Mandate */}
      <div className="p-4 sm:p-6 space-y-6">
        
        {/* OFT Tab */}
        {activeMandate === 'oft' && (
          <div className="space-y-4">
            <div className="border-b border-stone-200 pb-3">
              <h4 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-emerald-700" />
                <span>On-Farm Testing (OFT) — Technology Assessment &amp; Refinement</span>
              </h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                OFTs are conducted directly on representative farmer fields across Pulwama's diverse micro-ecological zones (Karewas, alluvial plains, foothills of Tral) to evaluate the location-specificity and economic viability of university-generated technologies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded">
                  Horticulture OFT
                </span>
                <h5 className="text-sm font-bold text-stone-900">
                  Assessment of Micro-Sprinkler vs. Drip Irrigation in Saffron
                </h5>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Testing water distribution efficiency and corm rot incidence under varied sprinkler spacings in Pampore Karewas.
                </p>
                <div className="text-[11px] font-semibold text-emerald-800 pt-1">
                  Result: Drip irrigation reduced corm rot by 38% while improving flower yield by 24%.
                </div>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded">
                  Plant Protection OFT
                </span>
                <h5 className="text-sm font-bold text-stone-900">
                  Bio-Rational Management of Two-Spotted Spider Mite in Apple
                </h5>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Evaluating efficacy of predatory phytoseiid mites combined with potassium soap sprays versus conventional chemical acaricides.
                </p>
                <div className="text-[11px] font-semibold text-emerald-800 pt-1">
                  Result: Maintained mite density below economic threshold without killing natural pollinator bees.
                </div>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded">
                  Agronomy OFT
                </span>
                <h5 className="text-sm font-bold text-stone-900">
                  Zero-Tillage Mustard Sowing after Short Duration Paddy
                </h5>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Assessing establishment and seed yield of Shalimar Sarson-2 under zero-tillage in paddy stubbles to save diesel and time.
                </p>
                <div className="text-[11px] font-semibold text-emerald-800 pt-1">
                  Result: Saved ₹ 4,500/ha in tillage cost with statistically equivalent seed yield.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FLD Tab */}
        {activeMandate === 'fld' && (
          <div className="space-y-4">
            <div className="border-b border-stone-200 pb-3">
              <h4 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-700" />
                <span>Frontline Demonstrations (FLD) — Showcasing Production Potential</span>
              </h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                FLDs are organized under close scientific supervision on farmers' own holdings to demonstrate superior yield advantages, input savings, and cost-benefit ratios of proven technologies over conventional local practices.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-stone-100 text-stone-800 font-bold uppercase text-[11px] border-b border-stone-200">
                  <tr>
                    <th className="py-2.5 px-3">Crop / Enterprise</th>
                    <th className="py-2.5 px-3">Demonstrated Technology</th>
                    <th className="py-2.5 px-3">Farmers / Area Covered</th>
                    <th className="py-2.5 px-3">Demo Yield</th>
                    <th className="py-2.5 px-3">Local Check Yield</th>
                    <th className="py-2.5 px-3">% Increase</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-800">
                  <tr className="hover:bg-emerald-50/50">
                    <td className="py-2.5 px-3 font-bold">Kashmiri Saffron</td>
                    <td className="py-2.5 px-3">10g graded corms + Trichoderma dip + Raised beds</td>
                    <td className="py-2.5 px-3">85 farmers (20 ha)</td>
                    <td className="py-2.5 px-3 font-bold text-emerald-800">5.40 kg/ha</td>
                    <td className="py-2.5 px-3 text-stone-500">2.15 kg/ha</td>
                    <td className="py-2.5 px-3 font-extrabold text-emerald-700">+ 151%</td>
                  </tr>
                  <tr className="hover:bg-emerald-50/50">
                    <td className="py-2.5 px-3 font-bold">Apple (High Density)</td>
                    <td className="py-2.5 px-3">Gala on M9 with drip-fertigation &amp; 4-wire trellis</td>
                    <td className="py-2.5 px-3">42 orchardists (15 ha)</td>
                    <td className="py-2.5 px-3 font-bold text-emerald-800">28.5 tonnes/ha</td>
                    <td className="py-2.5 px-3 text-stone-500">11.0 tonnes/ha</td>
                    <td className="py-2.5 px-3 font-extrabold text-emerald-700">+ 159%</td>
                  </tr>
                  <tr className="hover:bg-emerald-50/50">
                    <td className="py-2.5 px-3 font-bold">Paddy / Rice</td>
                    <td className="py-2.5 px-3">High-yielding variety Shalimar Rice-4 (SR-4)</td>
                    <td className="py-2.5 px-3">120 farmers (40 ha)</td>
                    <td className="py-2.5 px-3 font-bold text-emerald-800">72.0 q/ha</td>
                    <td className="py-2.5 px-3 text-stone-500">52.5 q/ha</td>
                    <td className="py-2.5 px-3 font-extrabold text-emerald-700">+ 37.1%</td>
                  </tr>
                  <tr className="hover:bg-emerald-50/50">
                    <td className="py-2.5 px-3 font-bold">Yellow Sarson</td>
                    <td className="py-2.5 px-3">Shalimar Sarson-2 + Balanced Sulphur application</td>
                    <td className="py-2.5 px-3">95 farmers (35 ha)</td>
                    <td className="py-2.5 px-3 font-bold text-emerald-800">14.8 q/ha</td>
                    <td className="py-2.5 px-3 text-stone-500">9.5 q/ha</td>
                    <td className="py-2.5 px-3 font-extrabold text-emerald-700">+ 55.7%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Capacity Building Tab */}
        {activeMandate === 'training' && (
          <div className="space-y-4">
            <div className="border-b border-stone-200 pb-3">
              <h4 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
                <Users2 className="w-5 h-5 text-emerald-700" />
                <span>Capacity Building &amp; Skill Development Programmes</span>
              </h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                KVK Pulwama organizes on-campus and off-campus vocational courses for practicing farmers, farm women, and rural youth, providing practical skill orientation in high-income agro-enterprises.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-center">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                <span className="text-2xl font-black text-emerald-900">48,500+</span>
                <p className="text-xs font-bold text-emerald-800 mt-1">Farmers &amp; Farm Women Trained</p>
                <p className="text-[11px] text-stone-500 mt-0.5">Across 94 villages of District Pulwama</p>
              </div>

              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                <span className="text-2xl font-black text-blue-900">1,420+</span>
                <p className="text-xs font-bold text-blue-800 mt-1">Rural Youths Trained under ARYA</p>
                <p className="text-[11px] text-stone-500 mt-0.5">Apiculture, nursery grafting &amp; mushrooms</p>
              </div>

              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <span className="text-2xl font-black text-amber-900">85+</span>
                <p className="text-xs font-bold text-amber-800 mt-1">Women SHGs Established</p>
                <p className="text-[11px] text-stone-500 mt-0.5">Mushroom spawn &amp; organic processing</p>
              </div>

              <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                <span className="text-2xl font-black text-purple-900">2,600+</span>
                <p className="text-xs font-bold text-purple-800 mt-1">Extension Officers Refreshed</p>
                <p className="text-[11px] text-stone-500 mt-0.5">Department of Agriculture &amp; Horticulture</p>
              </div>
            </div>
          </div>
        )}

        {/* Extension Tab */}
        {activeMandate === 'extension' && (
          <div className="space-y-4">
            <div className="border-b border-stone-200 pb-3">
              <h4 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-700" />
                <span>Frontline Extension Activities, Kisan Melas &amp; Diagnostic Visits</span>
              </h4>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Direct engagement through mass contact programs, diagnostic plant clinics, radio talks on AIR Srinagar, and annual district agricultural exhibitions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-stone-700">
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <strong className="text-sm font-bold text-stone-900 block">Annual District Kisan Mela</strong>
                <p>
                  Held at the KVK Malangpora campus featuring exhibition stalls from SKUAST-K research divisions, live machinery demonstrations, seed sale counters, and farmer-scientist direct interface.
                </p>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <strong className="text-sm font-bold text-stone-900 block">Diagnostic Team Visits</strong>
                <p>
                  Multi-disciplinary scientist squads (Horticulture, Entomology, Soil Science) dispatched immediately upon report of pest outbreaks, blossom blights, or unexpected crop stress.
                </p>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <strong className="text-sm font-bold text-stone-900 block">ICT &amp; Agro-Advisory Broadcasts</strong>
                <p>
                  Bi-weekly text SMS alerts sent to 25,000+ registered farmers under mKisan portal, alongside television programs on DD Kashir and Doordarshan Kisan.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Flagship Missions Tab */}
        {activeMandate === 'flagship' && (
          <div className="space-y-4">
            <div className="border-b border-stone-200 pb-3">
              <h4 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-700" />
                <span>Special Flagship Schemes &amp; Projects</span>
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/60 space-y-1.5">
                <span className="font-extrabold text-emerald-900 text-sm block">1. National Saffron Mission (NSM)</span>
                <p className="text-stone-700 leading-relaxed">
                  Revitalizing the historic saffron heritage of Pampore through soil rejuvenation, certified corm distribution, micro-irrigation networks, and post-harvest testing at India International Kashmir Saffron Trading Centre (IIKSTC) Dussu.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/60 space-y-1.5">
                <span className="font-extrabold text-amber-950 text-sm block">2. ARYA (Attracting and Retaining Youth in Agriculture)</span>
                <p className="text-stone-700 leading-relaxed">
                  Incubating rural entrepreneurship in District Pulwama through commercial apiaries, nursery propagation of clonal rootstocks, and protected vegetable nurseries so educated youth establish viable agri-enterprises.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/60 space-y-1.5">
                <span className="font-extrabold text-blue-950 text-sm block">3. Soil Health Card Scheme (Government of India)</span>
                <p className="text-stone-700 leading-relaxed">
                  Equipping every landowner in Pulwama with tailored 12-parameter soil health cards, mapping nutrient deficiencies and curtailing unscientific over-application of synthetic fertilizers.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/60 space-y-1.5">
                <span className="font-extrabold text-purple-950 text-sm block">4. Tribal Sub-Plan (TSP) &amp; SCSP Interventions</span>
                <p className="text-stone-700 leading-relaxed">
                  Supplying high-yield vegetable kits, fruit saplings, spray machinery, and specialized livestock support to Gujjar, Bakarwal, and marginalized farming communities in remote hilly reaches of Tral and Rajpora.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
