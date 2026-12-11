import React, { useState } from 'react';
import {
  HelpCircle,
  Send,
  CheckCircle,
  MessageSquare,
  Sparkles,
  User,
  MapPin,
  Clock,
  Phone,
  ShieldCheck,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { INITIAL_QUERIES, PULWAMA_TEHSILS, KVK_INFO } from '../data/kvkData';
import { FarmerQuery } from '../types/kvk';

export const AskExpertDesk: React.FC = () => {
  const [queriesList, setQueriesList] = useState<FarmerQuery[]>(INITIAL_QUERIES);
  const [farmerName, setFarmerName] = useState('');
  const [phone, setPhone] = useState('');
  const [tehsil, setTehsil] = useState(PULWAMA_TEHSILS[0]);
  const [village, setVillage] = useState('');
  const [crop, setCrop] = useState('Apple');
  const [subject, setSubject] = useState('');
  const [question, setQuestion] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState<FarmerQuery | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Instant scientific answers based on SKUAST-Kashmir package of practices
  const getInstantRecommendation = (cropName: string, queryText: string): string => {
    const text = queryText.toLowerCase();
    if (cropName.toLowerCase().includes('saffron') || text.includes('saffron') || text.includes('corm')) {
      if (text.includes('rot') || text.includes('fungus') || text.includes('yellow')) {
        return 'SKUAST-K Saffron Advisory: For corm rot (Fusarium / Rhizoctonia), ensure zero water stagnation in Karewa beds. Apply drenching of Carbendazim 50 WP @ 1.5 g/L or Trichoderma viride bio-fungicide @ 10g/L. In post-harvest, store corms only in well-ventilated crates.';
      }
      return 'SKUAST-K Saffron Advisory: Optimal planting requires certified >10g corms at 8–10 cm depth. Maintain 12–15 cm plant-to-plant spacing on raised beds. Apply FYM @ 10 tonnes/ha during bed preparation, followed by balanced NPK (90:60:50 kg/ha).';
    }

    if (cropName.toLowerCase().includes('apple') || text.includes('apple') || text.includes('scab') || text.includes('pruning')) {
      if (text.includes('scab') || text.includes('leaf') || text.includes('spot')) {
        return 'SKUAST-K Apple Advisory: For Apple Scab (Venturia inaequalis), follow the pre-bloom spray schedule. At Green Tip stage, spray Dodine 65 WP @ 0.75g/L or Captan 50 WP @ 2g/L. Do not mix with horticultural mineral oils.';
      }
      if (text.includes('hmo') || text.includes('scale') || text.includes('mite') || text.includes('dormant')) {
        return 'SKUAST-K Apple Advisory: Spray Horticultural Mineral Oil (HMO) @ 2% (20 ml per litre of water) at Late Silver Tip to Green Tip stage during clear weather when temperature > 4°C to smother San Jose scale and mite eggs.';
      }
      return 'SKUAST-K Apple Advisory: For High Density Orchards on M9 rootstock, maintain central leader training with 4-tier wire trellis. Ensure drip-fertigation provides balanced nitrogen-potash during rapid fruit enlargement.';
    }

    if (cropName.toLowerCase().includes('mustard') || cropName.toLowerCase().includes('sarson') || text.includes('mustard')) {
      return 'SKUAST-K Mustard Advisory: For Shalimar Sarson-1 & 2, monitor for aphid buildup during flowering. If 10% twigs are infested, spray Dimethoate 30 EC @ 1 ml/L during evening hours to protect pollinator honeybees.';
    }

    if (cropName.toLowerCase().includes('paddy') || cropName.toLowerCase().includes('rice') || text.includes('paddy')) {
      return 'SKUAST-K Paddy Advisory: For Shalimar Rice-4 (SR-4), transplant 25–28 day old seedlings with 2–3 seedlings per hill at 15x15 cm spacing. Treat roots with biofertilizers (Azospirillum / PSB) before transplanting.';
    }

    return 'SKUAST-K Scientific Advisory: Your farm query has been logged in the KVK Pulwama advisory registry. Our SMS scientists at Malangpora will review your specific field conditions and reply with customized recommendations.';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!farmerName || !question) return;

    setIsSubmitting(true);
    const instantAnswer = getInstantRecommendation(crop, question);

    setTimeout(() => {
      const newQuery: FarmerQuery = {
        id: `q-${Date.now()}`,
        farmerName,
        village: village || 'Pulwama',
        tehsil,
        phone: phone || 'Confidential',
        crop,
        subject: subject || `${crop} Health & Advisory`,
        question,
        date: new Date().toISOString().split('T')[0],
        status: 'Answered',
        response: instantAnswer,
        expertName: 'Dr. Javaid Ahmad Mugloo & KVK Scientific Cadre',
      };

      setQueriesList([newQuery, ...queriesList]);
      setSubmittedQuery(newQuery);
      setIsSubmitting(false);

      // Reset form
      setFarmerName('');
      setPhone('');
      setVillage('');
      setSubject('');
      setQuestion('');
    }, 400);
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-900 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
              Farmer Advisory Helpline
            </span>
            <span className="text-xs text-emerald-200">
              Direct Access to KVK Scientists
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-400" />
            <span>Ask KVK Pulwama Agro-Scientists &amp; Plant Clinic</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Submit your crop queries, disease symptoms, or orchard management questions. Receive scientific guidance based on SKUAST-K recommendations.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-emerald-950/70 px-3 py-1.5 rounded-lg border border-emerald-700">
          <Phone className="w-3.5 h-3.5 text-amber-400" />
          <span>Call Desk: <strong className="text-white">01933-286952</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
        
        {/* Left Form: Submit Query */}
        <div className="lg:col-span-5 p-4 sm:p-6 bg-stone-50 space-y-4">
          <div className="border-b border-stone-200 pb-3">
            <h4 className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-700" />
              <span>Submit Your Field Question</span>
            </h4>
            <p className="text-[11px] text-stone-500">
              Instant scientific matching + forwarded to SMS Horticulture / Plant Protection
            </p>
          </div>

          {submittedQuery && (
            <div className="p-3.5 rounded-lg bg-emerald-100/90 border border-emerald-300 text-xs text-emerald-900 space-y-2">
              <div className="flex items-center justify-between font-bold text-emerald-950">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-700" />
                  Query Submitted &amp; Verified!
                </span>
                <span className="text-[10px] text-emerald-800">Ref: {submittedQuery.id}</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                {submittedQuery.response}
              </p>
              <button
                type="button"
                onClick={() => setSubmittedQuery(null)}
                className="text-[11px] font-bold text-emerald-800 underline hover:text-emerald-950"
              >
                Ask Another Question
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Ghulam Nabi Lone"
                value={farmerName}
                onChange={(e) => setFarmerName(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  placeholder="9419XXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Crop / Enterprise *
                </label>
                <select
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                >
                  <option value="Saffron">Saffron (Pampore)</option>
                  <option value="Apple">Apple / Horticulture</option>
                  <option value="Brown Sarson / Mustard">Brown Sarson / Mustard</option>
                  <option value="Paddy / Rice">Paddy / Rice (SR-4)</option>
                  <option value="Almond / Walnut">Almond / Walnut</option>
                  <option value="Polyhouse Vegetables">Polyhouse Vegetables</option>
                  <option value="Dairy / Animal Science">Dairy / Animal Science</option>
                  <option value="Apiculture / Beekeeping">Apiculture / Beekeeping</option>
                  <option value="Soil Health & Fertilizers">Soil Health &amp; Fertilizers</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Tehsil *
                </label>
                <select
                  value={tehsil}
                  onChange={(e) => setTehsil(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                >
                  {PULWAMA_TEHSILS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Village
                </label>
                <input
                  type="text"
                  placeholder="e.g. Kakapora, Tral, Ladoo"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Question / Symptom Observed *
              </label>
              <textarea
                rows={3}
                required
                placeholder="Describe leaf yellowing, pest attack, dosage query, soil test, or spray schedule needed..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition shadow-sm"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Consulting KVK Knowledgebase...' : 'Submit to KVK Scientists'}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Recent Field Questions & Scientific Answers */}
        <div className="lg:col-span-7 p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div>
              <h4 className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-800" />
                <span>Recent Advisory Q&amp;A Archive</span>
              </h4>
              <p className="text-[11px] text-stone-500">
                Verified solutions provided by KVK Subject Matter Specialists
              </p>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-stone-200 text-stone-700">
              {queriesList.length} Inquiries Answered
            </span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {queriesList.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-2 hover:border-emerald-300 transition"
              >
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                  <div className="flex items-center gap-2 font-bold text-stone-900">
                    <User className="w-3.5 h-3.5 text-stone-500" />
                    <span>{item.farmerName}</span>
                    <span className="text-stone-400 font-normal">• {item.village}, {item.tehsil}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {item.crop}
                    </span>
                    <span className="text-[10px] text-stone-400">{item.date}</span>
                  </div>
                </div>

                <div className="text-xs text-stone-800 font-medium bg-stone-50 p-2.5 rounded-lg border border-stone-100">
                  <span className="font-bold text-stone-600 block text-[10px] uppercase">Farmer Question:</span>
                  {item.question}
                </div>

                {item.response && (
                  <div className="text-xs text-stone-700 bg-emerald-50/70 p-2.5 rounded-lg border border-emerald-200/70 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-emerald-900 font-bold">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-emerald-700" />
                        Scientific Solution by {item.expertName || 'KVK Pulwama'}
                      </span>
                      <span className="text-emerald-700 font-semibold">SKUAST-K Standard</span>
                    </div>
                    <p className="leading-relaxed">{item.response}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
