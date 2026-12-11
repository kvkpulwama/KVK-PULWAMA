import React, { useState } from 'react';
import {
  FlaskConical,
  Calculator,
  CheckCircle2,
  FileText,
  Layers,
} from 'lucide-react';
import { PULWAMA_TEHSILS } from '../data/kvkData';
import { FertilizerCalculator } from './FertilizerCalculator';

export const SoilTestingPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calculator' | 'request' | 'parameters'>('calculator');

  // Sample Request State
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [reqData, setReqData] = useState({
    farmerName: '',
    phone: '',
    tehsil: PULWAMA_TEHSILS[0],
    village: '',
    khasraNo: '',
    cropIntended: 'Apple',
    sampleType: 'Soil Sample (0-15cm & 15-30cm)',
  });

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqData.farmerName || !reqData.phone) return;
    setRequestSubmitted(true);
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-950 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
              District Soil Health Laboratory
            </span>
            <span className="text-xs text-emerald-300">
              KVK Malangpora, Pulwama
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2 mt-1">
            <FlaskConical className="w-5 h-5 text-amber-400" />
            <span>Soil, Water &amp; Plant Testing Services</span>
          </h3>
          <p className="text-xs text-stone-300">
            Precision soil testing for Karewa &amp; valley soils. Avoid fertilizer waste and boost crop productivity with Soil Health Cards.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-emerald-900/80 p-1 rounded-lg border border-emerald-700">
          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'calculator'
                ? 'bg-amber-400 text-stone-950 shadow-sm'
                : 'text-emerald-100 hover:text-white'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Fertilizer Calculator</span>
          </button>
          <button
            onClick={() => setActiveTab('request')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'request'
                ? 'bg-amber-400 text-stone-950 shadow-sm'
                : 'text-emerald-100 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Apply for Soil Test</span>
          </button>
          <button
            onClick={() => setActiveTab('parameters')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'parameters'
                ? 'bg-amber-400 text-stone-950 shadow-sm'
                : 'text-emerald-100 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Tested Parameters</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Interactive Soil Test NPK Fertilizer Recommendation Calculator */}
      {activeTab === 'calculator' && <FertilizerCalculator />}

      {/* Tab 2: Apply for Soil Test */}
      {activeTab === 'request' && (
        <div className="p-4 sm:p-6 max-w-2xl mx-auto space-y-4">
          <div className="border-b border-stone-200 pb-3">
            <h4 className="text-base font-extrabold text-stone-900">
              Online Soil Sample Testing Requisition Form
            </h4>
            <p className="text-xs text-stone-500">
              Submit details to book your sample drop-off at KVK Malangpora Soil Testing Lab.
            </p>
          </div>

          {requestSubmitted ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-300 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h5 className="text-lg font-bold text-emerald-950">
                Soil Sample Registration Successful!
              </h5>
              <p className="text-xs text-stone-700 max-w-md mx-auto">
                Your Sample Tracking Token is: <strong className="text-emerald-900 font-mono text-sm">ST-PUL-{Math.floor(10000 + Math.random() * 90000)}</strong>.
              </p>
              <div className="bg-white p-3 rounded-lg border border-emerald-200 text-left text-xs space-y-1 text-stone-700">
                <p><strong>Farmer:</strong> {reqData.farmerName} ({reqData.phone})</p>
                <p><strong>Location:</strong> {reqData.village}, Tehsil {reqData.tehsil}</p>
                <p><strong>Target Crop:</strong> {reqData.cropIntended}</p>
                <p><strong>Laboratory:</strong> Soil, Water &amp; Plant Testing Lab, KVK Malangpora Pulwama</p>
              </div>
              <p className="text-[11px] text-stone-500">
                Please collect 500g of composite soil sample from 4–5 zigzag spots in your orchard/field (0–15 cm depth for crops, 0–30 cm for apples), dry in shade, and bring in a clean polythene bag with this token.
              </p>
              <button
                onClick={() => setRequestSubmitted(false)}
                className="px-4 py-2 text-xs font-bold bg-emerald-700 text-white rounded-lg hover:bg-emerald-800"
              >
                Submit Another Sample
              </button>
            </div>
          ) : (
            <form onSubmit={handleRequestSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Farmer Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Farooq Ahmad Sheikh"
                  value={reqData.farmerName}
                  onChange={(e) => setReqData({ ...reqData, farmerName: e.target.value })}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Mobile Number (for SMS report) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9419XXXXXX"
                    value={reqData.phone}
                    onChange={(e) => setReqData({ ...reqData, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Khasra / Land Revenue Survey No.</label>
                  <input
                    type="text"
                    placeholder="e.g. Khasra 412/18"
                    value={reqData.khasraNo}
                    onChange={(e) => setReqData({ ...reqData, khasraNo: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Tehsil (District Pulwama) *</label>
                  <select
                    value={reqData.tehsil}
                    onChange={(e) => setReqData({ ...reqData, tehsil: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white"
                  >
                    {PULWAMA_TEHSILS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Village *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pampore, Awantipora, Malangpora"
                    value={reqData.village}
                    onChange={(e) => setReqData({ ...reqData, village: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Current / Intended Crop</label>
                  <input
                    type="text"
                    placeholder="e.g. Saffron, Apple High Density, Paddy"
                    value={reqData.cropIntended}
                    onChange={(e) => setReqData({ ...reqData, cropIntended: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Sample Type</label>
                  <select
                    value={reqData.sampleType}
                    onChange={(e) => setReqData({ ...reqData, sampleType: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white"
                  >
                    <option value="Soil Sample (0-15cm & 15-30cm)">Soil Sample (NPK &amp; Micronutrients)</option>
                    <option value="Irrigation Water Quality Testing">Irrigation Water Quality Testing</option>
                    <option value="Leaf / Petiole Nutrient Diagnosis">Leaf / Petiole Nutrient Diagnosis</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold transition shadow-sm"
              >
                Register Sample &amp; Generate Token
              </button>
            </form>
          )}
        </div>
      )}

      {/* Tab 3: Tested Parameters & Instrumentation */}
      {activeTab === 'parameters' && (
        <div className="p-4 sm:p-6 space-y-4 text-xs">
          <h4 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-2">
            Parameters Analyzed at KVK Pulwama Soil Testing Laboratory
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 space-y-1">
              <span className="font-bold text-emerald-900 block text-xs">Physical &amp; Chemical Index</span>
              <ul className="list-disc list-inside text-stone-700 space-y-1 text-[11px]">
                <li>pH (Soil Reaction / Acidity / Alkalinity)</li>
                <li>Electrical Conductivity (EC - Salinity)</li>
                <li>Organic Carbon (%)</li>
                <li>Soil Texture &amp; Moisture retention</li>
              </ul>
            </div>

            <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 space-y-1">
              <span className="font-bold text-emerald-900 block text-xs">Primary &amp; Secondary Nutrients</span>
              <ul className="list-disc list-inside text-stone-700 space-y-1 text-[11px]">
                <li>Available Nitrogen (Alkaline KMnO4 method)</li>
                <li>Available Phosphorus (Olsen’s method)</li>
                <li>Available Potassium (Flame Photometer)</li>
                <li>Available Sulphur (Turbidimetric)</li>
              </ul>
            </div>

            <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 space-y-1">
              <span className="font-bold text-emerald-900 block text-xs">Micronutrients (AAS Spectroscopy)</span>
              <ul className="list-disc list-inside text-stone-700 space-y-1 text-[11px]">
                <li>Available Zinc (Zn)</li>
                <li>Available Iron (Fe)</li>
                <li>Available Boron (Azomethine-H)</li>
                <li>Available Manganese &amp; Copper</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-lg text-emerald-900 text-[11px] border border-emerald-200 flex items-center justify-between">
            <span>Soil testing fee: Free under Government of India Soil Health Card Scheme for registered farmers.</span>
            <span className="font-bold">Turnaround time: 5–7 working days</span>
          </div>
        </div>
      )}

    </div>
  );
};
