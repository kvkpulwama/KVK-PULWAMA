import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  User,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getDocFromCache,
  getDocsFromCache,
  setDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
  Timestamp,
  Query,
  DocumentData,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  isQuotaExceededError,
} from '../firebase';
import { loadCmsSnapshot, saveCmsSnapshot } from '../utils/cmsLocalCache';
import {
  KVK_INFO,
  KVK_ASSETS,
  MAJOR_EVENTS,
  LATEST_NOTICES,
  SEED_STOCK_INVENTORY,
  STAFF_MEMBERS,
  TRAINING_PROGRAMS,
  SUCCESS_STORIES,
  PHOTO_GALLERY,
  LATEST_ADVISORY,
  MajorEventItem,
} from '../data/kvkData';
import {
  NoticeItem,
  SeedStockItem,
  StaffMember,
  TrainingProgram,
  SuccessStory,
  GalleryImage,
} from '../types/kvk';

export interface SiteConfigData {
  shortName: string;
  narsStatement: string;
  headName: string;
  headRole: string;
  headMessage: string;
  headImage: string;
  headVideoUrl: string;
  aboutGenesis: string;
  aboutHeaderDesc: string;
  aboutSecondPara: string;
  agroClimaticZone: string;
  districtArea: string;
  districtAltitude: string;
  districtRainfall: string;
  districtSoils: string;
  districtCrops: string;
  phone: string;
  mobile: string;
  email: string;
  altEmail: string;
  tollFree: string;
  address: string;
  hours: string;
  soilSampleHours: string;
  campusLocationNote: string;
  routeNote: string;
  mapsUrl: string;
  farmersTrained: string;
  fldConducted: string;
  soilSamplesTested: string;
  seedSuppliedQuintals: string;
  villagesAdopted: string;
  extensionActivities: string;
}

export interface HeroSlideItem {
  id: string;
  kicker: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  image: string;
  alt: string;
  imageFit?: 'auto' | 'cover' | 'contain';
  sortOrder: number;
}

export interface FrontCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  ctaLabel: string;
  actionType: 'tab' | 'ask-expert';
  targetTab: string;
  isPhone: boolean;
  sortOrder: number;
}

export type InfoCardSection =
  | 'about-mandate'
  | 'about-facility'
  | 'activity-stat'
  | 'activity-extension'
  | 'activity-flagship';

export interface InfoCardItem {
  id: string;
  section: InfoCardSection;
  badge: string;
  title: string;
  value: string;
  description: string;
  sortOrder: number;
}

export interface LeaderItem {
  id: string;
  name: string;
  role: string;
  subtitle: string;
  message: string;
  photo: string;
  initials: string;
  sortOrder: number;
}

export interface ThrustAreaItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  description: string;
  points: string[];
  impactStat: string;
  sortOrder: number;
}

export interface OftDemoItem {
  id: string;
  category: string;
  title: string;
  description: string;
  result: string;
  sortOrder: number;
}

export interface FldDemoItem {
  id: string;
  crop: string;
  technology: string;
  coverage: string;
  demoYield: string;
  checkYield: string;
  percentIncrease: string;
  sortOrder: number;
}

export interface TrainingCmsItem extends TrainingProgram {
  sortOrder: number;
}

export interface SuccessStoryCmsItem extends SuccessStory {
  sortOrder: number;
}

export interface MachineryItem {
  id: string;
  name: string;
  model: string;
  rate: string;
  availability: 'Available' | 'Booked';
  purpose: string;
  sortOrder: number;
}

export interface StaffCmsItem extends StaffMember {
  sortOrder: number;
}

export interface PublicationItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  highlights: string[];
  sortOrder: number;
}

export interface GalleryCmsItem extends GalleryImage {
  sortOrder: number;
}

export interface WeatherBulletinData {
  bulletinNo: string;
  title: string;
  issueDate: string;
  validUntil: string;
  tempRange: string;
  humidity: string;
  rainfallChance: string;
  windVelocity: string;
  tempNote: string;
  humidityNote: string;
  rainfallNote: string;
  windNote: string;
  summary: string;
}

export interface WeatherCropItem {
  id: string;
  crop: string;
  stage: string;
  advisory: string;
  preventiveMeasure: string;
  sortOrder: number;
}

export interface AdminRecord {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin';
}

const DEFAULT_SITE_CONFIG: SiteConfigData = {
  shortName: KVK_INFO.shortName,
  narsStatement: KVK_INFO.narsStatement,
  headName: 'Dr. Javaid Ahmad Mugloo',
  headRole: 'Professor & Head / Programme Coordinator, KVK Pulwama',
  headMessage:
    'Welcome to Krishi Vigyan Kendra Malangpora. Our scientists work directly in saffron Karewas and apple orchards to transform farmer income across District Pulwama through On-Farm Testing, Frontline Demonstrations, and Soil Health Diagnostics.',
  headImage: '',
  headVideoUrl: '',
  aboutGenesis:
    'Established in 1983 at Malangpora, Pulwama, the Kendra serves the farming population across 94 revenue villages and 8 tehsils under SKUAST-Kashmir and ICAR-ATARI Zone-I, Ludhiana.',
  aboutHeaderDesc:
    'The Krishi Vigyan Kendra (Farm Science Centre) Pulwama is a premier agricultural institution functioning under the administrative control of Directorate of Extension, Sher-e-Kashmir University of Agricultural Sciences and Technology of Kashmir (SKUAST-K), fully sponsored by the Indian Council of Agricultural Research (ICAR), Government of India through ATARI Zone-I, Ludhiana.',
  aboutSecondPara:
    'KVK Pulwama acts as a two-way institutional bridge between SKUAST-K agricultural scientists and progressive cultivators, testing cutting-edge research under local Karewa and valley agro-ecologies while relaying grassroot farming challenges back to the university research system.',
  agroClimaticZone: KVK_INFO.districtProfile.agroClimaticZone,
  districtArea: KVK_INFO.districtProfile.area,
  districtAltitude: KVK_INFO.districtProfile.altitude,
  districtRainfall: KVK_INFO.districtProfile.rainfall,
  districtSoils: KVK_INFO.districtProfile.soilTypes,
  districtCrops: KVK_INFO.districtProfile.majorCrops,
  phone: KVK_INFO.phone,
  mobile: KVK_INFO.mobile,
  email: KVK_INFO.email,
  altEmail: KVK_INFO.altEmail,
  tollFree: '1800-180-1551',
  address: KVK_INFO.address,
  hours: KVK_INFO.hours,
  soilSampleHours: 'Soil Sample drop-off: 10:00 AM – 3:30 PM (Mon–Fri)',
  campusLocationNote:
    'Malangpora / ETC Road, ~10 km from Pulwama District HQ, 4 km from Awantipora National Highway (NH-44).',
  routeNote:
    'Accessible via Awantipora–Pulwama Road. Regular passenger buses & cabs available from Pulwama Bus Stand and Awantipora junction.',
  mapsUrl: 'https://maps.google.com/?q=Krishi+Vigyan+Kendra+Malangpora+Pulwama',
  farmersTrained: KVK_INFO.stats.farmersTrained,
  fldConducted: KVK_INFO.stats.fldConducted,
  soilSamplesTested: KVK_INFO.stats.soilSamplesTested,
  seedSuppliedQuintals: KVK_INFO.stats.seedSuppliedQuintals,
  villagesAdopted: KVK_INFO.stats.villagesAdopted,
  extensionActivities: KVK_INFO.stats.extensionActivities,
};

const DEFAULT_FRONT_CARDS: FrontCardItem[] = [
  {
    id: 'card-cfld',
    title: "CFLD's On Oilseed & Pulses",
    description:
      'Quality seed of improved varieties being provided to farmers during mega seed distribution cum awareness program under Cluster Front-line Demonstrations.',
    image: KVK_ASSETS.fieldDayFarmers,
    alt: 'Mega seed distribution cum awareness program under Cluster Front-Line Demonstrations',
    ctaLabel: 'Know More',
    actionType: 'tab',
    targetTab: 'custom-hiring',
    isPhone: false,
    sortOrder: 1,
  },
  {
    id: 'card-field-days',
    title: 'Field Days',
    description:
      'Field days are organised at demonstration sites to provide the opportunities for other farmers to witness the benefits of demonstrated crop.',
    image: KVK_ASSETS.eventsSeminar,
    alt: 'Field day organized at KVK Pulwama demonstration site',
    ctaLabel: 'Know More',
    actionType: 'tab',
    targetTab: 'fld',
    isPhone: false,
    sortOrder: 2,
  },
  {
    id: 'card-diagnostic',
    title: 'Diagnostic Visit',
    description:
      'Diagnostic visits to orchards and livestock units for redressal of different problems encountered by farming community.',
    image: KVK_ASSETS.orchardDiagnostic,
    alt: 'Orchard diagnostic visit by KVK Pulwama scientists',
    ctaLabel: 'Know More',
    actionType: 'ask-expert',
    targetTab: '',
    isPhone: false,
    sortOrder: 3,
  },
  {
    id: 'card-agro-advisory',
    title: 'Agro Advisory Services',
    description:
      'Kissan Sarthi and Umang and informative and communication tech (ICT) based platform to support agriculture at local level with a national perspective.',
    image: KVK_ASSETS.appleMotherBlock,
    alt: 'Agro Advisory Services at KVK Pulwama orchard unit',
    ctaLabel: '1800-123-2175',
    actionType: 'tab',
    targetTab: 'weather',
    isPhone: true,
    sortOrder: 4,
  },
];

const DEFAULT_INFO_CARDS: InfoCardItem[] = [
  // About Mandates
  {
    id: 'mandate-1',
    section: 'about-mandate',
    badge: 'ICAR Mandate',
    title: 'Technology Assessment & Refinement',
    value: '',
    description:
      'Conducting on-farm testing (OFT) to gauge location-specificity of agricultural technologies across local farming systems.',
    sortOrder: 1,
  },
  {
    id: 'mandate-2',
    section: 'about-mandate',
    badge: 'ICAR Mandate',
    title: 'Frontline Demonstrations (FLD)',
    value: '',
    description:
      'Establishing field-scale demonstrations of high-yielding crop varieties and horticultural practices to show production potential.',
    sortOrder: 2,
  },
  {
    id: 'mandate-3',
    section: 'about-mandate',
    badge: 'ICAR Mandate',
    title: 'Capacity Development',
    value: '',
    description:
      'Imparting vocational training to practicing farmers, rural youth, and grassroots extension officers in modern farm enterprises.',
    sortOrder: 3,
  },
  {
    id: 'mandate-4',
    section: 'about-mandate',
    badge: 'ICAR Mandate',
    title: 'Seed & Planting Material Production',
    value: '',
    description:
      'Supplying pure foundation seeds, disease-free saffron corms, clonal apple rootstocks, and bio-fertilizers.',
    sortOrder: 4,
  },
  // About Campus Facilities
  {
    id: 'facility-1',
    section: 'about-facility',
    badge: 'Campus Facility',
    title: 'Instructional Farm (40 Acres)',
    value: '',
    description:
      'Demonstration blocks for High-Density Apple, Shalimar Rice seed multiplication, Saffron germplasm nursery, and fodder plots.',
    sortOrder: 1,
  },
  {
    id: 'facility-2',
    section: 'about-facility',
    badge: 'Campus Facility',
    title: 'Soil, Water & Plant Testing Lab',
    value: '',
    description:
      'Equipped with spectrophotometers, flame photometers, and analytical balances for instant Soil Health Card generation.',
    sortOrder: 2,
  },
  {
    id: 'facility-3',
    section: 'about-facility',
    badge: 'Campus Facility',
    title: 'Modern Farmer Hostel',
    value: '',
    description:
      'Residential lodging and dining facilities accommodating 35 trainees during intensive vocational skill programs.',
    sortOrder: 3,
  },
  {
    id: 'facility-4',
    section: 'about-facility',
    badge: 'Campus Facility',
    title: 'Apiary & Mushroom Units',
    value: '',
    description:
      'Commercial 25-hive demonstration apiary and climate-controlled mushroom cropping chamber for round-the-year training.',
    sortOrder: 4,
  },
  // Activity Capacity Building Stats
  {
    id: 'act-stat-1',
    section: 'activity-stat',
    badge: 'emerald',
    title: 'Farmers & Farm Women Trained',
    value: '48,500+',
    description: 'Across 94 villages of District Pulwama',
    sortOrder: 1,
  },
  {
    id: 'act-stat-2',
    section: 'activity-stat',
    badge: 'blue',
    title: 'Rural Youths Trained under ARYA',
    value: '1,420+',
    description: 'Apiculture, nursery grafting & mushrooms',
    sortOrder: 2,
  },
  {
    id: 'act-stat-3',
    section: 'activity-stat',
    badge: 'amber',
    title: 'Women SHGs Established',
    value: '85+',
    description: 'Mushroom spawn & organic processing',
    sortOrder: 3,
  },
  {
    id: 'act-stat-4',
    section: 'activity-stat',
    badge: 'purple',
    title: 'Extension Officers Refreshed',
    value: '2,600+',
    description: 'Department of Agriculture & Horticulture',
    sortOrder: 4,
  },
  // Activity Extension Highlights
  {
    id: 'act-ext-1',
    section: 'activity-extension',
    badge: 'Extension',
    title: 'Annual District Kisan Mela',
    value: '',
    description:
      'Held at the KVK Malangpora campus featuring exhibition stalls from SKUAST-K research divisions, live machinery demonstrations, seed sale counters, and farmer-scientist direct interface.',
    sortOrder: 1,
  },
  {
    id: 'act-ext-2',
    section: 'activity-extension',
    badge: 'Extension',
    title: 'Diagnostic Team Visits',
    value: '',
    description:
      'Multi-disciplinary scientist squads (Horticulture, Entomology, Soil Science) dispatched immediately upon report of pest outbreaks, blossom blights, or unexpected crop stress.',
    sortOrder: 2,
  },
  {
    id: 'act-ext-3',
    section: 'activity-extension',
    badge: 'Extension',
    title: 'ICT & Agro-Advisory Broadcasts',
    value: '',
    description:
      'Bi-weekly text SMS alerts sent to 25,000+ registered farmers under mKisan portal, alongside television programs on DD Kashir and Doordarshan Kisan.',
    sortOrder: 3,
  },
  // Activity Flagship Missions
  {
    id: 'act-flag-1',
    section: 'activity-flagship',
    badge: 'emerald',
    title: '1. National Saffron Mission (NSM)',
    value: '',
    description:
      'Revitalizing the historic saffron heritage of Pampore through soil rejuvenation, certified corm distribution, micro-irrigation networks, and post-harvest testing at India International Kashmir Saffron Trading Centre (IIKSTC) Dussu.',
    sortOrder: 1,
  },
  {
    id: 'act-flag-2',
    section: 'activity-flagship',
    badge: 'amber',
    title: '2. ARYA (Attracting and Retaining Youth in Agriculture)',
    value: '',
    description:
      'Incubating rural entrepreneurship in District Pulwama through commercial apiaries, nursery propagation of clonal rootstocks, and protected vegetable nurseries so educated youth establish viable agri-enterprises.',
    sortOrder: 2,
  },
  {
    id: 'act-flag-3',
    section: 'activity-flagship',
    badge: 'blue',
    title: '3. Soil Health Card Scheme (Government of India)',
    value: '',
    description:
      'Equipping every landowner in Pulwama with tailored 12-parameter soil health cards, mapping nutrient deficiencies and curtailing unscientific over-application of synthetic fertilizers.',
    sortOrder: 3,
  },
  {
    id: 'act-flag-4',
    section: 'activity-flagship',
    badge: 'purple',
    title: '4. Tribal Sub-Plan (TSP) & SCSP Interventions',
    value: '',
    description:
      'Supplying high-yield vegetable kits, fruit saplings, spray machinery, and specialized livestock support to Gujjar, Bakarwal, and marginalized farming communities in remote hilly reaches of Tral and Rajpora.',
    sortOrder: 4,
  },
];

