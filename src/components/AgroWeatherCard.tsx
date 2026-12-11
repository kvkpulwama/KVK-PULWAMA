import React, { useState } from 'react';
import {
  CloudSun,
  Droplets,
  Wind,
  Thermometer,
  AlertTriangle,
  Download,
  Volume2,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  CloudRain
} from 'lucide-react';
import { LATEST_ADVISORY, KVK_INFO } from '../data/kvkData';

export const AgroWeatherCard: React.FC = () => {
  const [selectedCropIndex, setSelectedCropIndex] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const crops = LATEST_ADVISORY.details;
  const activeCrop = crops[selectedCropIndex];

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleDownloadBulletin = () => {
    // Generates a clean printable bulletin view or downloads text
    const bulletinContent = `
KRISHI VIGYAN KENDRA PULWAMA (MALANGPORA)
Sher-e-Kashmir University of Agricultural Sciences and Technology of Kashmir (SKUAST-K)
District Agromet Advisory Bulletin: ${LATEST_ADVISORY.bulletinNo}
Issue Date: ${LATEST_ADVISORY.issueDate} | Valid Until: ${LATEST_ADVISORY.validUntil}
--------------------------------------------------------------------------------
SUMMARY:
${LATEST_ADVISORY.summary}

CROP-WISE ADVISORIES:
${LATEST_ADVISORY.details.map((d, i) => `
${i + 1}. CROP: ${d.crop} (${d.stage})
ADVISORY: ${d.advisory}
PREVENTIVE MEASURE: ${d.preventiveMeasure}
`).join('\n')}

For immediate farmer query, contact KVK Pulwama Helpline: 01933-286952 / 9797771030
Email: ${KVK_INFO.email}
    `;

    const blob = new Blob([bulletinContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `KVK_Pulwama_Agromet_Bulletin_${LATEST_ADVISORY.bulletinNo.replace(/[\/\\:]/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-400 text-stone-950 uppercase tracking-wider">
              GKMS / DAMU Pulwama
            </span>
            <span className="text-xs text-emerald-200 font-mono">
              {LATEST_ADVISORY.bulletinNo}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <CloudSun className="w-5 h-5 text-amber-400" />
            <span>District Agromet Advisory &amp; Weather Bulletin</span>
          </h3>
          <p className="text-xs text-emerald-100 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>Issue Date: <strong>{LATEST_ADVISORY.issueDate}</strong> • Valid Until: <strong>{LATEST_ADVISORY.validUntil}</strong></span>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSpeak(`${LATEST_ADVISORY.summary}. Advisory for ${activeCrop.crop}: ${activeCrop.advisory}`)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              isSpeaking
                ? 'bg-amber-400 text-stone-900'
                : 'bg-emerald-700/80 hover:bg-emerald-700 text-white'
            }`}
            title="Listen to Agro Advisory Audio"
          >
            <Volume2 className="w-4 h-4" />
            <span>{isSpeaking ? 'Stop Audio' : 'Listen Audio'}</span>
          </button>

          <button
            onClick={handleDownloadBulletin}
            className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold flex items-center gap-1.5 transition shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Download Bulletin</span>
          </button>
        </div>
      </div>

      {/* Weather Snapshot Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 bg-stone-50 border-b border-stone-200 divide-x divide-y sm:divide-y-0 divide-stone-200 text-center">
        <div className="p-3">
          <span className="text-[11px] font-semibold text-stone-500 uppercase flex items-center justify-center gap-1">
            <Thermometer className="w-3.5 h-3.5 text-amber-600" />
            Temp Range
          </span>
          <p className="text-base sm:text-lg font-bold text-stone-800">4°C – 16°C</p>
          <span className="text-[10px] text-stone-400">Min – Max</span>
        </div>

        <div className="p-3">
          <span className="text-[11px] font-semibold text-stone-500 uppercase flex items-center justify-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-blue-600" />
            Humidity
          </span>
          <p className="text-base sm:text-lg font-bold text-stone-800">68% – 85%</p>
          <span className="text-[10px] text-stone-400">Moderate Moisture</span>
        </div>

        <div className="p-3">
          <span className="text-[11px] font-semibold text-stone-500 uppercase flex items-center justify-center gap-1">
            <CloudRain className="w-3.5 h-3.5 text-cyan-600" />
            Rainfall Chance
          </span>
          <p className="text-base sm:text-lg font-bold text-cyan-700">55% Probability</p>
          <span className="text-[10px] text-stone-400">Light Shower Expected</span>
        </div>

        <div className="p-3">
          <span className="text-[11px] font-semibold text-stone-500 uppercase flex items-center justify-center gap-1">
            <Wind className="w-3.5 h-3.5 text-teal-600" />
            Wind Velocity
          </span>
          <p className="text-base sm:text-lg font-bold text-stone-800">6 – 10 km/h</p>
          <span className="text-[10px] text-stone-400">Calm Breeze</span>
        </div>
      </div>

      {/* Advisory Summary Alert */}
      <div className="p-4 bg-amber-50/80 border-b border-amber-200 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-stone-800">
          <strong className="text-amber-900 font-bold block mb-0.5">Weather Alert &amp; Precautionary Directive:</strong>
          {LATEST_ADVISORY.summary}
        </div>
      </div>

      {/* Interactive Crop Specific Advisory Tabs */}
      <div className="p-4 sm:p-6 space-y-4">
        <div>
          <label className="text-xs font-bold text-stone-500 uppercase tracking-wider block mb-2">
            Select Crop for Field Advisory:
          </label>
          <div className="flex flex-wrap gap-2">
            {crops.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCropIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                  selectedCropIndex === idx
                    ? 'bg-emerald-800 text-white shadow-sm ring-2 ring-emerald-600'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                }`}
              >
                <span>{item.crop}</span>
                {selectedCropIndex === idx && <CheckCircle className="w-3.5 h-3.5 text-amber-400" />}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Crop Detail Box */}
        <div className="bg-stone-50 rounded-xl p-4 sm:p-5 border border-stone-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2">
            <h4 className="text-base font-extrabold text-stone-900">
              {activeCrop.crop}
            </h4>
            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
              Crop Stage: {activeCrop.stage}
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <div>
              <strong className="text-stone-900 font-bold block text-xs uppercase tracking-wide text-emerald-800">
                Recommended Scientific Advisory:
              </strong>
              <p className="mt-1">{activeCrop.advisory}</p>
            </div>

            <div className="bg-white p-3 rounded-lg border border-stone-200 mt-2">
              <strong className="text-amber-800 font-bold block text-xs uppercase tracking-wide">
                Key Preventive &amp; Safety Measure:
              </strong>
              <p className="mt-1 text-stone-600">{activeCrop.preventiveMeasure}</p>
            </div>
          </div>
        </div>

        <div className="text-center text-[11px] text-stone-500 pt-1">
          Source: Agrometeorological Field Unit (AMFU) / Gramin Krishi Mausam Sewa (GKMS), KVK Pulwama &amp; SKUAST-K Shalimar.
        </div>
      </div>
    </div>
  );
};
