import React, { useState, useEffect } from 'react';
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
  CloudRain,
} from 'lucide-react';
import { useKvkCms } from '../context/KvkCmsContext';

export const AgroWeatherCard: React.FC = () => {
  const { weatherBulletin, weatherCrops, siteConfig } = useKvkCms();
  const [selectedCropIndex, setSelectedCropIndex] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (selectedCropIndex >= weatherCrops.length && weatherCrops.length > 0) {
      setSelectedCropIndex(0);
    }
  }, [selectedCropIndex, weatherCrops.length]);

  const activeCrop = weatherCrops[selectedCropIndex] ?? weatherCrops[0];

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
    const bulletinContent = `
KRISHI VIGYAN KENDRA PULWAMA (${siteConfig.shortName})
Sher-e-Kashmir University of Agricultural Sciences and Technology of Kashmir (SKUAST-K)
District Agromet Advisory Bulletin: ${weatherBulletin.bulletinNo}
Issue Date: ${weatherBulletin.issueDate} | Valid Until: ${weatherBulletin.validUntil}
--------------------------------------------------------------------------------
WEATHER SNAPSHOT:
Temp: ${weatherBulletin.tempRange} | Humidity: ${weatherBulletin.humidity} | Rain: ${weatherBulletin.rainfallChance} | Wind: ${weatherBulletin.windVelocity}

SUMMARY:
${weatherBulletin.summary}

CROP-WISE ADVISORIES:
${weatherCrops
  .map(
    (d, i) => `
${i + 1}. CROP: ${d.crop} (${d.stage})
ADVISORY: ${d.advisory}
PREVENTIVE MEASURE: ${d.preventiveMeasure}
`
  )
  .join('\n')}

For immediate farmer query, contact KVK Pulwama Helpline: ${siteConfig.phone} / ${siteConfig.mobile}
Email: ${siteConfig.email}
    `;

    const blob = new Blob([bulletinContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `KVK_Pulwama_Agromet_Bulletin_${weatherBulletin.bulletinNo.replace(/[\/\\:]/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />

      {/* Header Banner */}
      <div className="p-5 sm:p-7 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wider text-emerald-600">
              GKMS / DAMU Pulwama
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-500 font-mono">
              {weatherBulletin.bulletinNo}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold section-title flex items-center gap-2">
            <CloudSun className="w-6 h-6 text-emerald-600 shrink-0" />
            <span>{weatherBulletin.title}</span>
          </h3>
          <p className="text-xs text-slate-600 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-sky-600" />
            <span>
              Issue Date: <strong className="text-slate-900">{weatherBulletin.issueDate}</strong> · Valid Until:{' '}
              <strong className="text-slate-900">{weatherBulletin.validUntil}</strong>
            </span>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              handleSpeak(
                `${weatherBulletin.summary}.${
                  activeCrop ? ` Advisory for ${activeCrop.crop}: ${activeCrop.advisory}` : ''
                }`
              )
            }
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isSpeaking
                ? 'bg-sky-600 text-white'
                : 'bg-white border border-slate-300 hover:border-emerald-400 text-slate-700'
            }`}
            title="Listen to Agro Advisory Audio"
          >
            <Volume2 className="w-4 h-4" />
            <span>{isSpeaking ? 'Stop Audio' : 'Listen Audio'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadBulletin}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Download Bulletin</span>
          </button>
        </div>
      </div>

      {/* Weather Snapshot Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 bg-slate-50/70 border-b border-slate-200/80 divide-x divide-y sm:divide-y-0 divide-slate-200/80 text-center">
        <div className="p-4">
          <span className="text-[11px] font-semibold text-slate-500 uppercase flex items-center justify-center gap-1">
            <Thermometer className="w-3.5 h-3.5 text-amber-600" />
            Temp Range
          </span>
          <p className="text-base sm:text-lg font-bold text-slate-900 tabular-nums mt-0.5">{weatherBulletin.tempRange}</p>
          <span className="text-[10px] text-slate-500">{weatherBulletin.tempNote}</span>
        </div>

        <div className="p-4">
          <span className="text-[11px] font-semibold text-slate-500 uppercase flex items-center justify-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-sky-600" />
            Humidity
          </span>
          <p className="text-base sm:text-lg font-bold text-slate-900 tabular-nums mt-0.5">{weatherBulletin.humidity}</p>
          <span className="text-[10px] text-slate-500">{weatherBulletin.humidityNote}</span>
        </div>

        <div className="p-4">
          <span className="text-[11px] font-semibold text-slate-500 uppercase flex items-center justify-center gap-1">
            <CloudRain className="w-3.5 h-3.5 text-sky-700" />
            Rainfall Chance
          </span>
          <p className="text-base sm:text-lg font-bold text-sky-700 tabular-nums mt-0.5">{weatherBulletin.rainfallChance}</p>
          <span className="text-[10px] text-slate-500">{weatherBulletin.rainfallNote}</span>
        </div>

        <div className="p-4">
          <span className="text-[11px] font-semibold text-slate-500 uppercase flex items-center justify-center gap-1">
            <Wind className="w-3.5 h-3.5 text-emerald-600" />
            Wind Velocity
          </span>
          <p className="text-base sm:text-lg font-bold text-slate-900 tabular-nums mt-0.5">{weatherBulletin.windVelocity}</p>
          <span className="text-[10px] text-slate-500">{weatherBulletin.windNote}</span>
        </div>
      </div>

      {/* Advisory Summary Alert */}
      <div className="p-4 sm:px-7 bg-amber-50/70 border-b border-amber-200/70 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-800">
          <strong className="text-amber-900 font-bold block mb-0.5">
            Weather Alert &amp; Precautionary Directive:
          </strong>
          {weatherBulletin.summary}
        </div>
      </div>

      {/* Interactive Crop Specific Advisory Tabs */}
      {weatherCrops.length > 0 && activeCrop && (
        <div className="p-5 sm:p-7 space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
              Select Crop for Field Advisory:
            </label>
            <div className="flex flex-wrap gap-2">
              {weatherCrops.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCropIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    selectedCropIndex === idx
                      ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow-xs'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  <span>{item.crop}</span>
                  {selectedCropIndex === idx && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Crop Detail Box */}
          <div className="bg-white/85 rounded-2xl p-5 border border-slate-200/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
              <h4 className="text-base font-bold text-slate-900">
                {activeCrop.crop}
              </h4>
              <span className="text-xs font-semibold text-emerald-700">
                Crop Stage: {activeCrop.stage}
              </span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <div>
                <strong className="font-bold block text-xs uppercase tracking-wide text-emerald-700">
                  Recommended Scientific Advisory:
                </strong>
                <p className="mt-1">{activeCrop.advisory}</p>
              </div>

              <div className="bg-slate-50/90 p-3.5 rounded-xl border border-slate-200/80">
                <strong className="text-amber-800 font-bold block text-xs uppercase tracking-wide">
                  Key Preventive &amp; Safety Measure:
                </strong>
                <p className="mt-1 text-slate-600">{activeCrop.preventiveMeasure}</p>
              </div>
            </div>
          </div>

          <div className="text-center text-[11px] text-slate-500 pt-1">
            Source: Agrometeorological Field Unit (AMFU) / Gramin Krishi Mausam Sewa (GKMS), KVK Pulwama &amp; SKUAST-K Shalimar.
          </div>
        </div>
      )}
    </div>
  );
};