const DEFAULT_LEADERS: LeaderItem[] = [
  {
    id: 'leader-1',
    name: 'Prof. Nazir Ahmad Ganai',
    role: "Hon'ble Vice Chancellor, SKUAST-Kashmir",
    subtitle: 'Patron & Chief Institutional Head · Shalimar, Srinagar',
    message:
      'Steering SKUAST-Kashmir towards technology-led mountain agriculture, high-density horticulture, and GI saffron rejuvenation across Kashmir Valley.',
    photo: '',
    initials: 'NG',
    sortOrder: 1,
  },
  {
    id: 'leader-2',
    name: 'Director of Extension, SKUAST-K',
    role: 'Directorate of Extension Education',
    subtitle: 'Administrative & Technical Oversight · Zone-I KVKs',
    message:
      'Coordinating frontline demonstrations, on-farm trials, and district KVK capacity building programs across all districts of Kashmir.',
    photo: '',
    initials: 'DE',
    sortOrder: 2,
  },
  {
    id: 'leader-3',
    name: 'Dr. Javaid Ahmad Mugloo',
    role: 'Professor & Head / Programme Coordinator',
    subtitle: 'Krishi Vigyan Kendra Pulwama · Malangpora Campus',
    message:
      'Leading KVK Pulwama’s multi-disciplinary team in technology assessment, soil diagnostics, saffron mission demos, and farmer entrepreneurship.',
    photo: KVK_ASSETS.headKvkMessage,
    initials: 'JM',
    sortOrder: 3,
  },
];

const DEFAULT_THRUST_AREAS: ThrustAreaItem[] = [
  {
    id: 'thrust-saffron',
    title: 'GI-Tagged Kashmiri Saffron (Crocus sativus)',
    subtitle: 'Pampore Karewa Plateau · Pride of Pulwama',
    badge: 'Geographical Indication (GI)',
    image: KVK_ASSETS.fieldDayFarmers,
    description:
      'District Pulwama is globally synonymous with Kashmiri Saffron (Kong/Zafran). KVK Pulwama spearheads scientific interventions under the National Saffron Mission (NSM) to restore corm health and boost stigma yields.',
    points: [
      'Selection of certified, disease-free mother corms weighing >10 grams.',
      'Pre-planting corm dip in Trichoderma viride or Carbendazim to combat Fusarium corm rot.',
      'Raised-bed configuration (width 1.5m, height 15cm) with micro-drainage channels to prevent water stagnation.',
      'Micro-sprinkler and drip-fertigation schedules during corm differentiation (August–October).',
      'Scientific post-harvest stigma detachment within 10–12 hours followed by solar tunnel drying to preserve crocin and safranal potency.',
    ],
    impactStat: 'Yield improved from 1.8 kg/ha to 5.2+ kg/ha in KVK demonstration plots',
    sortOrder: 1,
  },
  {
    id: 'thrust-apple',
    title: 'High-Density Apple Orchards & Canopy Architecture',
    subtitle: 'Clonal Rootstocks M9 & MM106 · Modern Trellis',
    badge: 'Horticulture Mission',
    image: KVK_ASSETS.appleMotherBlock,
    description:
      'Transitioning Pulwama orchardists from traditional 30-year seedling trees to dwarf, precocious High-Density Plantations yielding export-grade apples from the 2nd year.',
    points: [
      'Dwarf rootstocks (M9, Pajam, MM106) planted at intensive spacing (3.0m x 1.0m, ~3,333 trees/ha).',
      'Canopy training systems: Tall Spindle and Slender Spindle with 4-wire galvanized support trellis.',
      'Scientific spray schedule adhering strictly to SKUAST-K guidelines for Apple Scab and Alternaria blight.',
      'Dormant Horticultural Mineral Oil (HMO 2%) application for complete San Jose scale and mite eradication.',
      'Automated drip fertigation conserving 45% irrigation water in Karewa terrains.',
    ],
    impactStat: '90%+ Fruit graded A-Category with commercial returns within 24 months',
    sortOrder: 2,
  },
  {
    id: 'thrust-almond',
    title: 'Almond & Walnut Nut-Crop Value Chains',
    subtitle: 'Karewa Slopes of Tral & Rajpora',
    badge: 'Temperate Nut Crops',
    image: KVK_ASSETS.orchardDiagnostic,
    description:
      'Strengthening dryland almond orchards on undulating Karewas where irrigation is scarce, introducing high-yielding thin-shelled varieties and organic walnut processing.',
    points: [
      'Introduction of late-blooming almond varieties (Waris, Makhdoom, Nonpareil) to avoid spring frost damage.',
      'Micro-catchment rainwater harvesting in Karewa hillslopes.',
      'Grafting and top-working of wild walnuts with superior thin-shelled commercial selections.',
      'Organic biocontrol of walnut weevil and stem borer without chemical contamination.',
    ],
    impactStat: 'Frost-induced flower drop reduced by 60% with late-flowering selections',
    sortOrder: 3,
  },
  {
    id: 'thrust-cereals',
    title: 'Cereal & Oilseed Intensive Crop Rotation',
    subtitle: 'Paddy (SR-4) — Yellow Sarson Farming Systems',
    badge: 'Food & Edible Oil Security',
    image: KVK_ASSETS.fieldDayFarmers,
    description:
      'Maximizing valley land productivity by synchronizing high-yielding cold-tolerant paddy with quick-maturing mustard (Sarson) to ensure two bumper crops per year.',
    points: [
      'Popularization of Shalimar Rice-4 (SR-4) and Jhelum with high lodging resistance and blast tolerance.',
      'Timely sowing of Shalimar Sarson-2 immediately after paddy harvest to capture residual moisture.',
      'Zero-tillage / reduced tillage mustard sowing saving land preparation costs for farmers.',
      'Integrated Nutrient Management combining green manuring (dhaincha) with balanced NPK.',
    ],
    impactStat: 'Cropping intensity elevated to 200% with double cropping model',
    sortOrder: 4,
  },
  {
    id: 'thrust-livestock',
    title: 'Dairy Herd Development & Coldwater Trout Farming',
    subtitle: 'Livestock Science & Mountain Fisheries',
    badge: 'Animal Science & ARYA',
    image: KVK_ASSETS.eventsSeminar,
    description:
      'Supporting Pulwama rural households with crossbred dairy animal management, winter silage production, and tapping snow-fed stream tributaries in Tral/Aripal for commercial Rainbow Trout raceways.',
    points: [
      'Silage preparation from green maize and fodder sorghum in polythene silo pits for winter milk sustenance.',
      'Total Mixed Ration (TMR) formulation and calf vaccination schedules (FMD, Black Quarter).',
      'Scientific trout hatchery & raceway water quality management (dissolved oxygen >7 ppm).',
      'Promotion of backyard poultry (Kashmir Commercial Cross & Vanaraja) for rural women empowerment.',
    ],
    impactStat: 'Winter milk decline checked by 35% using low-cost silage technology',
    sortOrder: 5,
  },
];

const DEFAULT_OFT_DEMOS: OftDemoItem[] = [
  {
    id: 'oft-1',
    category: 'Horticulture OFT',
    title: 'Assessment of Micro-Sprinkler vs. Drip Irrigation in Saffron',
    description:
      'Testing water distribution efficiency and corm rot incidence under varied sprinkler spacings in Pampore Karewas.',
    result: 'Result: Drip irrigation reduced corm rot by 38% while improving flower yield by 24%.',
    sortOrder: 1,
  },
  {
    id: 'oft-2',
    category: 'Plant Protection OFT',
    title: 'Bio-Rational Management of Two-Spotted Spider Mite in Apple',
    description:
      'Evaluating efficacy of predatory phytoseiid mites combined with potassium soap sprays versus conventional chemical acaricides.',
    result: 'Result: Maintained mite density below economic threshold without killing natural pollinator bees.',
    sortOrder: 2,
  },
  {
    id: 'oft-3',
    category: 'Agronomy OFT',
    title: 'Zero-Tillage Mustard Sowing after Short Duration Paddy',
    description:
      'Assessing establishment and seed yield of Shalimar Sarson-2 under zero-tillage in paddy stubbles to save diesel and time.',
    result: 'Result: Saved ₹ 4,500/ha in tillage cost with statistically equivalent seed yield.',
    sortOrder: 3,
  },
];

const DEFAULT_FLD_DEMOS: FldDemoItem[] = [
  {
    id: 'fld-1',
    crop: 'Kashmiri Saffron',
    technology: '10g graded corms + Trichoderma dip + Raised beds',
    coverage: '85 farmers (20 ha)',
    demoYield: '5.40 kg/ha',
    checkYield: '2.15 kg/ha',
    percentIncrease: '+ 151%',
    sortOrder: 1,
  },
  {
    id: 'fld-2',
    crop: 'Apple (High Density)',
    technology: 'Gala on M9 with drip-fertigation & 4-wire trellis',
    coverage: '42 orchardists (15 ha)',
    demoYield: '28.5 tonnes/ha',
    checkYield: '11.0 tonnes/ha',
    percentIncrease: '+ 159%',
    sortOrder: 2,
  },
  {
    id: 'fld-3',
    crop: 'Paddy / Rice',
    technology: 'High-yielding variety Shalimar Rice-4 (SR-4)',
    coverage: '120 farmers (40 ha)',
    demoYield: '72.0 q/ha',
    checkYield: '52.5 q/ha',
    percentIncrease: '+ 37.1%',
    sortOrder: 3,
  },
  {
    id: 'fld-4',
    crop: 'Yellow Sarson',
    technology: 'Shalimar Sarson-2 + Balanced Sulphur application',
    coverage: '95 farmers (35 ha)',
    demoYield: '14.8 q/ha',
    checkYield: '9.5 q/ha',
    percentIncrease: '+ 55.7%',
    sortOrder: 4,
  },
];

const DEFAULT_MACHINERY: MachineryItem[] = [
  {
    id: 'chc-01',
    name: 'Power Tiller & Rotary Cultivator',
    model: '13 HP Diesel Walk-Behind',
    rate: '₹ 350 / hour',
    availability: 'Available',
    purpose: 'Inter-row tillage in saffron raised beds and apple orchard basins',
    sortOrder: 1,
  },
  {
    id: 'chc-02',
    name: 'Tractor-Mounted Orchard Air-Blast Sprayer',
    model: '400L Mist Blower',
    rate: '₹ 450 / hour',
    availability: 'Available',
    purpose: 'Uniform HMO dormant spray & scab control in High-Density Apple blocks',
    sortOrder: 2,
  },
  {
    id: 'chc-03',
    name: 'Motorised Brush Cutter & Pruner',
    model: '2-Stroke Backpack Unit',
    rate: '₹ 180 / day',
    availability: 'Available',
    purpose: 'Orchard floor weed clearing and high-branch pruning',
    sortOrder: 3,
  },
  {
    id: 'chc-04',
    name: 'Zero-Till Seed-cum-Fertilizer Drill',
    model: '9-Row Tractor Attachment',
    rate: '₹ 400 / hour',
    availability: 'Available',
    purpose: 'Direct sowing of Shalimar Sarson-2 after paddy harvest',
    sortOrder: 4,
  },
  {
    id: 'chc-05',
    name: 'Portable Soil Auger & Sampling Kit',
    model: 'Stainless Tubular Corer',
    rate: 'Free for Farmers',
    availability: 'Available',
    purpose: 'Scientific 15 cm & 30 cm soil sampling for Soil Health Cards',
    sortOrder: 5,
  },
  {
    id: 'chc-06',
    name: 'Solar Saffron & Fruit Tunnel Dryer',
    model: '50 kg Batch Capacity',
    rate: '₹ 150 / batch',
    availability: 'Booked',
    purpose: 'Hygienic dehydration preserving crocin potency in saffron stigmas',
    sortOrder: 6,
  },
];

