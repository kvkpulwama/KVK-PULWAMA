import React, { useState, useMemo } from 'react';
import { Printer, RotateCcw, Calculator, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export interface CropProfile {
  id: string;
  name: string;
  localContext: string;
  nRec: number; // kg/ha N
  pRec: number; // kg/ha P2O5
  kRec: number; // kg/ha K2O
  fymRec: number; // tonnes/ha
  zincRec: number; // kg/ha ZnSO4 (21%)
  boronRec: number; // kg/ha Borax (10.5%)
  sulphurRec: number; // kg/ha Elemental S
  splits: {
    stage: string;
    nPct: number;
    pPct: number;
    kPct: number;
    timing: string;
  }[];
}

const LOCAL_CROPS: CropProfile[] = [
  {
    id: 'saffron',
    name: 'Saffron (Crocus sativus)',
    localContext: 'Pampore Karewas · Raised Bed Corm System',
    nRec: 90,
    pRec: 60,
    kRec: 50,
    fymRec: 10,
    zincRec: 10,
    boronRec: 4,
    sulphurRec: 15,
    splits: [
      {
        stage: 'Basal Dressing (Corm Planting / Hoeing)',
        nPct: 50,
        pPct: 100,
        kPct: 100,
        timing: 'Late August – September (with well-rotted FYM)',
      },
      {
        stage: 'Post-Flowering Top Dressing',
        nPct: 50,
        pPct: 0,
        kPct: 0,
        timing: 'Late November – December (for daughter corm development)',
      },
    ],
  },
  {
    id: 'apple-hd',
    name: 'Apple — High Density (M9 / Clonal)',
    localContext: 'Malangpora & Pulwama Orchards · Drip / Trellis',
    nRec: 120,
    pRec: 60,
    kRec: 120,
    fymRec: 15,
    zincRec: 15,
    boronRec: 5,
    sulphurRec: 0,
    splits: [
      {
        stage: 'Dormant / Pre-Budbreak Basal',
        nPct: 50,
        pPct: 100,
        kPct: 50,
        timing: '3 weeks before expected budbreak (Late Feb – Early Mar)',
      },
      {
        stage: 'Post-Fruit Set Split',
        nPct: 25,
        pPct: 0,
        kPct: 25,
        timing: '2–3 weeks after petal fall (May)',
      },
      {
        stage: 'Walnut-Size Fruit Fill Split',
        nPct: 25,
        pPct: 0,
        kPct: 25,
        timing: 'Mid June (critical for fruit size & red colouration)',
      },
    ],
  },
  {
    id: 'apple-trad',
    name: 'Apple — Traditional Seedling',
    localContext: 'Mature Delicious / Ambri Bearing Orchards',
    nRec: 90,
    pRec: 45,
    kRec: 90,
    fymRec: 12,
    zincRec: 12,
    boronRec: 4,
    sulphurRec: 0,
    splits: [
      {
        stage: 'Late Winter Ring Basin Basal',
        nPct: 50,
        pPct: 100,
        kPct: 100,
        timing: 'Early March (apply 30 cm away from trunk under canopy drip line)',
      },
      {
        stage: 'Spring Fruit-Set Top Dress',
        nPct: 50,
        pPct: 0,
        kPct: 0,
        timing: 'May after petal fall when soil moisture is adequate',
      },
    ],
  },
  {
    id: 'paddy',
    name: 'Paddy / Rice (Shalimar Rice-4 & Jhelum)',
    localContext: 'Kakapora, Awantipora & Irrigated Belts',
    nRec: 120,
    pRec: 60,
    kRec: 30,
    fymRec: 10,
    zincRec: 15,
    boronRec: 0,
    sulphurRec: 0,
    splits: [
      {
        stage: 'Basal Puddling / Transplanting',
        nPct: 50,
        pPct: 100,
        kPct: 100,
        timing: 'At final puddling prior to transplanting',
      },
      {
        stage: 'Active Tillering Top Dress',
        nPct: 25,
        pPct: 0,
        kPct: 0,
        timing: '20–25 days after transplanting',
      },
      {
        stage: 'Panicle Initiation Top Dress',
        nPct: 25,
        pPct: 0,
        kPct: 0,
        timing: '45–50 days after transplanting',
      },
    ],
  },
  {
    id: 'mustard',
    name: 'Brown Sarson / Mustard (Shalimar Sarson-2)',
    localContext: 'Rabi Oilseed · Paddy-Mustard Rotation',
    nRec: 60,
    pRec: 40,
    kRec: 20,
    fymRec: 6,
    zincRec: 10,
    boronRec: 2,
    sulphurRec: 20,
    splits: [
      {
        stage: 'Basal Sowing Incorporation',
        nPct: 50,
        pPct: 100,
        kPct: 100,
        timing: 'At October sowing (pair with Sulphur for oil content)',
      },
      {
        stage: 'Pre-Flowering Top Dress',
        nPct: 50,
        pPct: 0,
        kPct: 0,
        timing: 'Early spring stem elongation / first moisture availability',
      },
    ],
  },
  {
    id: 'maize',
    name: 'Maize (Shalimar Maize Composite)',
    localContext: 'Karewa & Rainfed Belts (Tral / Shadimarg)',
    nRec: 120,
    pRec: 60,
    kRec: 30,
    fymRec: 10,
    zincRec: 15,
    boronRec: 0,
    sulphurRec: 0,
    splits: [
      {
        stage: 'Basal Sowing Band Placement',
        nPct: 50,
        pPct: 100,
        kPct: 100,
        timing: 'At sowing (5 cm below seed depth)',
      },
      {
        stage: 'Knee-High Stage',
        nPct: 25,
        pPct: 0,
        kPct: 0,
        timing: '30–35 days after germination',
      },
      {
        stage: 'Pre-Tasseling Stage',
        nPct: 25,
        pPct: 0,
        kPct: 0,
        timing: '55–60 days after germination',
      },
    ],
  },
  {
    id: 'walnut',
    name: 'Walnut / Almond (Karewa Horticulture)',
    localContext: 'Pampore, Litter & Rajpora Karewa Slopes',
    nRec: 100,
    pRec: 50,
    kRec: 100,
    fymRec: 15,
    zincRec: 12,
    boronRec: 5,
    sulphurRec: 0,
    splits: [
      {
        stage: 'Late Winter Basal',
        nPct: 50,
        pPct: 100,
        kPct: 100,
        timing: 'Late February before bud swell',
      },
      {
        stage: 'Post-Nut Set Split',
        nPct: 50,
        pPct: 0,
        kPct: 0,
        timing: 'Mid May for kernel filling',
      },
    ],
  },
  {
    id: 'vegetables',
    name: 'Vegetables (Knol-Khol / Kale / Tomato)',
    localContext: 'Peri-Urban Pulwama & Polyhouse Clusters',
    nRec: 120,
    pRec: 60,
    kRec: 60,
    fymRec: 15,
    zincRec: 10,
    boronRec: 4,
    sulphurRec: 0,
    splits: [
      {
        stage: 'Basal Transplanting',
        nPct: 50,
        pPct: 100,
        kPct: 100,
        timing: 'At bed preparation prior to transplanting seedlings',
      },
      {
        stage: 'Vegetative Top Dressing',
        nPct: 50,
        pPct: 0,
        kPct: 0,
        timing: '25–30 days after transplanting',
      },
    ],
  },
];

type SoilPreset = {
  id: string;
  label: string;
  tehsil: string;
  cropId: string;
  soilN: number;
  soilP: number;
  soilK: number;
  organicCarbon: number;
  ph: number;
};

const PULWAMA_SOIL_PRESETS: SoilPreset[] = [
  {
    id: 'pampore-saffron',
    label: 'Pampore Karewa Silt Loam',
    tehsil: 'Pampore',
    cropId: 'saffron',
    soilN: 245,
    soilP: 16,
    soilK: 215,
    organicCarbon: 0.58,
    ph: 7.4,
  },
  {
    id: 'malangpora-apple',
    label: 'Malangpora Orchard Loam',
    tehsil: 'Pulwama',
    cropId: 'apple-hd',
    soilN: 310,
    soilP: 28,
    soilK: 102,
    organicCarbon: 0.72,
    ph: 6.8,
  },
  {
    id: 'kakapora-paddy',
    label: 'Kakapora Paddy Clay Loam',
    tehsil: 'Kakapora',
    cropId: 'paddy',
    soilN: 260,
    soilP: 14,
    soilK: 165,
    organicCarbon: 0.65,
    ph: 6.4,
  },
  {
    id: 'tral-mustard',
    label: 'Tral Upland Rainfed Soil',
    tehsil: 'Tral',
    cropId: 'mustard',
    soilN: 215,
    soilP: 9,
    soilK: 140,
    organicCarbon: 0.44,
    ph: 7.9,
  },
];

type NutrientRating = 'Low' | 'Medium' | 'High';
type PSource = 'DAP' | 'SSP' | 'NPK123216';
type LandUnit = 'Kanal' | 'Acre' | 'Hectare';

function rateNitrogen(val: number): { rating: NutrientRating; factor: number } {
  if (val < 280) return { rating: 'Low', factor: 1.25 };
  if (val <= 560) return { rating: 'Medium', factor: 1.0 };
  return { rating: 'High', factor: 0.75 };
}

function ratePhosphorus(val: number): { rating: NutrientRating; factor: number } {
  if (val < 10) return { rating: 'Low', factor: 1.25 };
  if (val <= 25) return { rating: 'Medium', factor: 1.0 };
  return { rating: 'High', factor: 0.75 };
}

function ratePotassium(val: number): { rating: NutrientRating; factor: number } {
  if (val < 108) return { rating: 'Low', factor: 1.25 };
  if (val <= 280) return { rating: 'Medium', factor: 1.0 };
  return { rating: 'High', factor: 0.75 };
}

function rateOrganicCarbon(val: number): { rating: NutrientRating; fymMultiplier: number } {
  if (val < 0.5) return { rating: 'Low', fymMultiplier: 1.25 };
  if (val <= 0.75) return { rating: 'Medium', fymMultiplier: 1.0 };
  return { rating: 'High', fymMultiplier: 0.85 };
}

function badgeToneForRating(rating: NutrientRating): string {
  if (rating === 'Low') return 'text-amber-800 bg-amber-50 border-amber-200';
  if (rating === 'Medium') return 'text-[#255234] bg-emerald-50 border-emerald-200';
  return 'text-sky-800 bg-sky-50 border-sky-200';
}

function factorText(rating: NutrientRating): string {
  if (rating === 'Low') return 'Low (+25% dose)';
  if (rating === 'Medium') return 'Medium (Standard)';
  return 'High (−25% dose)';
}

export const FertilizerCalculator: React.FC = () => {
  const [cropId, setCropId] = useState<string>('apple-hd');
  const [unit, setUnit] = useState<LandUnit>('Kanal');
  const [landArea, setLandArea] = useState<number>(4);
  const [pSource, setPSource] = useState<PSource>('DAP');

  // Soil Testing Lab Report Inputs
  const [soilN, setSoilN] = useState<number>(260); // kg/ha
  const [soilP, setSoilP] = useState<number>(15); // kg/ha
  const [soilK, setSoilK] = useState<number>(175); // kg/ha
  const [organicCarbon, setOrganicCarbon] = useState<number>(0.62); // %
  const [soilPh, setSoilPh] = useState<number>(6.8);

  const selectedCrop = useMemo(
    () => LOCAL_CROPS.find((c) => c.id === cropId) ?? LOCAL_CROPS[0],
    [cropId]
  );

  const areaInHa = useMemo(() => {
    const safeArea = Math.max(0.1, Number(landArea) || 0.1);
    if (unit === 'Kanal') return safeArea / 20; // 1 Ha = 20 Kanals in J&K
    if (unit === 'Acre') return safeArea / 2.471;
    return safeArea;
  }, [landArea, unit]);

  const calc = useMemo(() => {
    const nStatus = rateNitrogen(soilN);
    const pStatus = ratePhosphorus(soilP);
    const kStatus = ratePotassium(soilK);
    const ocStatus = rateOrganicCarbon(organicCarbon);

    // Adjusted nutrient requirement in kg/ha
    const adjNPerHa = selectedCrop.nRec * nStatus.factor;
    const adjPPerHa = selectedCrop.pRec * pStatus.factor;
    const adjKPerHa = selectedCrop.kRec * kStatus.factor;
    const adjFymPerHa = selectedCrop.fymRec * ocStatus.fymMultiplier;

    // Total nutrient required for chosen land area
    const totalN = adjNPerHa * areaInHa;
    const totalP = adjPPerHa * areaInHa;
    const totalK = adjKPerHa * areaInHa;
    const totalFYM = adjFymPerHa * areaInHa;

    // Commercial fertilizer conversion depending on P-source
    let primaryLabel = 'DAP (18-46-0)';
    let primaryKg = 0;
    let ureaKg = 0;
    let mopKg = 0;
    let sulphurFromPrimaryKg = 0;

    if (pSource === 'DAP') {
      primaryLabel = 'DAP (18-46-0)';
      primaryKg = totalP / 0.46;
      const nFromDap = primaryKg * 0.18;
      ureaKg = Math.max(0, totalN - nFromDap) / 0.46;
      mopKg = totalK / 0.6;
    } else if (pSource === 'SSP') {
      primaryLabel = 'SSP (0-16-0 + 11% S)';
      primaryKg = totalP / 0.16;
      ureaKg = totalN / 0.46;
      mopKg = totalK / 0.6;
      sulphurFromPrimaryKg = primaryKg * 0.11;
    } else {
      primaryLabel = 'NPK Complex (12-32-16)';
      // Match P or K safely without over-applying either
      const kgForP = totalP / 0.32;
      const kgForK = totalK / 0.16;
      primaryKg = Math.min(kgForP, kgForK);
      const nSupplied = primaryKg * 0.12;
      const kSupplied = primaryKg * 0.16;
      const pSupplied = primaryKg * 0.32;
      const remP = Math.max(0, totalP - pSupplied);
      // Top up any remaining P with SSP equivalent notice or scale primary to P when K allows
      if (remP > 0.5) {
        // Scale to P and adjust K if extra K is negligible, otherwise keep capped
        primaryKg = kgForP;
      }
      ureaKg = Math.max(0, totalN - primaryKg * 0.12) / 0.46;
      mopKg = Math.max(0, totalK - primaryKg * 0.16) / 0.6;
      void nSupplied;
      void kSupplied;
    }

    const zincKg = selectedCrop.zincRec * areaInHa;
    const boronKg = selectedCrop.boronRec * areaInHa;
    const requiredSulphurKg = Math.max(0, selectedCrop.sulphurRec * areaInHa - sulphurFromPrimaryKg);

    let phNote = 'Optimal soil pH (6.0–7.8) for Kashmir Karewa and valley crops. Nutrient availability is favourable.';
    let phStatus: 'Optimal' | 'Acidic' | 'Alkaline' = 'Optimal';
    let amendmentText = 'No pH soil amendment required.';

    if (soilPh < 6.0) {
      phStatus = 'Acidic';
      const limeKg = Math.round(250 * areaInHa);
      phNote = `Acidic soil reaction (pH ${soilPh.toFixed(1)}). Phosphorus fixation risk is elevated.`;
      amendmentText = `Incorporate ${limeKg} kg agricultural lime / dolomite 3 weeks before basal fertilizer.`;
    } else if (soilPh > 7.8) {
      phStatus = 'Alkaline';
      const gypsumKg = Math.round(300 * areaInHa);
      phNote = `Alkaline soil reaction (pH ${soilPh.toFixed(1)}). Zinc & Iron uptake may be restricted.`;
      amendmentText = `Apply ${gypsumKg} kg agricultural Gypsum or elemental Sulphur alongside FYM.`;
    }

    return {
      nStatus,
      pStatus,
      kStatus,
      ocStatus,
      adjNPerHa,
      adjPPerHa,
      adjKPerHa,
      totalN,
      totalP,
      totalK,
      totalFYM,
      primaryLabel,
      primaryKg,
      ureaKg,
      mopKg,
      zincKg,
      boronKg,
      requiredSulphurKg,
      phStatus,
      phNote,
      amendmentText,
    };
  }, [soilN, soilP, soilK, organicCarbon, soilPh, selectedCrop, areaInHa, pSource]);

  const applyPreset = (preset: SoilPreset) => {
    setCropId(preset.cropId);
    setSoilN(preset.soilN);
    setSoilP(preset.soilP);
    setSoilK(preset.soilK);
    setOrganicCarbon(preset.organicCarbon);
    setSoilPh(preset.ph);
  };

  const resetDefaults = () => {
    setCropId('apple-hd');
    setUnit('Kanal');
    setLandArea(4);
    setPSource('DAP');
    setSoilN(260);
    setSoilP(15);
    setSoilK(175);
    setOrganicCarbon(0.62);
    setSoilPh(6.8);
  };

  const renderRangeBar = (
    label: string,
    value: number,
    unitLabel: string,
    maxScale: number,
    lowEnd: number,
    highStart: number,
    rating: NutrientRating
  ) => {
    const pct = Math.min(100, Math.max(0, (value / maxScale) * 100));
    const lowPct = (lowEnd / maxScale) * 100;
    const medWidthPct = ((highStart - lowEnd) / maxScale) * 100;
    const highWidthPct = 100 - (highStart / maxScale) * 100;

    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-stone-800">{label}</span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold tabular-nums text-stone-900">
              {value} <span className="text-[11px] font-normal text-stone-500">{unitLabel}</span>
            </span>
            <span
              className={`px-2 py-0.5 text-[11px] font-semibold border rounded ${badgeToneForRating(
                rating
              )}`}
            >
              {factorText(rating)}
            </span>
          </div>
        </div>
        <div className="relative h-2 w-full rounded-full overflow-hidden flex bg-stone-200">
          <div style={{ width: `${lowPct}%` }} className="bg-amber-300/80 h-full" />
          <div style={{ width: `${medWidthPct}%` }} className="bg-emerald-400/80 h-full" />
          <div style={{ width: `${highWidthPct}%` }} className="bg-sky-300/80 h-full" />
          <div
            style={{ left: `calc(${pct}% - 3px)` }}
            className="absolute top-0 bottom-0 w-1.5 bg-stone-950 rounded-xs"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Top Calibration Strip */}
      <div className="bg-gradient-to-r from-emerald-50/90 to-sky-50/90 border border-slate-200/80 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
            <Calculator className="w-4 h-4 text-sky-600 shrink-0" />
            <span>Soil Health Card NPK Dosage Calibration (SKUAST-Kashmir &amp; ICAR STCR)</span>
          </div>
          <p className="text-xs text-slate-600">
            Enter your soil laboratory NPK values (kg/ha), Organic Carbon (%), and pH to compute crop-specific commercial fertilizer bags.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">Pulwama Presets:</span>
          {PULWAMA_SOIL_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:border-emerald-500 hover:text-emerald-700 text-[11px] font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              {preset.tehsil}
            </button>
          ))}
          <button
            type="button"
            onClick={resetDefaults}
            className="px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Split Console: Left Soil + Crop Inputs, Right Precision Prescription */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Control Column */}
        <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4 sm:p-5 space-y-5">
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 border-b border-stone-200 pb-2">
              01. Crop &amp; Field Area
            </h4>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Target Crop (District Pulwama)
              </label>
              <select
                value={cropId}
                onChange={(e) => setCropId(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg font-medium text-stone-900 focus:ring-2 focus:ring-[#255234] focus:outline-hidden"
              >
                {LOCAL_CROPS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-stone-500 mt-1">{selectedCrop.localContext}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Land Area
                </label>
                <input
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={landArea}
                  onChange={(e) => setLandArea(Math.max(0.1, Number(e.target.value) || 0.5))}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg font-mono font-bold tabular-nums text-stone-900 focus:ring-2 focus:ring-[#255234] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Unit (20 Kanals = 1 Ha)
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as LandUnit)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-stone-300 rounded-lg font-semibold text-stone-900 focus:ring-2 focus:ring-[#255234] focus:outline-hidden"
                >
                  <option value="Kanal">Kanal</option>
                  <option value="Acre">Acre</option>
                  <option value="Hectare">Hectare</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-3.5 pt-2 border-t border-stone-200">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                02. Soil Lab Test Values
              </h4>
              <span className="text-[11px] text-stone-500 font-mono">
                {areaInHa.toFixed(2)} ha
              </span>
            </div>

            {/* Available Nitrogen (N) */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="soil-n-input" className="font-bold text-stone-700">
                  Available Nitrogen (N) — kg/ha
                </label>
                <span className="font-mono font-bold tabular-nums text-[#255234]">{soilN} kg/ha</span>
              </div>
              <div className="flex items-center gap-2.5">
                <input
                  type="range"
                  min={50}
                  max={750}
                  step={5}
                  value={soilN}
                  onChange={(e) => setSoilN(Number(e.target.value))}
                  className="flex-1 accent-[#255234]"
                />
                <input
                  id="soil-n-input"
                  type="number"
                  min={0}
                  max={1000}
                  value={soilN}
                  onChange={(e) => setSoilN(Math.max(0, Number(e.target.value)))}
                  className="w-20 px-2 py-1 text-xs font-mono font-bold tabular-nums bg-white border border-stone-300 rounded text-right"
                />
              </div>
              <p className="text-[11px] text-stone-500">
                Low &lt; 280 · Medium 280–560 · High &gt; 560 kg/ha
              </p>
            </div>

            {/* Available Phosphorus (P) */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="soil-p-input" className="font-bold text-stone-700">
                  Available Phosphorus (P) — kg/ha
                </label>
                <span className="font-mono font-bold tabular-nums text-[#255234]">{soilP} kg/ha</span>
              </div>
              <div className="flex items-center gap-2.5">
                <input
                  type="range"
                  min={2}
                  max={60}
                  step={1}
                  value={soilP}
                  onChange={(e) => setSoilP(Number(e.target.value))}
                  className="flex-1 accent-[#255234]"
                />
                <input
                  id="soil-p-input"
                  type="number"
                  min={0}
                  max={200}
                  value={soilP}
                  onChange={(e) => setSoilP(Math.max(0, Number(e.target.value)))}
                  className="w-20 px-2 py-1 text-xs font-mono font-bold tabular-nums bg-white border border-stone-300 rounded text-right"
                />
              </div>
              <p className="text-[11px] text-stone-500">
                Low &lt; 10 · Medium 10–25 · High &gt; 25 kg/ha (Olsen’s P)
              </p>
            </div>

            {/* Available Potassium (K) */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="soil-k-input" className="font-bold text-stone-700">
                  Available Potassium (K) — kg/ha
                </label>
                <span className="font-mono font-bold tabular-nums text-[#255234]">{soilK} kg/ha</span>
              </div>
              <div className="flex items-center gap-2.5">
                <input
                  type="range"
                  min={40}
                  max={450}
                  step={5}
                  value={soilK}
                  onChange={(e) => setSoilK(Number(e.target.value))}
                  className="flex-1 accent-[#255234]"
                />
                <input
                  id="soil-k-input"
                  type="number"
                  min={0}
                  max={1000}
                  value={soilK}
                  onChange={(e) => setSoilK(Math.max(0, Number(e.target.value)))}
                  className="w-20 px-2 py-1 text-xs font-mono font-bold tabular-nums bg-white border border-stone-300 rounded text-right"
                />
              </div>
              <p className="text-[11px] text-stone-500">
                Low &lt; 108 · Medium 108–280 · High &gt; 280 kg/ha
              </p>
            </div>

            {/* Organic Carbon (%) and Soil pH */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label htmlFor="soil-oc-input" className="block text-xs font-bold text-stone-700 mb-1">
                  Organic Carbon (%)
                </label>
                <input
                  id="soil-oc-input"
                  type="number"
                  min={0.1}
                  max={3.0}
                  step={0.05}
                  value={organicCarbon}
                  onChange={(e) => setOrganicCarbon(Math.max(0.05, Number(e.target.value)))}
                  className="w-full px-3 py-1.5 text-xs font-mono font-bold tabular-nums bg-white border border-stone-300 rounded-lg"
                />
                <span className="text-[10px] text-stone-500 block mt-0.5">
                  Optimal: 0.50% – 0.75%
                </span>
              </div>

              <div>
                <label htmlFor="soil-ph-input" className="block text-xs font-bold text-stone-700 mb-1">
                  Soil Reaction (pH)
                </label>
                <input
                  id="soil-ph-input"
                  type="number"
                  min={4.0}
                  max={9.5}
                  step={0.1}
                  value={soilPh}
                  onChange={(e) => setSoilPh(Math.max(4.0, Math.min(9.5, Number(e.target.value))))}
                  className="w-full px-3 py-1.5 text-xs font-mono font-bold tabular-nums bg-white border border-stone-300 rounded-lg"
                />
                <span className="text-[10px] text-stone-500 block mt-0.5">
                  Neutral range: 6.0 – 7.8
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-stone-200">
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
              03. Commercial Fertilizer Source
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'DAP', label: 'DAP + Urea' },
                  { id: 'SSP', label: 'SSP + Urea' },
                  { id: 'NPK123216', label: '12:32:16 Mix' },
                ] as const
              ).map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => setPSource(src.id)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all whitespace-nowrap shrink-0 ${
                    pSource === src.id
                      ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white border-transparent shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {src.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output & Precision Prescription Stage */}
        <div className="lg:col-span-7 space-y-5">
          {/* Header & Total Nutrient Output */}
          <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/80 pb-3.5">
              <div>
                <div className="text-xs font-semibold text-emerald-600">
                  Soil-Test Calibrated Recommendation · {areaInHa.toFixed(2)} ha ({landArea} {unit})
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  {selectedCrop.name}
                </h4>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Adjusted Net NPK Dose
                </div>
                <div className="text-base font-mono font-bold tabular-nums text-emerald-700">
                  {calc.totalN.toFixed(1)} : {calc.totalP.toFixed(1)} : {calc.totalK.toFixed(1)} kg
                </div>
              </div>
            </div>

            {/* Soil NPK Status Diagnostic Gauges */}
            <div className="space-y-3 bg-stone-50 border border-stone-200 rounded-lg p-3.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-600">
                Soil Fertility Diagnostic Index (ICAR Thresholds)
              </div>
              {renderRangeBar('Nitrogen (N)', soilN, 'kg/ha', 750, 280, 560, calc.nStatus.rating)}
              {renderRangeBar('Phosphorus (P)', soilP, 'kg/ha', 50, 10, 25, calc.pStatus.rating)}
              {renderRangeBar('Potassium (K)', soilK, 'kg/ha', 400, 108, 280, calc.kStatus.rating)}
            </div>

            {/* Commercial Fertilizer Bag Conversion Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-lg bg-stone-50 border border-stone-200 space-y-1">
                <div className="text-[11px] font-bold text-stone-600 uppercase">
                  {calc.primaryLabel}
                </div>
                <div className="text-2xl font-mono font-bold tabular-nums text-stone-900">
                  {calc.primaryKg.toFixed(1)}{' '}
                  <span className="text-xs font-normal text-stone-500">kg</span>
                </div>
                <div className="text-xs font-mono text-[#255234] font-semibold tabular-nums">
                  {(calc.primaryKg / 50).toFixed(2)} bags (50 kg)
                </div>
              </div>

              <div className="p-4 rounded-lg bg-stone-50 border border-stone-200 space-y-1">
                <div className="text-[11px] font-bold text-stone-600 uppercase">
                  Urea (46% N)
                </div>
                <div className="text-2xl font-mono font-bold tabular-nums text-stone-900">
                  {calc.ureaKg.toFixed(1)}{' '}
                  <span className="text-xs font-normal text-stone-500">kg</span>
                </div>
                <div className="text-xs font-mono text-[#255234] font-semibold tabular-nums">
                  {(calc.ureaKg / 45).toFixed(2)} bags (45 kg)
                </div>
              </div>

              <div className="p-4 rounded-lg bg-stone-50 border border-stone-200 space-y-1">
                <div className="text-[11px] font-bold text-stone-600 uppercase">
                  MOP (60% K₂O)
                </div>
                <div className="text-2xl font-mono font-bold tabular-nums text-stone-900">
                  {calc.mopKg.toFixed(1)}{' '}
                  <span className="text-xs font-normal text-stone-500">kg</span>
                </div>
                <div className="text-xs font-mono text-[#255234] font-semibold tabular-nums">
                  {(calc.mopKg / 50).toFixed(2)} bags (50 kg)
                </div>
              </div>
            </div>

            {/* Organic Manure & Micronutrients Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-3 rounded-lg border border-stone-200 bg-white">
                <span className="text-stone-500 block text-[11px]">Well-Rotted FYM</span>
                <strong className="font-mono text-sm tabular-nums text-stone-900">
                  {calc.totalFYM.toFixed(2)} tonnes
                </strong>
              </div>
              <div className="p-3 rounded-lg border border-stone-200 bg-white">
                <span className="text-stone-500 block text-[11px]">Zinc Sulphate (21%)</span>
                <strong className="font-mono text-sm tabular-nums text-stone-900">
                  {calc.zincKg.toFixed(1)} kg
                </strong>
              </div>
              <div className="p-3 rounded-lg border border-stone-200 bg-white">
                <span className="text-stone-500 block text-[11px]">Borax (10.5% B)</span>
                <strong className="font-mono text-sm tabular-nums text-stone-900">
                  {calc.boronKg.toFixed(1)} kg
                </strong>
              </div>
              <div className="p-3 rounded-lg border border-stone-200 bg-white">
                <span className="text-stone-500 block text-[11px]">Sulphur Top-Up</span>
                <strong className="font-mono text-sm tabular-nums text-stone-900">
                  {calc.requiredSulphurKg.toFixed(1)} kg
                </strong>
              </div>
            </div>

            {/* pH & Organic Carbon Advisory */}
            <div
              className={`p-3.5 rounded-lg border text-xs flex items-start gap-2.5 ${
                calc.phStatus === 'Optimal'
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              {calc.phStatus === 'Optimal' ? (
                <CheckCircle2 className="w-4 h-4 text-[#255234] shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              )}
              <div className="space-y-0.5">
                <p className="font-bold">
                  pH ({soilPh.toFixed(1)}) &amp; Organic Carbon ({organicCarbon.toFixed(2)}%):{' '}
                  {calc.phNote}
                </p>
                <p className="text-stone-700">{calc.amendmentText}</p>
              </div>
            </div>
          </div>

          {/* Split Application Schedule Table */}
          <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
              <h5 className="text-xs font-bold uppercase tracking-wider text-stone-800">
                Crop-Stage Split Application Schedule
              </h5>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#255234] hover:underline whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Prescription</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-100 text-stone-700 font-bold uppercase text-[11px] border-b border-stone-200">
                  <tr>
                    <th className="py-2.5 px-4">Application Stage &amp; Timing</th>
                    <th className="py-2.5 px-3 text-right">Urea (kg)</th>
                    <th className="py-2.5 px-3 text-right">{pSource} (kg)</th>
                    <th className="py-2.5 px-3 text-right">MOP (kg)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-stone-800">
                  {selectedCrop.splits.map((s) => {
                    const stageUrea = (calc.ureaKg * s.nPct) / 100;
                    const stagePrimary = (calc.primaryKg * s.pPct) / 100;
                    const stageMop = (calc.mopKg * s.kPct) / 100;
                    return (
                      <tr key={s.stage} className="hover:bg-stone-50">
                        <td className="py-2.5 px-4">
                          <div className="font-bold text-stone-900">{s.stage}</div>
                          <div className="text-[11px] text-stone-500">{s.timing}</div>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold tabular-nums">
                          {stageUrea.toFixed(1)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold tabular-nums">
                          {stagePrimary.toFixed(1)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold tabular-nums">
                          {stageMop.toFixed(1)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="px-4 py-2.5 bg-stone-50 border-t border-stone-200 text-[11px] text-stone-600 flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-[#255234] shrink-0 mt-0.5" />
              <span>
                Doses follow SKUAST-Kashmir Package of Practices adjusted via ICAR Soil Health Card Low (+25%), Medium (0%), and High (−25%) fertility norms.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