const DEFAULT_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'rep-sac-28',
    title: 'Proceedings of 28th Scientific Advisory Committee (SAC) Meeting',
    date: '12 July 2025',
    category: 'SAC Proceedings',
    summary:
      'Comprehensive review of On-Farm Trials (OFT), Frontline Demonstrations (FLD), CFLD Oilseeds & Pulses, and approval of District Agricultural Action Plan 2025–26.',
    highlights: [
      '48,500+ farmers trained across District Pulwama blocks',
      'High-Density Apple Mother Block & GI Saffron rejuvenation review',
      'Convergence roadmap with Agriculture Production Deptt., Horticulture & Social Forestry',
    ],
    sortOrder: 1,
  },
  {
    id: 'rep-apr-2025',
    title: 'Annual Progress Report (APR) — KVK Pulwama',
    date: '2025 – 2026',
    category: 'Annual Report',
    summary:
      'Detailed annual compilation of technology assessment, refinement, seed & planting material production, soil health testing, and DAMU agromet advisory outreach.',
    highlights: [
      '3,820+ Frontline Demonstrations across Saffron, Apple, Paddy SR-4 & Mustard',
      '21,400+ Soil Health Cards issued for Karewa and Valley soils',
      '1,650+ Quintals quality foundation seed produced at Malangpora Instructional Farm',
    ],
    sortOrder: 2,
  },
  {
    id: 'rep-action-plan',
    title: 'District Action Plan & Vocational Training Calendar (2026)',
    date: 'April 2026 – March 2027',
    category: 'Action Plan',
    summary:
      'Approved technical workplan covering ARYA rural youth entrepreneurship, Women SHG mushroom enterprises, and Cluster Frontline Demonstrations.',
    highlights: [
      'CFLD target expansion in Pampore, Kakapora, Tral & Rajpora',
      'Specialized training modules on Apple Canopy Pruning & Apiculture',
      'Kisan Sarthi & mKisan ICT advisory synchronization',
    ],
    sortOrder: 3,
  },
];

const DEFAULT_WEATHER_BULLETIN: WeatherBulletinData = {
  bulletinNo: LATEST_ADVISORY.bulletinNo,
  title: 'District Agromet Advisory & Weather Bulletin',
  issueDate: LATEST_ADVISORY.issueDate,
  validUntil: LATEST_ADVISORY.validUntil,
  tempRange: '4°C – 16°C',
  humidity: '68% – 85%',
  rainfallChance: '55% Probability',
  windVelocity: '6 – 10 km/h',
  tempNote: 'Min – Max',
  humidityNote: 'Moderate Moisture',
  rainfallNote: 'Light Shower Expected',
  windNote: 'Calm Breeze',
  summary: LATEST_ADVISORY.summary,
};

const DEFAULT_WEATHER_CROPS: WeatherCropItem[] = LATEST_ADVISORY.details.map((d, idx) => ({
  id: `wc-${idx + 1}`,
  crop: d.crop,
  stage: d.stage,
  advisory: d.advisory,
  preventiveMeasure: d.preventiveMeasure,
  sortOrder: idx + 1,
}));

const DEFAULT_TRAININGS: TrainingCmsItem[] = TRAINING_PROGRAMS.map((t, idx) => ({
  ...t,
  sortOrder: idx + 1,
}));

const DEFAULT_SUCCESS_STORIES: SuccessStoryCmsItem[] = SUCCESS_STORIES.map((s, idx) => ({
  ...s,
  sortOrder: idx + 1,
}));

const DEFAULT_STAFF_MEMBERS: StaffCmsItem[] = STAFF_MEMBERS.map((s, idx) => ({
  ...s,
  phone: s.phone || '',
  sortOrder: idx + 1,
}));

const DEFAULT_GALLERY_ITEMS: GalleryCmsItem[] = PHOTO_GALLERY.map((g, idx) => ({
  ...g,
  sortOrder: idx + 1,
}));

const BOOTSTRAPPED_ADMIN_EMAIL = 'pcpulwama@gmail.com';
const CMS_SYNC_CHANNEL = 'kvk-pulwama-cms-sync';
const CMS_SYNC_STORAGE_KEY = 'kvk_pulwama_cms_sync_ts';
const STARTUP_SYNC_TTL_MS = 3 * 60 * 1000;

const LEGACY_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/hero_apple_mother_block_1796966893975.jpg': KVK_ASSETS.appleMotherBlock,
  '/src/assets/images/hero_saffron_karewa_1796966893721.jpg': KVK_ASSETS.saffronKarewa,
  '/src/assets/images/head_kvk_message_1796966894854.jpg': KVK_ASSETS.headKvkMessage,
  '/src/assets/images/field_day_farmers_1796966894910.jpg': KVK_ASSETS.fieldDayFarmers,
  '/src/assets/images/orchard_diagnostic_1796966895433.jpg': KVK_ASSETS.orchardDiagnostic,
  '/src/assets/images/kvk_events_seminar_1796966894700.jpg': KVK_ASSETS.eventsSeminar,
};

export function resolveKvkAssetUrl(raw: string | undefined): string {
  if (!raw) return '';
  return LEGACY_ASSET_MAP[raw] ?? raw;
}

function sanitizeId(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return cleaned || `item-${Date.now()}`;
}

function mapSiteConfigDoc(d: Record<string, unknown>): SiteConfigData {
  return {
    shortName: typeof d.shortName === 'string' ? d.shortName : DEFAULT_SITE_CONFIG.shortName,
    narsStatement: typeof d.narsStatement === 'string' ? d.narsStatement : DEFAULT_SITE_CONFIG.narsStatement,
    headName: typeof d.headName === 'string' ? d.headName : DEFAULT_SITE_CONFIG.headName,
    headRole: typeof d.headRole === 'string' ? d.headRole : DEFAULT_SITE_CONFIG.headRole,
    headMessage: typeof d.headMessage === 'string' ? d.headMessage : DEFAULT_SITE_CONFIG.headMessage,
    headImage: typeof d.headImage === 'string' ? resolveKvkAssetUrl(d.headImage) : '',
    headVideoUrl: typeof d.headVideoUrl === 'string' ? d.headVideoUrl : '',
    aboutGenesis: typeof d.aboutGenesis === 'string' ? d.aboutGenesis : DEFAULT_SITE_CONFIG.aboutGenesis,
    aboutHeaderDesc:
      typeof d.aboutHeaderDesc === 'string' ? d.aboutHeaderDesc : DEFAULT_SITE_CONFIG.aboutHeaderDesc,
    aboutSecondPara:
      typeof d.aboutSecondPara === 'string' ? d.aboutSecondPara : DEFAULT_SITE_CONFIG.aboutSecondPara,
    agroClimaticZone:
      typeof d.agroClimaticZone === 'string' ? d.agroClimaticZone : DEFAULT_SITE_CONFIG.agroClimaticZone,
    districtArea: typeof d.districtArea === 'string' ? d.districtArea : DEFAULT_SITE_CONFIG.districtArea,
    districtAltitude:
      typeof d.districtAltitude === 'string' ? d.districtAltitude : DEFAULT_SITE_CONFIG.districtAltitude,
    districtRainfall:
      typeof d.districtRainfall === 'string' ? d.districtRainfall : DEFAULT_SITE_CONFIG.districtRainfall,
    districtSoils: typeof d.districtSoils === 'string' ? d.districtSoils : DEFAULT_SITE_CONFIG.districtSoils,
    districtCrops: typeof d.districtCrops === 'string' ? d.districtCrops : DEFAULT_SITE_CONFIG.districtCrops,
    phone: typeof d.phone === 'string' ? d.phone : DEFAULT_SITE_CONFIG.phone,
    mobile: typeof d.mobile === 'string' ? d.mobile : DEFAULT_SITE_CONFIG.mobile,
    email: typeof d.email === 'string' ? d.email : DEFAULT_SITE_CONFIG.email,
    altEmail: typeof d.altEmail === 'string' ? d.altEmail : DEFAULT_SITE_CONFIG.altEmail,
    tollFree: typeof d.tollFree === 'string' ? d.tollFree : DEFAULT_SITE_CONFIG.tollFree,
    address: typeof d.address === 'string' ? d.address : DEFAULT_SITE_CONFIG.address,
    hours: typeof d.hours === 'string' ? d.hours : DEFAULT_SITE_CONFIG.hours,
    soilSampleHours:
      typeof d.soilSampleHours === 'string' ? d.soilSampleHours : DEFAULT_SITE_CONFIG.soilSampleHours,
    campusLocationNote:
      typeof d.campusLocationNote === 'string'
        ? d.campusLocationNote
        : DEFAULT_SITE_CONFIG.campusLocationNote,
    routeNote: typeof d.routeNote === 'string' ? d.routeNote : DEFAULT_SITE_CONFIG.routeNote,
    mapsUrl: typeof d.mapsUrl === 'string' ? d.mapsUrl : DEFAULT_SITE_CONFIG.mapsUrl,
    farmersTrained:
      typeof d.farmersTrained === 'string' ? d.farmersTrained : DEFAULT_SITE_CONFIG.farmersTrained,
    fldConducted: typeof d.fldConducted === 'string' ? d.fldConducted : DEFAULT_SITE_CONFIG.fldConducted,
    soilSamplesTested:
      typeof d.soilSamplesTested === 'string' ? d.soilSamplesTested : DEFAULT_SITE_CONFIG.soilSamplesTested,
    seedSuppliedQuintals:
      typeof d.seedSuppliedQuintals === 'string'
        ? d.seedSuppliedQuintals
        : DEFAULT_SITE_CONFIG.seedSuppliedQuintals,
    villagesAdopted:
      typeof d.villagesAdopted === 'string' ? d.villagesAdopted : DEFAULT_SITE_CONFIG.villagesAdopted,
    extensionActivities:
      typeof d.extensionActivities === 'string'
        ? d.extensionActivities
        : DEFAULT_SITE_CONFIG.extensionActivities,
  };
}

function buildConfigPayload(next: SiteConfigData, uid: string) {
  return {
    shortName: next.shortName.trim().slice(0, 100),
    narsStatement: next.narsStatement.trim().slice(0, 800),
    headName: next.headName.trim().slice(0, 120),
    headRole: next.headRole.trim().slice(0, 150),
    headMessage: next.headMessage.trim().slice(0, 2000),
    headImage: (next.headImage || '').trim().slice(0, 800000),
    headVideoUrl: (next.headVideoUrl || '').trim().slice(0, 500),
    aboutGenesis: next.aboutGenesis.trim().slice(0, 2000),
    aboutHeaderDesc: (next.aboutHeaderDesc || '').trim().slice(0, 1000),
    aboutSecondPara: (next.aboutSecondPara || '').trim().slice(0, 1500),
    agroClimaticZone: (next.agroClimaticZone || '').trim().slice(0, 180),
    districtArea: (next.districtArea || '').trim().slice(0, 80),
    districtAltitude: (next.districtAltitude || '').trim().slice(0, 80),
    districtRainfall: (next.districtRainfall || '').trim().slice(0, 80),
    districtSoils: (next.districtSoils || '').trim().slice(0, 200),
    districtCrops: (next.districtCrops || '').trim().slice(0, 400),
    phone: next.phone.trim().slice(0, 40),
    mobile: next.mobile.trim().slice(0, 40),
    email: next.email.trim().slice(0, 120),
    altEmail: (next.altEmail || '').trim().slice(0, 120),
    tollFree: (next.tollFree || '').trim().slice(0, 80),
    address: next.address.trim().slice(0, 300),
    hours: next.hours.trim().slice(0, 160),
    soilSampleHours: (next.soilSampleHours || '').trim().slice(0, 160),
    campusLocationNote: (next.campusLocationNote || '').trim().slice(0, 300),
    routeNote: (next.routeNote || '').trim().slice(0, 300),
    mapsUrl: (next.mapsUrl || '').trim().slice(0, 300),
    farmersTrained: next.farmersTrained.trim().slice(0, 30),
    fldConducted: next.fldConducted.trim().slice(0, 30),
    soilSamplesTested: next.soilSamplesTested.trim().slice(0, 30),
    seedSuppliedQuintals: next.seedSuppliedQuintals.trim().slice(0, 30),
    villagesAdopted: next.villagesAdopted.trim().slice(0, 30),
    extensionActivities: next.extensionActivities.trim().slice(0, 30),
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  };
}

function mapWeatherBulletinDoc(d: Record<string, unknown>): WeatherBulletinData {
  return {
    bulletinNo: typeof d.bulletinNo === 'string' ? d.bulletinNo : DEFAULT_WEATHER_BULLETIN.bulletinNo,
    title: typeof d.title === 'string' ? d.title : DEFAULT_WEATHER_BULLETIN.title,
    issueDate: typeof d.issueDate === 'string' ? d.issueDate : DEFAULT_WEATHER_BULLETIN.issueDate,
    validUntil: typeof d.validUntil === 'string' ? d.validUntil : DEFAULT_WEATHER_BULLETIN.validUntil,
    tempRange: typeof d.tempRange === 'string' ? d.tempRange : DEFAULT_WEATHER_BULLETIN.tempRange,
    humidity: typeof d.humidity === 'string' ? d.humidity : DEFAULT_WEATHER_BULLETIN.humidity,
    rainfallChance:
      typeof d.rainfallChance === 'string' ? d.rainfallChance : DEFAULT_WEATHER_BULLETIN.rainfallChance,
    windVelocity:
      typeof d.windVelocity === 'string' ? d.windVelocity : DEFAULT_WEATHER_BULLETIN.windVelocity,
    tempNote: typeof d.tempNote === 'string' ? d.tempNote : DEFAULT_WEATHER_BULLETIN.tempNote,
    humidityNote: typeof d.humidityNote === 'string' ? d.humidityNote : DEFAULT_WEATHER_BULLETIN.humidityNote,
    rainfallNote: typeof d.rainfallNote === 'string' ? d.rainfallNote : DEFAULT_WEATHER_BULLETIN.rainfallNote,
    windNote: typeof d.windNote === 'string' ? d.windNote : DEFAULT_WEATHER_BULLETIN.windNote,
    summary: typeof d.summary === 'string' ? d.summary : DEFAULT_WEATHER_BULLETIN.summary,
  };
}

function broadcastCmsUpdate() {
  if (typeof window === 'undefined') return;
  try {
    if ('BroadcastChannel' in window) {
      const ch = new BroadcastChannel(CMS_SYNC_CHANNEL);
      ch.postMessage({ type: 'CMS_UPDATED', ts: Date.now() });
      ch.close();
    }
  } catch {
    // Ignore BroadcastChannel unavailability
  }
  try {
    window.localStorage.setItem(CMS_SYNC_STORAGE_KEY, String(Date.now()));
  } catch {
    // Ignore storage restriction
  }
}

interface CmsSnapshotData {
  siteConfig: SiteConfigData;
  heroSlides: HeroSlideItem[];
  frontCards: FrontCardItem[];
  majorEvents: MajorEventItem[];
  notices: NoticeItem[];
  seedStock: SeedStockItem[];
  infoCards: InfoCardItem[];
  leaders: LeaderItem[];
  thrustAreas: ThrustAreaItem[];
  oftDemos: OftDemoItem[];
  fldDemos: FldDemoItem[];
  trainings: TrainingCmsItem[];
  successStories: SuccessStoryCmsItem[];
  machinery: MachineryItem[];
  staffMembers: StaffCmsItem[];
  publications: PublicationItem[];
  galleryItems: GalleryCmsItem[];
  weatherBulletin: WeatherBulletinData;
  weatherCrops: WeatherCropItem[];
}

interface KvkCmsContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  loadingCms: boolean;
  hasCustomFirestoreData: boolean;
  quotaExceeded: boolean;
  cmsSyncError: string | null;
  lastUpdatedLabel: string;
  siteConfig: SiteConfigData;
  heroSlides: HeroSlideItem[];
  frontCards: FrontCardItem[];
  majorEvents: MajorEventItem[];
  notices: NoticeItem[];
  seedStock: SeedStockItem[];
  infoCards: InfoCardItem[];
  leaders: LeaderItem[];
  thrustAreas: ThrustAreaItem[];
  oftDemos: OftDemoItem[];
  fldDemos: FldDemoItem[];
  trainings: TrainingCmsItem[];
  successStories: SuccessStoryCmsItem[];
  machinery: MachineryItem[];
  staffMembers: StaffCmsItem[];
  publications: PublicationItem[];
  galleryItems: GalleryCmsItem[];
  weatherBulletin: WeatherBulletinData;
  weatherCrops: WeatherCropItem[];
  admins: AdminRecord[];
  signInAdminWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  refreshCmsData: () => Promise<void>;
  publishWebsiteChanges: (configOverride?: SiteConfigData) => Promise<void>;
  seedDefaultContent: () => Promise<void>;
  saveSiteConfig: (next: SiteConfigData) => Promise<void>;
  saveHeroSlide: (slide: Omit<HeroSlideItem, 'id'> & { id?: string }) => Promise<void>;
  deleteHeroSlide: (id: string) => Promise<void>;
  saveFrontCard: (card: Omit<FrontCardItem, 'id'> & { id?: string }) => Promise<void>;
  deleteFrontCard: (id: string) => Promise<void>;
  saveMajorEvent: (evt: Omit<MajorEventItem, 'id'> & { id?: string }) => Promise<void>;
  deleteMajorEvent: (id: string) => Promise<void>;
  saveNotice: (notice: Omit<NoticeItem, 'id'> & { id?: string }) => Promise<void>;
  deleteNotice: (id: string) => Promise<void>;
  saveSeedStockItem: (seed: Omit<SeedStockItem, 'id'> & { id?: string }) => Promise<void>;
  deleteSeedStockItem: (id: string) => Promise<void>;
  saveInfoCard: (card: Omit<InfoCardItem, 'id'> & { id?: string }) => Promise<void>;
  deleteInfoCard: (id: string) => Promise<void>;
  saveLeader: (leader: Omit<LeaderItem, 'id'> & { id?: string }) => Promise<void>;
  deleteLeader: (id: string) => Promise<void>;
  saveThrustArea: (area: Omit<ThrustAreaItem, 'id'> & { id?: string }) => Promise<void>;
  deleteThrustArea: (id: string) => Promise<void>;
  saveOftDemo: (oft: Omit<OftDemoItem, 'id'> & { id?: string }) => Promise<void>;
  deleteOftDemo: (id: string) => Promise<void>;
  saveFldDemo: (fld: Omit<FldDemoItem, 'id'> & { id?: string }) => Promise<void>;
  deleteFldDemo: (id: string) => Promise<void>;
  saveTraining: (training: Omit<TrainingCmsItem, 'id'> & { id?: string }) => Promise<void>;
  deleteTraining: (id: string) => Promise<void>;
  saveSuccessStory: (story: Omit<SuccessStoryCmsItem, 'id'> & { id?: string }) => Promise<void>;
  deleteSuccessStory: (id: string) => Promise<void>;
  saveMachineryItem: (item: Omit<MachineryItem, 'id'> & { id?: string }) => Promise<void>;
  deleteMachineryItem: (id: string) => Promise<void>;
  saveStaffMember: (staff: Omit<StaffCmsItem, 'id'> & { id?: string }) => Promise<void>;
  deleteStaffMember: (id: string) => Promise<void>;
  savePublication: (pub: Omit<PublicationItem, 'id'> & { id?: string }) => Promise<void>;
  deletePublication: (id: string) => Promise<void>;
  saveGalleryItem: (item: Omit<GalleryCmsItem, 'id'> & { id?: string }) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  saveWeatherBulletin: (next: WeatherBulletinData) => Promise<void>;
  saveWeatherCrop: (crop: Omit<WeatherCropItem, 'id'> & { id?: string }) => Promise<void>;
  deleteWeatherCrop: (id: string) => Promise<void>;
  loadAdmins: () => Promise<void>;
  addAdminUser: (uid: string, email: string, displayName: string) => Promise<void>;
  removeAdminUser: (uid: string) => Promise<void>;
}

const KvkCmsContext = createContext<KvkCmsContextValue | null>(null);

export const KvkCmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loadingCms, setLoadingCms] = useState(true);
  const [hasCustomFirestoreData, setHasCustomFirestoreData] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [cmsSyncError, setCmsSyncError] = useState<string | null>(null);
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState<string>('12/11/2026');

  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [heroSlides, setHeroSlides] = useState<HeroSlideItem[]>([]);
  const [frontCards, setFrontCards] = useState<FrontCardItem[]>(DEFAULT_FRONT_CARDS);
  const [majorEvents, setMajorEvents] = useState<MajorEventItem[]>(MAJOR_EVENTS);
  const [notices, setNotices] = useState<NoticeItem[]>(LATEST_NOTICES);
  const [seedStock, setSeedStock] = useState<SeedStockItem[]>(SEED_STOCK_INVENTORY);

  const [infoCards, setInfoCards] = useState<InfoCardItem[]>(DEFAULT_INFO_CARDS);
  const [leaders, setLeaders] = useState<LeaderItem[]>(DEFAULT_LEADERS);
  const [thrustAreas, setThrustAreas] = useState<ThrustAreaItem[]>(DEFAULT_THRUST_AREAS);
  const [oftDemos, setOftDemos] = useState<OftDemoItem[]>(DEFAULT_OFT_DEMOS);
  const [fldDemos, setFldDemos] = useState<FldDemoItem[]>(DEFAULT_FLD_DEMOS);
  const [trainings, setTrainings] = useState<TrainingCmsItem[]>(DEFAULT_TRAININGS);
  const [successStories, setSuccessStories] = useState<SuccessStoryCmsItem[]>(DEFAULT_SUCCESS_STORIES);
  const [machinery, setMachinery] = useState<MachineryItem[]>(DEFAULT_MACHINERY);
  const [staffMembers, setStaffMembers] = useState<StaffCmsItem[]>(DEFAULT_STAFF_MEMBERS);
  const [publications, setPublications] = useState<PublicationItem[]>(DEFAULT_PUBLICATIONS);
  const [galleryItems, setGalleryItems] = useState<GalleryCmsItem[]>(DEFAULT_GALLERY_ITEMS);
  const [weatherBulletin, setWeatherBulletin] = useState<WeatherBulletinData>(DEFAULT_WEATHER_BULLETIN);
  const [weatherCrops, setWeatherCrops] = useState<WeatherCropItem[]>(DEFAULT_WEATHER_CROPS);

  const [admins, setAdmins] = useState<AdminRecord[]>([]);

  const hasConfigInDbRef = useRef(false);
  const hasCustomDataRef = useRef(false);
  const quotaExceededRef = useRef(false);
  const seededCollectionsRef = useRef<Set<string>>(new Set());
  const latestSnapshotRef = useRef<CmsSnapshotData>({
    siteConfig: DEFAULT_SITE_CONFIG,
    heroSlides: [],
    frontCards: DEFAULT_FRONT_CARDS,
    majorEvents: MAJOR_EVENTS,
    notices: LATEST_NOTICES,
    seedStock: SEED_STOCK_INVENTORY,
    infoCards: DEFAULT_INFO_CARDS,
    leaders: DEFAULT_LEADERS,
    thrustAreas: DEFAULT_THRUST_AREAS,
    oftDemos: DEFAULT_OFT_DEMOS,
    fldDemos: DEFAULT_FLD_DEMOS,
    trainings: DEFAULT_TRAININGS,
    successStories: DEFAULT_SUCCESS_STORIES,
    machinery: DEFAULT_MACHINERY,
    staffMembers: DEFAULT_STAFF_MEMBERS,
    publications: DEFAULT_PUBLICATIONS,
    galleryItems: DEFAULT_GALLERY_ITEMS,
    weatherBulletin: DEFAULT_WEATHER_BULLETIN,
    weatherCrops: DEFAULT_WEATHER_CROPS,
  });

  const applySnapshotToState = useCallback((snap: CmsSnapshotData, updatedLabel?: string) => {
    latestSnapshotRef.current = snap;
    setSiteConfig(snap.siteConfig);
    setHeroSlides(snap.heroSlides);
    setFrontCards(snap.frontCards);
    setMajorEvents(snap.majorEvents);
    setNotices(snap.notices);
    setSeedStock(snap.seedStock);
    setInfoCards(snap.infoCards);
    setLeaders(snap.leaders);
    setThrustAreas(snap.thrustAreas);
    setOftDemos(snap.oftDemos);
    setFldDemos(snap.fldDemos);
    setTrainings(snap.trainings);
    setSuccessStories(snap.successStories);
    setMachinery(snap.machinery);
    setStaffMembers(snap.staffMembers);
    setPublications(snap.publications);
    setGalleryItems(snap.galleryItems);
    setWeatherBulletin(snap.weatherBulletin);
    setWeatherCrops(snap.weatherCrops);
    if (updatedLabel) setLastUpdatedLabel(updatedLabel);
  }, []);

  const persistPartialSnapshot = useCallback(
    (partial: Partial<CmsSnapshotData>, updatedLabel?: string) => {
      const nextSnap: CmsSnapshotData = {
        ...latestSnapshotRef.current,
        ...partial,
      };
      latestSnapshotRef.current = nextSnap;
      const label = updatedLabel || new Date().toLocaleDateString('en-GB');
      setLastUpdatedLabel(label);
      setHasCustomFirestoreData(true);
      hasCustomDataRef.current = true;
      void saveCmsSnapshot(nextSnap, label);
    },
    []
  );

  // Track Firebase Auth + verified Admin status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.emailVerified) {
        if (currentUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
          setIsAdmin(true);
        } else {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
            setIsAdmin(adminSnap.exists() && adminSnap.data()?.role === 'admin');
          } catch {
            setIsAdmin(false);
          }
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // One-time / manual refresh across all collections (falls back to persistent Firestore/IndexedDB cache if quota exceeded)
  const refreshCmsData = useCallback(async () => {
    setLoadingCms(true);
    try {
      const readDocWithCacheFallback = async (pathSegs: [string, string]) => {
        const ref = doc(db, pathSegs[0], pathSegs[1]);
        try {
          return await getDoc(ref);
        } catch (err) {
          try {
            return await getDocFromCache(ref);
          } catch {
            throw err;
          }
        }
      };

      const readQueryWithCacheFallback = async (q: Query<DocumentData>) => {
        try {
          return await getDocs(q);
        } catch (err) {
          try {
            return await getDocsFromCache(q);
          } catch {
            throw err;
          }
        }
      };

      const results = await Promise.allSettled([
        readDocWithCacheFallback(['siteConfig', 'main']),
        readQueryWithCacheFallback(query(collection(db, 'heroSlides'), orderBy('sortOrder', 'asc'), limit(20))),
        readQueryWithCacheFallback(query(collection(db, 'frontCards'), orderBy('sortOrder', 'asc'), limit(12))),
        readQueryWithCacheFallback(query(collection(db, 'events'), orderBy('createdAt', 'desc'), limit(30))),
        readQueryWithCacheFallback(query(collection(db, 'notices'), orderBy('createdAt', 'desc'), limit(30))),
        readQueryWithCacheFallback(query(collection(db, 'seedStock'), orderBy('createdAt', 'desc'), limit(50))),
        readQueryWithCacheFallback(query(collection(db, 'infoCards'), orderBy('sortOrder', 'asc'), limit(60))),
        readQueryWithCacheFallback(query(collection(db, 'leaders'), orderBy('sortOrder', 'asc'), limit(20))),
        readQueryWithCacheFallback(query(collection(db, 'thrustAreas'), orderBy('sortOrder', 'asc'), limit(20))),
        readQueryWithCacheFallback(query(collection(db, 'oftDemos'), orderBy('sortOrder', 'asc'), limit(30))),
        readQueryWithCacheFallback(query(collection(db, 'fldDemos'), orderBy('sortOrder', 'asc'), limit(30))),
        readQueryWithCacheFallback(query(collection(db, 'trainings'), orderBy('sortOrder', 'asc'), limit(40))),
        readQueryWithCacheFallback(query(collection(db, 'successStories'), orderBy('sortOrder', 'asc'), limit(30))),
        readQueryWithCacheFallback(query(collection(db, 'machinery'), orderBy('sortOrder', 'asc'), limit(30))),
        readQueryWithCacheFallback(query(collection(db, 'staffMembers'), orderBy('sortOrder', 'asc'), limit(40))),
        readQueryWithCacheFallback(query(collection(db, 'publications'), orderBy('sortOrder', 'asc'), limit(30))),
        readQueryWithCacheFallback(query(collection(db, 'galleryItems'), orderBy('sortOrder', 'asc'), limit(60))),
        readDocWithCacheFallback(['weatherAdvisory', 'current']),
        readQueryWithCacheFallback(query(collection(db, 'weatherCrops'), orderBy('sortOrder', 'asc'), limit(20))),
      ]);

      let hitQuota = false;
      let hitPermission: unknown = null;
      for (const r of results) {
        if (r.status === 'rejected') {
          if (isQuotaExceededError(r.reason)) {
            hitQuota = true;
          } else if (
            r.reason instanceof Error &&
            r.reason.message.toLowerCase().includes('permission')
          ) {
            hitPermission = r.reason;
          }
        }
      }

      if (hitPermission) {
        handleFirestoreError(hitPermission, OperationType.LIST, 'cms-collections');
      }

      const [
        configRes,
        slidesRes,
        cardsRes,
        eventsRes,
        noticesRes,
        seedsRes,
        infoCardsRes,
        leadersRes,
        thrustRes,
        oftRes,
        fldRes,
        trainingsRes,
        storiesRes,
        machineryRes,
        staffRes,
        pubsRes,
        galleryRes,
        weatherBullRes,
        weatherCropsRes,
      ] = results;

      const nextSnap: CmsSnapshotData = { ...latestSnapshotRef.current };
      let nextUpdatedLabel = '';
      let anyCustom = hasCustomDataRef.current;

      const val = <T,>(r: PromiseSettledResult<T>): T | null =>
        r.status === 'fulfilled' ? r.value : null;

      const configSnap = val(configRes);
      const slidesSnap = val(slidesRes);
      const cardsSnap = val(cardsRes);
      const eventsSnap = val(eventsRes);
      const noticesSnap = val(noticesRes);
      const seedsSnap = val(seedsRes);
      const infoCardsSnap = val(infoCardsRes);
      const leadersSnap = val(leadersRes);
      const thrustSnap = val(thrustRes);
      const oftSnap = val(oftRes);
      const fldSnap = val(fldRes);
      const trainingsSnap = val(trainingsRes);
      const storiesSnap = val(storiesRes);
      const machinerySnap = val(machineryRes);
      const staffSnap = val(staffRes);
      const pubsSnap = val(pubsRes);
      const gallerySnap = val(galleryRes);
      const weatherBullSnap = val(weatherBullRes);
      const weatherCropsSnap = val(weatherCropsRes);

      if (configSnap?.exists()) {
        anyCustom = true;
        hasConfigInDbRef.current = true;
        const d = configSnap.data();
        nextSnap.siteConfig = mapSiteConfigDoc(d);
        if (d.updatedAt instanceof Timestamp) {
          nextUpdatedLabel = d.updatedAt.toDate().toLocaleDateString('en-GB');
        }
      }

      if (slidesSnap) {
        if (!slidesSnap.empty) {
          anyCustom = true;
          seededCollectionsRef.current.add('heroSlides');
          nextSnap.heroSlides = slidesSnap.docs.map((docSnap) => ({
            id: docSnap.id,
            kicker: docSnap.data().kicker ?? '',
            titleLine1: docSnap.data().titleLine1 ?? '',
            titleLine2: docSnap.data().titleLine2 ?? '',
            description: docSnap.data().description ?? '',
            image: resolveKvkAssetUrl(docSnap.data().image),
            alt: docSnap.data().alt ?? '',
            imageFit: docSnap.data().imageFit ?? 'auto',
            sortOrder: docSnap.data().sortOrder ?? 1,
          }));
        } else if (!hitQuota) {
          nextSnap.heroSlides = [];
        }
      }

      if (cardsSnap && !cardsSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('frontCards');
        nextSnap.frontCards = cardsSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          title: docSnap.data().title ?? '',
          description: docSnap.data().description ?? '',
          image: resolveKvkAssetUrl(docSnap.data().image),
          alt: docSnap.data().alt ?? '',
          ctaLabel: docSnap.data().ctaLabel ?? 'Know More',
          actionType: docSnap.data().actionType === 'ask-expert' ? 'ask-expert' : 'tab',
          targetTab: docSnap.data().targetTab ?? 'about',
          isPhone: Boolean(docSnap.data().isPhone),
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (eventsSnap) {
        if (!eventsSnap.empty) {
          anyCustom = true;
          seededCollectionsRef.current.add('events');
          const mappedEvents = eventsSnap.docs.map((docSnap, idx) => {
            const d = docSnap.data();
            return {
              item: {
                id: docSnap.id,
                title: d.title,
                date: d.date,
                summary: d.summary,
                fullReport: d.fullReport,
                venue: d.venue,
                collaborators: d.collaborators,
                image: resolveKvkAssetUrl(d.image || ''),
                customGraphic:
                  d.customGraphic === 'viksit-krishi' ? ('viksit-krishi' as const) : undefined,
                sortOrder: typeof d.sortOrder === 'number' ? d.sortOrder : undefined,
              },
              idx,
            };
          });
          mappedEvents.sort(
            (a, b) => (a.item.sortOrder ?? 10000 + a.idx) - (b.item.sortOrder ?? 10000 + b.idx)
          );
          nextSnap.majorEvents = mappedEvents.map((e) => e.item);
        } else if (hasConfigInDbRef.current && !hitQuota) {
          nextSnap.majorEvents = [];
        }
      }

      if (noticesSnap) {
        if (!noticesSnap.empty) {
          anyCustom = true;
          seededCollectionsRef.current.add('notices');
          nextSnap.notices = noticesSnap.docs.map((docSnap) => ({
            id: docSnap.id,
            title: docSnap.data().title,
            date: docSnap.data().date,
            category: docSnap.data().category,
          }));
        } else if (hasConfigInDbRef.current && !hitQuota) {
          nextSnap.notices = [];
        }
      }

      if (seedsSnap) {
        if (!seedsSnap.empty) {
          anyCustom = true;
          seededCollectionsRef.current.add('seedStock');
          nextSnap.seedStock = seedsSnap.docs.map((docSnap) => ({
            id: docSnap.id,
            crop: docSnap.data().crop,
            variety: docSnap.data().variety,
            category: docSnap.data().category,
            availableQty: docSnap.data().availableQty,
            unitPrice: docSnap.data().unitPrice,
            unit: docSnap.data().unit,
            season: docSnap.data().season,
            status: docSnap.data().status,
          }));
        } else if (hasConfigInDbRef.current && !hitQuota) {
          nextSnap.seedStock = [];
        }
      }

      if (infoCardsSnap && !infoCardsSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('infoCards');
        nextSnap.infoCards = infoCardsSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          section: docSnap.data().section,
          badge: docSnap.data().badge ?? '',
          title: docSnap.data().title ?? '',
          value: docSnap.data().value ?? '',
          description: docSnap.data().description ?? '',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (leadersSnap && !leadersSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('leaders');
        nextSnap.leaders = leadersSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          name: docSnap.data().name ?? '',
          role: docSnap.data().role ?? '',
          subtitle: docSnap.data().subtitle ?? '',
          message: docSnap.data().message ?? '',
          photo: resolveKvkAssetUrl(docSnap.data().photo || ''),
          initials: docSnap.data().initials ?? 'KV',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (thrustSnap && !thrustSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('thrustAreas');
        nextSnap.thrustAreas = thrustSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          title: docSnap.data().title ?? '',
          subtitle: docSnap.data().subtitle ?? '',
          badge: docSnap.data().badge ?? '',
          image: resolveKvkAssetUrl(docSnap.data().image || ''),
          description: docSnap.data().description ?? '',
          points: Array.isArray(docSnap.data().points) ? docSnap.data().points : [],
          impactStat: docSnap.data().impactStat ?? '',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (oftSnap && !oftSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('oftDemos');
        nextSnap.oftDemos = oftSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          category: docSnap.data().category ?? '',
          title: docSnap.data().title ?? '',
          description: docSnap.data().description ?? '',
          result: docSnap.data().result ?? '',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (fldSnap && !fldSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('fldDemos');
        nextSnap.fldDemos = fldSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          crop: docSnap.data().crop ?? '',
          technology: docSnap.data().technology ?? '',
          coverage: docSnap.data().coverage ?? '',
          demoYield: docSnap.data().demoYield ?? '',
          checkYield: docSnap.data().checkYield ?? '',
          percentIncrease: docSnap.data().percentIncrease ?? '',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (trainingsSnap && !trainingsSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('trainings');
        nextSnap.trainings = trainingsSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          title: docSnap.data().title ?? '',
          category: docSnap.data().category ?? 'Farmers',
          startDate: docSnap.data().startDate ?? '',
          endDate: docSnap.data().endDate ?? '',
          duration: docSnap.data().duration ?? '',
          venue: docSnap.data().venue ?? '',
          coordinator: docSnap.data().coordinator ?? '',
          totalSeats: Number(docSnap.data().totalSeats) || 30,
          availableSeats: Number(docSnap.data().availableSeats) || 0,
          eligibility: docSnap.data().eligibility ?? '',
          status: docSnap.data().status ?? 'Open',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (storiesSnap && !storiesSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('successStories');
        nextSnap.successStories = storiesSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          farmerName: docSnap.data().farmerName ?? '',
          village: docSnap.data().village ?? '',
          enterprise: docSnap.data().enterprise ?? '',
          innovation: docSnap.data().innovation ?? '',
          annualIncomeBefore: docSnap.data().annualIncomeBefore ?? '',
          annualIncomeAfter: docSnap.data().annualIncomeAfter ?? '',
          impact: docSnap.data().impact ?? '',
          image: resolveKvkAssetUrl(docSnap.data().image || ''),
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (machinerySnap && !machinerySnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('machinery');
        nextSnap.machinery = machinerySnap.docs.map((docSnap) => ({
          id: docSnap.id,
          name: docSnap.data().name ?? '',
          model: docSnap.data().model ?? '',
          rate: docSnap.data().rate ?? '',
          availability: docSnap.data().availability === 'Booked' ? 'Booked' : 'Available',
          purpose: docSnap.data().purpose ?? '',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (staffSnap && !staffSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('staffMembers');
        nextSnap.staffMembers = staffSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          name: docSnap.data().name ?? '',
          designation: docSnap.data().designation ?? '',
          discipline: docSnap.data().discipline ?? '',
          qualification: docSnap.data().qualification ?? '',
          email: docSnap.data().email ?? '',
          phone: docSnap.data().phone ?? '',
          photoUrl: resolveKvkAssetUrl(docSnap.data().photoUrl || ''),
          specialization: docSnap.data().specialization ?? '',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (pubsSnap && !pubsSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('publications');
        nextSnap.publications = pubsSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          title: docSnap.data().title ?? '',
          date: docSnap.data().date ?? '',
          category: docSnap.data().category ?? '',
          summary: docSnap.data().summary ?? '',
          highlights: Array.isArray(docSnap.data().highlights) ? docSnap.data().highlights : [],
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (gallerySnap && !gallerySnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('galleryItems');
        nextSnap.galleryItems = gallerySnap.docs.map((docSnap) => ({
          id: docSnap.id,
          title: docSnap.data().title ?? '',
          category: docSnap.data().category ?? 'Labs & Farm',
          url: resolveKvkAssetUrl(docSnap.data().url || ''),
          date: docSnap.data().date ?? '',
          description: docSnap.data().description ?? '',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      if (weatherBullSnap?.exists()) {
        anyCustom = true;
        nextSnap.weatherBulletin = mapWeatherBulletinDoc(weatherBullSnap.data());
      }

      if (weatherCropsSnap && !weatherCropsSnap.empty) {
        anyCustom = true;
        seededCollectionsRef.current.add('weatherCrops');
        nextSnap.weatherCrops = weatherCropsSnap.docs.map((docSnap) => ({
          id: docSnap.id,
          crop: docSnap.data().crop ?? '',
          stage: docSnap.data().stage ?? '',
          advisory: docSnap.data().advisory ?? '',
          preventiveMeasure: docSnap.data().preventiveMeasure ?? '',
          sortOrder: docSnap.data().sortOrder ?? 1,
        }));
      }

      applySnapshotToState(nextSnap, nextUpdatedLabel || undefined);
      setHasCustomFirestoreData(anyCustom);
      hasCustomDataRef.current = anyCustom;

      if (anyCustom) {
        void saveCmsSnapshot(
          nextSnap,
          nextUpdatedLabel || new Date().toLocaleDateString('en-GB'),
          !hitQuota
        );
      }

      if (hitQuota) {
        quotaExceededRef.current = true;
        setQuotaExceeded(true);
        setCmsSyncError(
          'Daily free-tier Firestore read limit exceeded. All saved edits remain safely stored in Firebase and will reload once quota resets (12:00 AM Pacific Time / ~1:30 PM IST) or this database is upgraded.'
        );
      } else {
        quotaExceededRef.current = false;
        setQuotaExceeded(false);
        setCmsSyncError(null);
      }
    } catch (error) {
      if (isQuotaExceededError(error)) {
        quotaExceededRef.current = true;
        setQuotaExceeded(true);
        setCmsSyncError(
          'Daily free-tier Firestore read limit exceeded. All saved edits remain safely stored in Firebase and will reload once quota resets (12:00 AM Pacific Time / ~1:30 PM IST) or this database is upgraded.'
        );
      } else if (error instanceof Error && error.message.toLowerCase().includes('permission')) {
        handleFirestoreError(error, OperationType.LIST, 'cms-collections');
      }
    } finally {
      setLoadingCms(false);
    }
  }, [applySnapshotToState]);

  // Startup hydration: restore IndexedDB snapshot immediately, then perform one-time Firestore read
  // only if no fresh snapshot exists from the last 3 minutes (manual Refresh always reads live).
  useEffect(() => {
    let active = true;
    void (async () => {
      const cached = await loadCmsSnapshot<CmsSnapshotData>();
      if (active && cached?.data) {
        hasCustomDataRef.current = true;
        setHasCustomFirestoreData(true);
        applySnapshotToState(cached.data, cached.lastUpdatedLabel || undefined);
      }
      const isFresh =
        Boolean(cached?.data) &&
        typeof cached?.syncedAt === 'number' &&
        Date.now() - cached.syncedAt < STARTUP_SYNC_TTL_MS;
      if (active) {
        if (isFresh) {
          setLoadingCms(false);
        } else {
          await refreshCmsData();
        }
      }
    })();

    const syncFromLocalCache = async () => {
      const cached = await loadCmsSnapshot<CmsSnapshotData>();
      if (active && cached?.data) {
        hasCustomDataRef.current = true;
        setHasCustomFirestoreData(true);
        applySnapshotToState(cached.data, cached.lastUpdatedLabel || undefined);
      }
    };

    let bc: BroadcastChannel | null = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        bc = new BroadcastChannel(CMS_SYNC_CHANNEL);
        bc.onmessage = (ev) => {
          if (ev.data?.type === 'CMS_UPDATED') {
            void syncFromLocalCache();
          }
        };
      } catch {
        bc = null;
      }
    }

    const handleStorageSync = (ev: StorageEvent) => {
      if (ev.key === CMS_SYNC_STORAGE_KEY) {
        void syncFromLocalCache();
      }
    };
    window.addEventListener('storage', handleStorageSync);

    return () => {
      active = false;
      bc?.close();
      window.removeEventListener('storage', handleStorageSync);
    };
  }, [applySnapshotToState, refreshCmsData]);

  const signInAdminWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
  };

  const signOutAdmin = async () => {
    await signOut(auth);
  };

  const ensureNotBlockedByQuotaDefaults = () => {
    if (quotaExceededRef.current && !hasCustomDataRef.current) {
      throw new Error(
        'Cloud database read quota is currently exceeded, so your saved cloud pages have not loaded yet. Writes are paused temporarily to prevent overwriting your saved content with starter defaults.'
      );
    }
  };

  const ensureCmsInitialized = async (uid: string, customConfig?: SiteConfigData) => {
    ensureNotBlockedByQuotaDefaults();
    if (hasConfigInDbRef.current) return;
    const configSnap = await getDoc(doc(db, 'siteConfig', 'main'));
    if (configSnap.exists()) {
      hasConfigInDbRef.current = true;
      return;
    }

    const [cardsSnap, eventsSnap, noticesSnap, seedsSnap] = await Promise.all([
      getDocs(query(collection(db, 'frontCards'), limit(1))),
      getDocs(query(collection(db, 'events'), limit(1))),
      getDocs(query(collection(db, 'notices'), limit(1))),
      getDocs(query(collection(db, 'seedStock'), limit(1))),
    ]);

    const batch = writeBatch(db);
    const now = serverTimestamp();

    batch.set(doc(db, 'siteConfig', 'main'), buildConfigPayload(customConfig ?? siteConfig, uid));

    if (cardsSnap.empty) {
      DEFAULT_FRONT_CARDS.forEach((c) => {
        batch.set(doc(db, 'frontCards', c.id), {
          title: c.title.slice(0, 100),
          description: c.description.slice(0, 400),
          image: c.image.slice(0, 800000),
          alt: c.alt.slice(0, 200),
          ctaLabel: c.ctaLabel.slice(0, 50),
          actionType: c.actionType,
          targetTab: c.targetTab.slice(0, 40),
          isPhone: c.isPhone,
          sortOrder: c.sortOrder,
          authorId: uid,
          createdAt: now,
          updatedAt: now,
        });
      });
    }

    if (eventsSnap.empty) {
      MAJOR_EVENTS.forEach((evt, idx) => {
        batch.set(doc(db, 'events', evt.id), {
          title: evt.title.slice(0, 180),
          date: evt.date.slice(0, 80),
          summary: evt.summary.slice(0, 800),
          fullReport: evt.fullReport.slice(0, 2500),
          venue: evt.venue.slice(0, 200),
          collaborators: evt.collaborators.slice(0, 250),
          image: (evt.image || '').slice(0, 800000),
          customGraphic: evt.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : 'none',
          sortOrder: evt.sortOrder ?? idx + 1,
          authorId: uid,
          createdAt: now,
          updatedAt: now,
        });
      });
    }

    if (noticesSnap.empty) {
      LATEST_NOTICES.forEach((n) => {
        batch.set(doc(db, 'notices', n.id), {
          title: n.title.slice(0, 260),
          date: n.date.slice(0, 60),
          category: n.category,
          authorId: uid,
          createdAt: now,
          updatedAt: now,
        });
      });
    }

    if (seedsSnap.empty) {
      SEED_STOCK_INVENTORY.forEach((seed) => {
        batch.set(doc(db, 'seedStock', seed.id), {
          crop: seed.crop.slice(0, 100),
          variety: seed.variety.slice(0, 180),
          category: seed.category,
          availableQty: seed.availableQty.slice(0, 60),
          unitPrice: seed.unitPrice.slice(0, 40),
          unit: seed.unit.slice(0, 30),
          season: seed.season.slice(0, 80),
          status: seed.status,
          authorId: uid,
          createdAt: now,
          updatedAt: now,
        });
      });
    }

    await batch.commit();
    hasConfigInDbRef.current = true;
    seededCollectionsRef.current.add('frontCards');
    seededCollectionsRef.current.add('events');
    seededCollectionsRef.current.add('notices');
    seededCollectionsRef.current.add('seedStock');
  };

  async function ensureCollectionSeeded<T extends { id: string }>(
    colName: string,
    items: T[],
    uid: string,
    toPayload: (item: T, uid: string, now: ReturnType<typeof serverTimestamp>) => Record<string, unknown>
  ) {
    if (seededCollectionsRef.current.has(colName)) return;
    const existingSnap = await getDocs(query(collection(db, colName), limit(1)));
    seededCollectionsRef.current.add(colName);
    if (!existingSnap.empty) return;
    const batch = writeBatch(db);
    const now = serverTimestamp();
    items.forEach((item) => {
      batch.set(doc(db, colName, sanitizeId(item.id)), toPayload(item, uid, now));
    });
    await batch.commit();
  }

  const infoCardPayload = (c: InfoCardItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    section: c.section,
    badge: (c.badge || '').trim().slice(0, 60),
    title: c.title.trim().slice(0, 160),
    value: (c.value || '').trim().slice(0, 60),
    description: c.description.trim().slice(0, 800),
    sortOrder: Number(c.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const leaderPayload = (l: LeaderItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    name: l.name.trim().slice(0, 120),
    role: l.role.trim().slice(0, 150),
    subtitle: l.subtitle.trim().slice(0, 200),
    message: l.message.trim().slice(0, 1000),
    photo: (l.photo || '').trim().slice(0, 800000),
    initials: (l.initials || 'KV').trim().slice(0, 8),
    sortOrder: Number(l.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const thrustPayload = (t: ThrustAreaItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    title: t.title.trim().slice(0, 160),
    subtitle: t.subtitle.trim().slice(0, 180),
    badge: t.badge.trim().slice(0, 80),
    image: (t.image || '').trim().slice(0, 800000),
    description: t.description.trim().slice(0, 1000),
    points: t.points
      .map((p) => p.trim().slice(0, 400))
      .filter(Boolean)
      .slice(0, 15),
    impactStat: t.impactStat.trim().slice(0, 300),
    sortOrder: Number(t.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const oftPayload = (o: OftDemoItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    category: o.category.trim().slice(0, 80),
    title: o.title.trim().slice(0, 200),
    description: o.description.trim().slice(0, 800),
    result: o.result.trim().slice(0, 500),
    sortOrder: Number(o.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const fldPayload = (f: FldDemoItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    crop: f.crop.trim().slice(0, 100),
    technology: f.technology.trim().slice(0, 250),
    coverage: f.coverage.trim().slice(0, 120),
    demoYield: f.demoYield.trim().slice(0, 60),
    checkYield: f.checkYield.trim().slice(0, 60),
    percentIncrease: f.percentIncrease.trim().slice(0, 40),
    sortOrder: Number(f.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const trainingPayload = (t: TrainingCmsItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    title: t.title.trim().slice(0, 220),
    category: t.category,
    startDate: t.startDate.trim().slice(0, 60),
    endDate: t.endDate.trim().slice(0, 60),
    duration: t.duration.trim().slice(0, 60),
    venue: t.venue.trim().slice(0, 180),
    coordinator: t.coordinator.trim().slice(0, 120),
    totalSeats: Math.max(1, Math.min(500, Number(t.totalSeats) || 30)),
    availableSeats: Math.max(0, Math.min(500, Number(t.availableSeats) || 0)),
    eligibility: t.eligibility.trim().slice(0, 250),
    status: t.status,
    sortOrder: Number(t.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const storyPayload = (s: SuccessStoryCmsItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    farmerName: s.farmerName.trim().slice(0, 120),
    village: s.village.trim().slice(0, 120),
    enterprise: s.enterprise.trim().slice(0, 200),
    innovation: s.innovation.trim().slice(0, 800),
    annualIncomeBefore: s.annualIncomeBefore.trim().slice(0, 80),
    annualIncomeAfter: s.annualIncomeAfter.trim().slice(0, 80),
    impact: s.impact.trim().slice(0, 600),
    image: (s.image || '').trim().slice(0, 800000),
    sortOrder: Number(s.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const machineryPayload = (m: MachineryItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    name: m.name.trim().slice(0, 160),
    model: m.model.trim().slice(0, 120),
    rate: m.rate.trim().slice(0, 60),
    availability: m.availability === 'Booked' ? 'Booked' : 'Available',
    purpose: m.purpose.trim().slice(0, 400),
    sortOrder: Number(m.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const staffPayload = (s: StaffCmsItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    name: s.name.trim().slice(0, 120),
    designation: s.designation.trim().slice(0, 140),
    discipline: s.discipline.trim().slice(0, 140),
    qualification: s.qualification.trim().slice(0, 120),
    email: s.email.trim().slice(0, 120),
    phone: (s.phone || '').trim().slice(0, 40),
    photoUrl: (s.photoUrl || '').trim().slice(0, 800000),
    specialization: s.specialization.trim().slice(0, 500),
    sortOrder: Number(s.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const publicationPayload = (p: PublicationItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    title: p.title.trim().slice(0, 220),
    date: p.date.trim().slice(0, 80),
    category: p.category.trim().slice(0, 80),
    summary: p.summary.trim().slice(0, 1200),
    highlights: p.highlights
      .map((h) => h.trim().slice(0, 350))
      .filter(Boolean)
      .slice(0, 15),
    sortOrder: Number(p.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const galleryPayload = (g: GalleryCmsItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    title: g.title.trim().slice(0, 180),
    category: g.category,
    url: g.url.trim().slice(0, 800000),
    date: g.date.trim().slice(0, 80),
    description: (g.description || '').trim().slice(0, 500),
    sortOrder: Number(g.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const weatherCropPayload = (w: WeatherCropItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    crop: w.crop.trim().slice(0, 120),
    stage: w.stage.trim().slice(0, 140),
    advisory: w.advisory.trim().slice(0, 1500),
    preventiveMeasure: w.preventiveMeasure.trim().slice(0, 800),
    sortOrder: Number(w.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const seedDefaultContent = async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Sign in required.');
    const path = 'siteConfig/main & initial collections';
    try {
      await ensureCmsInitialized(uid, siteConfig);
      await Promise.all([
        ensureCollectionSeeded('infoCards', DEFAULT_INFO_CARDS, uid, infoCardPayload),
        ensureCollectionSeeded('leaders', DEFAULT_LEADERS, uid, leaderPayload),
        ensureCollectionSeeded('thrustAreas', DEFAULT_THRUST_AREAS, uid, thrustPayload),
        ensureCollectionSeeded('oftDemos', DEFAULT_OFT_DEMOS, uid, oftPayload),
        ensureCollectionSeeded('fldDemos', DEFAULT_FLD_DEMOS, uid, fldPayload),
        ensureCollectionSeeded('trainings', DEFAULT_TRAININGS, uid, trainingPayload),
        ensureCollectionSeeded('successStories', DEFAULT_SUCCESS_STORIES, uid, storyPayload),
        ensureCollectionSeeded('machinery', DEFAULT_MACHINERY, uid, machineryPayload),
        ensureCollectionSeeded('staffMembers', DEFAULT_STAFF_MEMBERS, uid, staffPayload),
        ensureCollectionSeeded('publications', DEFAULT_PUBLICATIONS, uid, publicationPayload),
        ensureCollectionSeeded('galleryItems', DEFAULT_GALLERY_ITEMS, uid, galleryPayload),
        ensureCollectionSeeded('weatherCrops', DEFAULT_WEATHER_CROPS, uid, weatherCropPayload),
      ]);
      const wbSnap = await getDoc(doc(db, 'weatherAdvisory', 'current'));
      if (!wbSnap.exists()) {
        await setDoc(doc(db, 'weatherAdvisory', 'current'), {
          ...weatherBulletin,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        });
      }
      broadcastCmsUpdate();
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const saveSiteConfig = async (next: SiteConfigData) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const path = 'siteConfig/main';
    try {
      await ensureCmsInitialized(uid, next);
      await setDoc(doc(db, 'siteConfig', 'main'), buildConfigPayload(next, uid));
      setSiteConfig(next);
      persistPartialSnapshot({ siteConfig: next });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const publishWebsiteChanges = async (configOverride?: SiteConfigData) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const targetConfig = configOverride ?? siteConfig;
    const path = 'siteConfig/main';
    try {
      await ensureCmsInitialized(uid, targetConfig);
      await setDoc(doc(db, 'siteConfig', 'main'), buildConfigPayload(targetConfig, uid));
      setSiteConfig(targetConfig);
      persistPartialSnapshot({ siteConfig: targetConfig });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  // Generic upsert + delete helpers for collection items (updates state & cache directly without re-reading 19 collections)
  async function upsertCollectionItem<T extends { id: string }>(
    colName: string,
    id: string,
    defaults: T[],
    seedBuilder: (item: T, uid: string, now: ReturnType<typeof serverTimestamp>) => Record<string, unknown>,
    itemData: T,
    applyLocalUpsert: (savedItem: T) => void
  ) {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = sanitizeId(id);
    const path = `${colName}/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      if (defaults.length > 0) {
        await ensureCollectionSeeded(colName, defaults, uid, seedBuilder);
      }
      const existingSnap = await getDoc(doc(db, colName, docId));
      const payload = seedBuilder(itemData, uid, serverTimestamp());
      if (existingSnap.exists()) {
        payload.authorId = existingSnap.data().authorId;
        payload.createdAt = existingSnap.data().createdAt;
      }
      await setDoc(doc(db, colName, docId), payload);
      applyLocalUpsert({ ...itemData, id: docId });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }

  async function removeCollectionItem<T extends { id: string }>(
    colName: string,
    id: string,
    defaults: T[],
    seedBuilder: (item: T, uid: string, now: ReturnType<typeof serverTimestamp>) => Record<string, unknown>,
    applyLocalDelete: (deletedId: string) => void
  ) {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = sanitizeId(id);
    const path = `${colName}/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      if (defaults.length > 0) {
        await ensureCollectionSeeded(colName, defaults, uid, seedBuilder);
      }
      await deleteDoc(doc(db, colName, docId));
      applyLocalDelete(docId);
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }

  function mergeSortedByOrder<T extends { id: string; sortOrder: number }>(
    list: T[],
    saved: T
  ): T[] {
    const next = list.some((i) => i.id === saved.id)
      ? list.map((i) => (i.id === saved.id ? saved : i))
      : [...list, saved];
    return [...next].sort((a, b) => (a.sortOrder ?? 1) - (b.sortOrder ?? 1));
  }

  const saveHeroSlide = async (slide: Omit<HeroSlideItem, 'id'> & { id?: string }) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = slide.id ? sanitizeId(slide.id) : sanitizeId(`slide-${Date.now()}`);
    const path = `heroSlides/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      const existingSnap = await getDoc(doc(db, 'heroSlides', docId));
      const cleanSlide: HeroSlideItem = {
        id: docId,
        kicker: (slide.kicker || '').trim().slice(0, 140),
        titleLine1: (slide.titleLine1 || '').trim().slice(0, 100),
        titleLine2: (slide.titleLine2 || '').trim().slice(0, 100),
        description: (slide.description || '').trim().slice(0, 400),
        image: slide.image.trim().slice(0, 800000),
        alt: (slide.alt || '').trim().slice(0, 200),
        imageFit: slide.imageFit === 'cover' || slide.imageFit === 'contain' ? slide.imageFit : 'auto',
        sortOrder: Number(slide.sortOrder) || 1,
      };
      const payload = {
        ...cleanSlide,
        authorId: existingSnap.exists() ? existingSnap.data().authorId : uid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      delete (payload as { id?: string }).id;
      await setDoc(doc(db, 'heroSlides', docId), payload);
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.heroSlides, {
        ...cleanSlide,
        image: resolveKvkAssetUrl(cleanSlide.image),
      });
      setHeroSlides(nextList);
      persistPartialSnapshot({ heroSlides: nextList });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteHeroSlide = async (id: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = sanitizeId(id);
    const path = `heroSlides/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      await deleteDoc(doc(db, 'heroSlides', docId));
      const nextList = latestSnapshotRef.current.heroSlides.filter((s) => s.id !== docId);
      setHeroSlides(nextList);
      persistPartialSnapshot({ heroSlides: nextList });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const frontCardPayload = (c: FrontCardItem, uid: string, now: ReturnType<typeof serverTimestamp>) => ({
    title: c.title.trim().slice(0, 100),
    description: c.description.trim().slice(0, 400),
    image: (c.image || '').trim().slice(0, 800000),
    alt: (c.alt || '').trim().slice(0, 200),
    ctaLabel: (c.ctaLabel || 'Know More').trim().slice(0, 50),
    actionType: c.actionType === 'ask-expert' ? 'ask-expert' : 'tab',
    targetTab: (c.targetTab || '').trim().slice(0, 40),
    isPhone: Boolean(c.isPhone),
    sortOrder: Number(c.sortOrder) || 1,
    authorId: uid,
    createdAt: now,
    updatedAt: now,
  });

  const saveFrontCard = (card: Omit<FrontCardItem, 'id'> & { id?: string }) =>
    upsertCollectionItem(
      'frontCards',
      card.id || `card-${Date.now()}`,
      DEFAULT_FRONT_CARDS,
      frontCardPayload,
      { ...card, id: card.id || `card-${Date.now()}` },
      (saved) => {
        const nextList = mergeSortedByOrder(latestSnapshotRef.current.frontCards, {
          ...saved,
          image: resolveKvkAssetUrl(saved.image),
        });
        setFrontCards(nextList);
        persistPartialSnapshot({ frontCards: nextList });
      }
    );

  const deleteFrontCard = (id: string) =>
    removeCollectionItem('frontCards', id, DEFAULT_FRONT_CARDS, frontCardPayload, (delId) => {
      const nextList = latestSnapshotRef.current.frontCards.filter((i) => i.id !== delId);
      setFrontCards(nextList);
      persistPartialSnapshot({ frontCards: nextList });
    });

  const saveMajorEvent = async (evt: Omit<MajorEventItem, 'id'> & { id?: string }) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = evt.id ? sanitizeId(evt.id) : sanitizeId(`evt-${Date.now()}`);
    const path = `events/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      const existingSnap = await getDoc(doc(db, 'events', docId));
      const normalizedSortOrder = Math.min(
        1000,
        Math.max(1, Math.round(Number(evt.sortOrder) || 1))
      );
      const payload = {
        title: evt.title.trim().slice(0, 180),
        date: evt.date.trim().slice(0, 80),
        summary: evt.summary.trim().slice(0, 800),
        fullReport: evt.fullReport.trim().slice(0, 2500),
        venue: evt.venue.trim().slice(0, 200),
        collaborators: evt.collaborators.trim().slice(0, 250),
        image: (evt.image || '').trim().slice(0, 800000),
        customGraphic: evt.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : 'none',
        sortOrder: normalizedSortOrder,
        authorId: existingSnap.exists() ? existingSnap.data().authorId : uid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'events', docId), payload);
      const savedItem: MajorEventItem = {
        id: docId,
        title: payload.title,
        date: payload.date,
        summary: payload.summary,
        fullReport: payload.fullReport,
        venue: payload.venue,
        collaborators: payload.collaborators,
        image: resolveKvkAssetUrl(payload.image),
        customGraphic: payload.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : undefined,
        sortOrder: normalizedSortOrder,
      };
      const curr = latestSnapshotRef.current.majorEvents;
      const merged = curr.some((e) => e.id === docId)
        ? curr.map((e) => (e.id === docId ? savedItem : e))
        : [savedItem, ...curr];
      const nextList = merged
        .map((item, idx) => ({ item, idx }))
        .sort((a, b) => (a.item.sortOrder ?? 10000 + a.idx) - (b.item.sortOrder ?? 10000 + b.idx))
        .map((x) => x.item);
      setMajorEvents(nextList);
      persistPartialSnapshot({ majorEvents: nextList });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteMajorEvent = async (id: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = sanitizeId(id);
    const path = `events/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      await deleteDoc(doc(db, 'events', docId));
      const nextList = latestSnapshotRef.current.majorEvents.filter((e) => e.id !== docId);
      setMajorEvents(nextList);
      persistPartialSnapshot({ majorEvents: nextList });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveNotice = async (notice: Omit<NoticeItem, 'id'> & { id?: string }) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = notice.id ? sanitizeId(notice.id) : sanitizeId(`notice-${Date.now()}`);
    const path = `notices/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      const existingSnap = await getDoc(doc(db, 'notices', docId));
      const payload = {
        title: notice.title.trim().slice(0, 260),
        date: notice.date.trim().slice(0, 60),
        category: notice.category,
        authorId: existingSnap.exists() ? existingSnap.data().authorId : uid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'notices', docId), payload);
      const saved: NoticeItem = {
        id: docId,
        title: payload.title,
        date: payload.date,
        category: payload.category,
      };
      const curr = latestSnapshotRef.current.notices;
      const nextList = curr.some((n) => n.id === docId)
        ? curr.map((n) => (n.id === docId ? saved : n))
        : [saved, ...curr];
      setNotices(nextList);
      persistPartialSnapshot({ notices: nextList });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteNotice = async (id: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = sanitizeId(id);
    const path = `notices/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      await deleteDoc(doc(db, 'notices', docId));
      const nextList = latestSnapshotRef.current.notices.filter((n) => n.id !== docId);
      setNotices(nextList);
      persistPartialSnapshot({ notices: nextList });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveSeedStockItem = async (seed: Omit<SeedStockItem, 'id'> & { id?: string }) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = seed.id ? sanitizeId(seed.id) : sanitizeId(`seed-${Date.now()}`);
    const path = `seedStock/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      const existingSnap = await getDoc(doc(db, 'seedStock', docId));
      const payload = {
        crop: seed.crop.trim().slice(0, 100),
        variety: seed.variety.trim().slice(0, 180),
        category: seed.category,
        availableQty: seed.availableQty.trim().slice(0, 60),
        unitPrice: seed.unitPrice.trim().slice(0, 40),
        unit: seed.unit.trim().slice(0, 30),
        season: seed.season.trim().slice(0, 80),
        status: seed.status,
        authorId: existingSnap.exists() ? existingSnap.data().authorId : uid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'seedStock', docId), payload);
      const saved: SeedStockItem = {
        id: docId,
        crop: payload.crop,
        variety: payload.variety,
        category: payload.category,
        availableQty: payload.availableQty,
        unitPrice: payload.unitPrice,
        unit: payload.unit,
        season: payload.season,
        status: payload.status,
      };
      const curr = latestSnapshotRef.current.seedStock;
      const nextList = curr.some((s) => s.id === docId)
        ? curr.map((s) => (s.id === docId ? saved : s))
        : [saved, ...curr];
      setSeedStock(nextList);
      persistPartialSnapshot({ seedStock: nextList });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteSeedStockItem = async (id: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = sanitizeId(id);
    const path = `seedStock/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      await deleteDoc(doc(db, 'seedStock', docId));
      const nextList = latestSnapshotRef.current.seedStock.filter((s) => s.id !== docId);
      setSeedStock(nextList);
      persistPartialSnapshot({ seedStock: nextList });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveInfoCard = (card: Omit<InfoCardItem, 'id'> & { id?: string }) => {
    const id = card.id || `ic-${Date.now()}`;
    return upsertCollectionItem('infoCards', id, DEFAULT_INFO_CARDS, infoCardPayload, { ...card, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.infoCards, saved);
      setInfoCards(nextList);
      persistPartialSnapshot({ infoCards: nextList });
    });
  };
  const deleteInfoCard = (id: string) =>
    removeCollectionItem('infoCards', id, DEFAULT_INFO_CARDS, infoCardPayload, (delId) => {
      const nextList = latestSnapshotRef.current.infoCards.filter((i) => i.id !== delId);
      setInfoCards(nextList);
      persistPartialSnapshot({ infoCards: nextList });
    });

  const saveLeader = (leader: Omit<LeaderItem, 'id'> & { id?: string }) => {
    const id = leader.id || `leader-${Date.now()}`;
    return upsertCollectionItem('leaders', id, DEFAULT_LEADERS, leaderPayload, { ...leader, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.leaders, {
        ...saved,
        photo: resolveKvkAssetUrl(saved.photo),
      });
      setLeaders(nextList);
      persistPartialSnapshot({ leaders: nextList });
    });
  };
  const deleteLeader = (id: string) =>
    removeCollectionItem('leaders', id, DEFAULT_LEADERS, leaderPayload, (delId) => {
      const nextList = latestSnapshotRef.current.leaders.filter((i) => i.id !== delId);
      setLeaders(nextList);
      persistPartialSnapshot({ leaders: nextList });
    });

  const saveThrustArea = (area: Omit<ThrustAreaItem, 'id'> & { id?: string }) => {
    const id = area.id || `thrust-${Date.now()}`;
    return upsertCollectionItem('thrustAreas', id, DEFAULT_THRUST_AREAS, thrustPayload, { ...area, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.thrustAreas, {
        ...saved,
        image: resolveKvkAssetUrl(saved.image),
      });
      setThrustAreas(nextList);
      persistPartialSnapshot({ thrustAreas: nextList });
    });
  };
  const deleteThrustArea = (id: string) =>
    removeCollectionItem('thrustAreas', id, DEFAULT_THRUST_AREAS, thrustPayload, (delId) => {
      const nextList = latestSnapshotRef.current.thrustAreas.filter((i) => i.id !== delId);
      setThrustAreas(nextList);
      persistPartialSnapshot({ thrustAreas: nextList });
    });

  const saveOftDemo = (oft: Omit<OftDemoItem, 'id'> & { id?: string }) => {
    const id = oft.id || `oft-${Date.now()}`;
    return upsertCollectionItem('oftDemos', id, DEFAULT_OFT_DEMOS, oftPayload, { ...oft, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.oftDemos, saved);
      setOftDemos(nextList);
      persistPartialSnapshot({ oftDemos: nextList });
    });
  };
  const deleteOftDemo = (id: string) =>
    removeCollectionItem('oftDemos', id, DEFAULT_OFT_DEMOS, oftPayload, (delId) => {
      const nextList = latestSnapshotRef.current.oftDemos.filter((i) => i.id !== delId);
      setOftDemos(nextList);
      persistPartialSnapshot({ oftDemos: nextList });
    });

  const saveFldDemo = (fld: Omit<FldDemoItem, 'id'> & { id?: string }) => {
    const id = fld.id || `fld-${Date.now()}`;
    return upsertCollectionItem('fldDemos', id, DEFAULT_FLD_DEMOS, fldPayload, { ...fld, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.fldDemos, saved);
      setFldDemos(nextList);
      persistPartialSnapshot({ fldDemos: nextList });
    });
  };
  const deleteFldDemo = (id: string) =>
    removeCollectionItem('fldDemos', id, DEFAULT_FLD_DEMOS, fldPayload, (delId) => {
      const nextList = latestSnapshotRef.current.fldDemos.filter((i) => i.id !== delId);
      setFldDemos(nextList);
      persistPartialSnapshot({ fldDemos: nextList });
    });

  const saveTraining = (training: Omit<TrainingCmsItem, 'id'> & { id?: string }) => {
    const id = training.id || `tr-${Date.now()}`;
    return upsertCollectionItem('trainings', id, DEFAULT_TRAININGS, trainingPayload, { ...training, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.trainings, saved);
      setTrainings(nextList);
      persistPartialSnapshot({ trainings: nextList });
    });
  };
  const deleteTraining = (id: string) =>
    removeCollectionItem('trainings', id, DEFAULT_TRAININGS, trainingPayload, (delId) => {
      const nextList = latestSnapshotRef.current.trainings.filter((i) => i.id !== delId);
      setTrainings(nextList);
      persistPartialSnapshot({ trainings: nextList });
    });

  const saveSuccessStory = (story: Omit<SuccessStoryCmsItem, 'id'> & { id?: string }) => {
    const id = story.id || `story-${Date.now()}`;
    return upsertCollectionItem('successStories', id, DEFAULT_SUCCESS_STORIES, storyPayload, { ...story, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.successStories, {
        ...saved,
        image: resolveKvkAssetUrl(saved.image),
      });
      setSuccessStories(nextList);
      persistPartialSnapshot({ successStories: nextList });
    });
  };
  const deleteSuccessStory = (id: string) =>
    removeCollectionItem('successStories', id, DEFAULT_SUCCESS_STORIES, storyPayload, (delId) => {
      const nextList = latestSnapshotRef.current.successStories.filter((i) => i.id !== delId);
      setSuccessStories(nextList);
      persistPartialSnapshot({ successStories: nextList });
    });

  const saveMachineryItem = (item: Omit<MachineryItem, 'id'> & { id?: string }) => {
    const id = item.id || `chc-${Date.now()}`;
    return upsertCollectionItem('machinery', id, DEFAULT_MACHINERY, machineryPayload, { ...item, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.machinery, saved);
      setMachinery(nextList);
      persistPartialSnapshot({ machinery: nextList });
    });
  };
  const deleteMachineryItem = (id: string) =>
    removeCollectionItem('machinery', id, DEFAULT_MACHINERY, machineryPayload, (delId) => {
      const nextList = latestSnapshotRef.current.machinery.filter((i) => i.id !== delId);
      setMachinery(nextList);
      persistPartialSnapshot({ machinery: nextList });
    });

  const saveStaffMember = (staff: Omit<StaffCmsItem, 'id'> & { id?: string }) => {
    const id = staff.id || `staff-${Date.now()}`;
    return upsertCollectionItem('staffMembers', id, DEFAULT_STAFF_MEMBERS, staffPayload, { ...staff, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.staffMembers, {
        ...saved,
        photoUrl: resolveKvkAssetUrl(saved.photoUrl),
      });
      setStaffMembers(nextList);
      persistPartialSnapshot({ staffMembers: nextList });
    });
  };
  const deleteStaffMember = (id: string) =>
    removeCollectionItem('staffMembers', id, DEFAULT_STAFF_MEMBERS, staffPayload, (delId) => {
      const nextList = latestSnapshotRef.current.staffMembers.filter((i) => i.id !== delId);
      setStaffMembers(nextList);
      persistPartialSnapshot({ staffMembers: nextList });
    });

  const savePublication = (pub: Omit<PublicationItem, 'id'> & { id?: string }) => {
    const id = pub.id || `pub-${Date.now()}`;
    return upsertCollectionItem('publications', id, DEFAULT_PUBLICATIONS, publicationPayload, { ...pub, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.publications, saved);
      setPublications(nextList);
      persistPartialSnapshot({ publications: nextList });
    });
  };
  const deletePublication = (id: string) =>
    removeCollectionItem('publications', id, DEFAULT_PUBLICATIONS, publicationPayload, (delId) => {
      const nextList = latestSnapshotRef.current.publications.filter((i) => i.id !== delId);
      setPublications(nextList);
      persistPartialSnapshot({ publications: nextList });
    });

  const saveGalleryItem = (item: Omit<GalleryCmsItem, 'id'> & { id?: string }) => {
    const id = item.id || `gal-${Date.now()}`;
    return upsertCollectionItem('galleryItems', id, DEFAULT_GALLERY_ITEMS, galleryPayload, { ...item, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.galleryItems, {
        ...saved,
        url: resolveKvkAssetUrl(saved.url),
      });
      setGalleryItems(nextList);
      persistPartialSnapshot({ galleryItems: nextList });
    });
  };
  const deleteGalleryItem = (id: string) =>
    removeCollectionItem('galleryItems', id, DEFAULT_GALLERY_ITEMS, galleryPayload, (delId) => {
      const nextList = latestSnapshotRef.current.galleryItems.filter((i) => i.id !== delId);
      setGalleryItems(nextList);
      persistPartialSnapshot({ galleryItems: nextList });
    });

  const saveWeatherBulletin = async (next: WeatherBulletinData) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const path = 'weatherAdvisory/current';
    try {
      await ensureCmsInitialized(uid);
      await setDoc(doc(db, 'weatherAdvisory', 'current'), {
        bulletinNo: next.bulletinNo.trim().slice(0, 80),
        title: next.title.trim().slice(0, 180),
        issueDate: next.issueDate.trim().slice(0, 60),
        validUntil: next.validUntil.trim().slice(0, 60),
        tempRange: next.tempRange.trim().slice(0, 60),
        humidity: next.humidity.trim().slice(0, 60),
        rainfallChance: next.rainfallChance.trim().slice(0, 60),
        windVelocity: next.windVelocity.trim().slice(0, 60),
        tempNote: (next.tempNote || '').trim().slice(0, 60),
        humidityNote: (next.humidityNote || '').trim().slice(0, 60),
        rainfallNote: (next.rainfallNote || '').trim().slice(0, 60),
        windNote: (next.windNote || '').trim().slice(0, 60),
        summary: next.summary.trim().slice(0, 1500),
        updatedBy: uid,
        updatedAt: serverTimestamp(),
      });
      setWeatherBulletin(next);
      persistPartialSnapshot({ weatherBulletin: next });
      broadcastCmsUpdate();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const saveWeatherCrop = (crop: Omit<WeatherCropItem, 'id'> & { id?: string }) => {
    const id = crop.id || `wc-${Date.now()}`;
    return upsertCollectionItem('weatherCrops', id, DEFAULT_WEATHER_CROPS, weatherCropPayload, { ...crop, id }, (saved) => {
      const nextList = mergeSortedByOrder(latestSnapshotRef.current.weatherCrops, saved);
      setWeatherCrops(nextList);
      persistPartialSnapshot({ weatherCrops: nextList });
    });
  };
  const deleteWeatherCrop = (id: string) =>
    removeCollectionItem('weatherCrops', id, DEFAULT_WEATHER_CROPS, weatherCropPayload, (delId) => {
      const nextList = latestSnapshotRef.current.weatherCrops.filter((i) => i.id !== delId);
      setWeatherCrops(nextList);
      persistPartialSnapshot({ weatherCrops: nextList });
    });

  const loadAdmins = async () => {
    if (!isAdmin) return;
    const path = 'admins';
    try {
      const snap = await getDocs(query(collection(db, 'admins'), limit(30)));
      setAdmins(
        snap.docs.map((d) => ({
          uid: d.id,
          email: d.data().email,
          displayName: d.data().displayName,
          role: 'admin',
        }))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  const addAdminUser = async (uid: string, email: string, displayName: string) => {
    const currentUid = auth.currentUser?.uid;
    if (!currentUid) throw new Error('Admin authentication required.');
    const cleanUid = uid.trim();
    const path = `admins/${cleanUid}`;
    try {
      await setDoc(doc(db, 'admins', cleanUid), {
        email: email.trim().slice(0, 120),
        displayName: displayName.trim().slice(0, 100),
        role: 'admin',
        addedBy: currentUid,
        createdAt: serverTimestamp(),
      });
      await loadAdmins();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const removeAdminUser = async (uid: string) => {
    const path = `admins/${uid}`;
    try {
      await deleteDoc(doc(db, 'admins', uid));
      await loadAdmins();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  return (
    <KvkCmsContext.Provider
      value={{
        authReady,
        user,
        isAdmin,
        loadingCms,
        hasCustomFirestoreData,
        quotaExceeded,
        cmsSyncError,
        lastUpdatedLabel,
        siteConfig,
        heroSlides,
        frontCards,
        majorEvents,
        notices,
        seedStock,
        infoCards,
        leaders,
        thrustAreas,
        oftDemos,
        fldDemos,
        trainings,
        successStories,
        machinery,
        staffMembers,
        publications,
        galleryItems,
        weatherBulletin,
        weatherCrops,
        admins,
        signInAdminWithGoogle,
        signOutAdmin,
        refreshCmsData,
        publishWebsiteChanges,
        seedDefaultContent,
        saveSiteConfig,
        saveHeroSlide,
        deleteHeroSlide,
        saveFrontCard,
        deleteFrontCard,
        saveMajorEvent,
        deleteMajorEvent,
        saveNotice,
        deleteNotice,
        saveSeedStockItem,
        deleteSeedStockItem,
        saveInfoCard,
        deleteInfoCard,
        saveLeader,
        deleteLeader,
        saveThrustArea,
        deleteThrustArea,
        saveOftDemo,
        deleteOftDemo,
        saveFldDemo,
        deleteFldDemo,
        saveTraining,
        deleteTraining,
        saveSuccessStory,
        deleteSuccessStory,
        saveMachineryItem,
        deleteMachineryItem,
        saveStaffMember,
        deleteStaffMember,
        savePublication,
        deletePublication,
        saveGalleryItem,
        deleteGalleryItem,
        saveWeatherBulletin,
        saveWeatherCrop,
        deleteWeatherCrop,
        loadAdmins,
        addAdminUser,
        removeAdminUser,
      }}
    >
      {children}
    </KvkCmsContext.Provider>
  );
};

export function useKvkCms(): KvkCmsContextValue {
  const ctx = useContext(KvkCmsContext);
  if (!ctx) {
    throw new Error('useKvkCms must be used inside KvkCmsProvider');
  }
  return ctx;
}
