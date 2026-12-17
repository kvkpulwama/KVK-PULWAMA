import {
  StaffMember,
  AgroAdvisory,
  TrainingProgram,
  SeedStockItem,
  FarmerQuery,
  SuccessStory,
  NoticeItem,
  GalleryImage,
} from '../types/kvk';
import appleMotherBlockImg from '../assets/images/hero_apple_mother_block_1796966893975.jpg';
import saffronKarewaImg from '../assets/images/hero_saffron_karewa_1796966893721.jpg';
import headKvkMessageImg from '../assets/images/head_kvk_message_1796966894854.jpg';
import fieldDayFarmersImg from '../assets/images/field_day_farmers_1796966894910.jpg';
import orchardDiagnosticImg from '../assets/images/orchard_diagnostic_1796966895433.jpg';
import eventsSeminarImg from '../assets/images/kvk_events_seminar_1796966894700.jpg';

export const KVK_ASSETS = {
  appleMotherBlock: appleMotherBlockImg,
  saffronKarewa: saffronKarewaImg,
  headKvkMessage: headKvkMessageImg,
  fieldDayFarmers: fieldDayFarmersImg,
  orchardDiagnostic: orchardDiagnosticImg,
  eventsSeminar: eventsSeminarImg,
};

export interface MajorEventItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  fullReport: string;
  venue: string;
  collaborators: string;
  image?: string;
  customGraphic?: 'viksit-krishi';
  sortOrder?: number;
}

export const KVK_INFO = {
  name: 'Krishi Vigyan Kendra Pulwama',
  shortName: 'KVK Malangpora',
  nameHindi: 'कृषि विज्ञान केंद्र पुलवामा',
  nameUrdu: 'کرشی وگیان کیندر پلوامہ',
  narsStatement:
    'KVK, is an integral part of the National Agricultural Research System (NARS), aims at assessment of location specific technology modules in agriculture and allied enterprises, through technology assessment, refinement & demonstrations.',
  tagline: 'Malangpora, Pulwama, J&K',
  affiliation: 'Sher-e-Kashmir University of Agricultural Sciences and Technology of Kashmir (SKUAST-K)',
  sponsor: 'Indian Council of Agricultural Research (ICAR) — ATARI Zone-I, Ludhiana',
  establishedYear: '1983',
  address: 'Krishi Vigyan Kendra Malangpora/ETC, Pulwama, Jammu & Kashmir – 192301, India',
  phone: '01933-286952',
  mobile: '+91-9797771030',
  helpline: '1800-123-2175',
  tollFree: '1800-180-1551 (Kisan Call Centre)',
  email: 'pcpulwama@gmail.com',
  altEmail: 'kvkpulwama@skuastkashmir.ac.in',
  hours: 'Monday – Saturday: 9:30 AM – 4:30 PM (Sunday Closed)',
  districtProfile: {
    area: '1090 sq. km',
    altitude: '1580 to 2200 m above MSL',
    rainfall: '700–850 mm annually',
    soilTypes: 'Karewa silt loam, Alluvial, Clay loam (Rich in organic matter)',
    majorCrops: 'Saffron (GI tagged), Apple (High Density & Traditional), Almond, Walnut, Rice, Mustard, Cherry, Trout & Dairy',
    agroClimaticZone: 'Temperate Western Himalayan Zone (Zone-I)',
  },
  stats: {
    farmersTrained: '48,500+',
    fldConducted: '3,820+',
    soilSamplesTested: '21,400+',
    seedSuppliedQuintals: '1,650+ Qtl',
    villagesAdopted: '94',
    extensionActivities: '4,200+',
  },
};

export const MAJOR_EVENTS: MajorEventItem[] = [
  {
    id: 'evt-sac-28',
    title: '28th SAC Meeting 12-July-2025',
    date: '12 July 2025',
    summary:
      'Krishi Vigyan Kendra Pulwama convened 28th Scientific Advisory Committee (SAC) meeting on 12th July 2025, aimed at reviewing ongoing activities and strengthening the linkage between research institutions and farming communities.',
    fullReport:
      'The 28th Scientific Advisory Committee (SAC) meeting of Krishi Vigyan Kendra Pulwama was held on 12th July 2025 at the Malangpora Campus. Chaired by senior SKUAST-Kashmir leadership and attended by officers from ICAR-ATARI Zone-I, Agriculture, Horticulture, Animal Husbandry, Social Forestry, and progressive farmer representatives, the committee reviewed annual OFT/FLD outcomes and approved the 2025–26 District Action Plan.',
    venue: 'KVK Seminar Hall, Malangpora, Pulwama',
    collaborators: 'SKUAST-Kashmir, ICAR-ATARI Zone-I, Line Departments of District Pulwama',
    image: KVK_ASSETS.eventsSeminar,
    sortOrder: 1,
  },
  {
    id: 'evt-vksa',
    title: 'Viksit Krishi Sankalp Abhiyan',
    date: '29 May – 12 June 2025',
    summary:
      '# one nation one agriculture one team # Dear Farmers, the future of agriculture is calling! Join the Viksit Krishi Sankalp Abhiyan— a movement towards modern, sustainable, and profitable farming from 29th May to 12th June 2025. Be part of the change, embrace new opportunities, and sow the seeds of a Viksit Bharat! Let\'s walk together towards progress, prosperity, and pride in our fields!',
    fullReport:
      'Organised jointly by Krishi Vigyan Kendra Pulwama and the Agriculture Production Department across 700+ districts nationwide with 2,000+ scientific teams. Multi-disciplinary KVK Malangpora teams visited clusters across Pampore, Kakapora, Tral, and Pulwama blocks to document farmer feedback, promote Soil Health Cards, and demonstrate climate-resilient kharif crop packages.',
    venue: 'Blocks Pampore, Pulwama, Kakapora, Tral & Awantipora',
    collaborators: 'KVK Pulwama & Agriculture Production Department, J&K',
    customGraphic: 'viksit-krishi',
    sortOrder: 2,
  },
  {
    id: 'evt-poplar',
    title: 'Distribution Programme of Male Poplar Plants',
    date: '17 February 2025',
    summary:
      'Krishi Vigyan Kendra (KVK) Pulwama, SKUAST-K in collaboration with the Department of Social Forestry JKUT, organized a One-Day Awareness cum Distribution Programme of Male Poplar Plants to promote sustainable agroforestry and environmental conservation on 17th Feb 2025 at KVK Malangpora.',
    fullReport:
      'To replace cotton-shedding female poplars that cause seasonal respiratory allergies in Kashmir valley, KVK Pulwama and the Department of Social Forestry distributed certified male poplar clones to over 160 farmers from adjoining villages, accompanied by technical sessions on boundary plantation spacing and poplar-crop agroforestry.',
    venue: 'KVK Instructional Campus, Malangpora',
    collaborators: 'KVK Pulwama (SKUAST-K) & Department of Social Forestry JKUT',
    image: KVK_ASSETS.fieldDayFarmers,
    sortOrder: 3,
  },
  {
    id: 'evt-organic',
    title: 'Organic Farming',
    date: 'June 2025',
    summary:
      'KVK Pulwama raises awareness among farming community about organic farming which aims for human welfare without harming the environment.',
    fullReport:
      'An intensive awareness and field demonstration camp on Organic & Natural Farming was conducted at KVK/ETC Malangpora. Scientists demonstrated enriched vermicompost preparation, Trichoderma bio-formulations, Jeevamrit soil drenching, and residue-free vegetable cultivation in Karewa soils.',
    venue: 'KVK / ETC Demonstration Farm, Malangpora',
    collaborators: 'Division of Soil Science & Agronomy, KVK Pulwama',
    image: KVK_ASSETS.saffronKarewa,
    sortOrder: 4,
  },
  {
    id: 'evt-plantation',
    title: 'Tree Plantation Day',
    date: '5 June 2025 (World Environment Day)',
    summary:
      'KVK Pulwama organised various activities including tree plantation, distribution of free plant saplings during the celebration of world environment day at KVK Campus.',
    fullReport:
      'Marking World Environment Day under Mission LiFE, scientists, trainees, and local youth planted high-value temperate fruit and conifer saplings across the Malangpora campus and distributed free saplings to visiting orchardists for homestead biodiversity conservation.',
    venue: 'KVK Campus, Malangpora, Pulwama',
    collaborators: 'KVK Pulwama & Extension Training Centre',
    image: KVK_ASSETS.orchardDiagnostic,
    sortOrder: 5,
  },
  {
    id: 'evt-veterinary',
    title: 'World Veterinary Day',
    date: '26 April 2025',
    summary:
      'KVK Pulwama conducted series of awareness programmes/lectures to raise awareness about role of veterinarians and their contribution to animal health, welfare and public health among young generations.',
    fullReport:
      'Livestock scientists at KVK Pulwama organized expert lectures, mineral-mixture distribution, and preventive vaccination awareness drives highlighting mastitis control, winter silage feeding, and zoonotic disease prevention for dairy farmers and students.',
    venue: 'Conference Hall, KVK Malangpora',
    collaborators: 'Animal Science Division, KVK Pulwama & Sheep/Animal Husbandry Deptt.',
    image: KVK_ASSETS.eventsSeminar,
    sortOrder: 6,
  },
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Dr. Javaid Ahmad Mugloo',
    designation: 'Professor & Head / Programme Coordinator',
    discipline: 'Forestry & Agroforestry / Agricultural Sciences',
    qualification: 'Ph.D. Forestry, Post-Doc',
    email: 'pcpulwama@gmail.com',
    phone: '+91-9797771030',
    photoUrl: KVK_ASSETS.headKvkMessage,
    specialization: 'Technology Assessment, Agroforestry Systems, Watershed Management & Institutional Administration',
  },
  {
    id: 'staff-2',
    name: 'Dr. Shahida Altaf',
    designation: 'Subject Matter Specialist (SMS)',
    discipline: 'Horticulture (Pomology)',
    qualification: 'Ph.D. Fruit Science',
    email: 'shahida.kvk@skuastkashmir.ac.in',
    phone: '+91-9419002231',
    photoUrl: KVK_ASSETS.orchardDiagnostic,
    specialization: 'High Density Apple Orchards, Canopy Architecture, Saffron Production Systems & Post-Harvest',
  },
  {
    id: 'staff-3',
    name: 'Dr. Jauhar Rafeeq',
    designation: 'Subject Matter Specialist (SMS)',
    discipline: 'Plant Protection (Entomology)',
    qualification: 'Ph.D. Entomology',
    email: 'jauhar.ento@skuastkashmir.ac.in',
    phone: '+91-9419405521',
    photoUrl: '',
    specialization: 'Integrated Pest Management (IPM), Biocontrol Agents, San Jose Scale & Mite Complex of Fruit Trees',
  },
  {
    id: 'staff-4',
    name: 'Dr. M. A. Wani',
    designation: 'Subject Matter Specialist (SMS)',
    discipline: 'Soil Science & Agricultural Chemistry',
    qualification: 'Ph.D. Soil Science',
    email: 'soil.kvkpul@skuastkashmir.ac.in',
    phone: '+91-9419114389',
    photoUrl: '',
    specialization: 'Soil Fertility Mapping, Micronutrient Diagnostics in Karewa Soils, Soil Health Card Scheme',
  },
  {
    id: 'staff-5',
    name: 'Dr. Tariq Ahmad Dar',
    designation: 'Subject Matter Specialist (SMS)',
    discipline: 'Agronomy',
    qualification: 'Ph.D. Agronomy',
    email: 'tariq.agron@skuastkashmir.ac.in',
    phone: '+91-9419556701',
    photoUrl: '',
    specialization: 'Cereal Systems (Paddy-Mustard Rotation), Saffron Intercropping, Water Use Efficiency',
  },
  {
    id: 'staff-6',
    name: 'Dr. Shahnaz Parveen',
    designation: 'Subject Matter Specialist (SMS)',
    discipline: 'Animal Science & Livestock Production',
    qualification: 'Ph.D. Livestock Production & Management',
    email: 'shahnaz.vet@skuastkashmir.ac.in',
    phone: '+91-9419223344',
    photoUrl: '',
    specialization: 'Scientific Dairy Farming, Silage Preparation, Calf Health Management & Coldwater Trout Farming',
  },
  {
    id: 'staff-7',
    name: 'Er. Tanzeer Hussain',
    designation: 'Farm Manager',
    discipline: 'Agricultural Engineering & Farm Operations',
    qualification: 'M.Tech Agricultural Engineering',
    email: 'farm.kvkpul@skuastkashmir.ac.in',
    phone: '+91-9797123450',
    photoUrl: '',
    specialization: 'Mechanized Saffron Farming, Drip Fertigation, Quality Seed Farm Management at Malangpora',
  },
  {
    id: 'staff-8',
    name: 'Mr. Manzoor Ahmad',
    designation: 'Programme Assistant (Lab & Soil Testing)',
    discipline: 'Soil Chemistry Analysis',
    qualification: 'M.Sc. Chemistry',
    email: 'manzoor.lab@skuastkashmir.ac.in',
    phone: '+91-9906789012',
    photoUrl: '',
    specialization: 'Atomic Absorption Spectrophotometry (AAS), pH & EC analysis, Soil Health Card Generation',
  },
];

export const LATEST_ADVISORY: AgroAdvisory = {
  id: 'adv-2026-03',
  bulletinNo: 'GKMS/DAMU-PUL/2026/04',
  title: 'District Agromet Advisory Bulletin (GKMS / DAMU Pulwama)',
  issueDate: 'March 20, 2026',
  validUntil: 'March 26, 2026',
  crops: ['Apple', 'Saffron', 'Mustard', 'Vegetables (Polyhouse)', 'Dairy'],
  summary:
    'Light to moderate convective rainfall forecast across Pulwama district over next 48 hours. Farmers are advised to delay chemical foliar spraying on apple until weather clears and maintain proper drainage in low-lying Karewa fields.',
  details: [
    {
      crop: 'Apple (Horticulture)',
      stage: 'Silver Tip to Green Tip stage',
      advisory:
        'Spray Horticultural Mineral Oil (HMO) @ 2% (20 ml per litre of water) or Dormant Spray Oil during clear calm weather to control overwintering San Jose scale, mite eggs, and aphid colonies.',
      preventiveMeasure:
        'Ensure thorough coverage of tree trunk and scaffolds. Do not mix HMO with sulfur or Captan fungicides.',
    },
    {
      crop: 'Saffron (GI Pampore)',
      stage: 'Vegetative growth & corm enlargement stage',
      advisory:
        'Weed management in saffron beds is critical. Carry out light hoeing between rows without injuring young saffron cormlets. Check for rodent burrows and apply zinc phosphide bait @ 2% cautiously.',
      preventiveMeasure:
        'Ensure surface drainage to avoid water accumulation, which triggers corm rot (Fusarium oxysporum).',
    },
    {
      crop: 'Brown Sarson / Mustard',
      stage: 'Flowering & early pod formation',
      advisory:
        'Monitor crops for Mustard Aphid infestation (Lipaphis erysimi). If aphid colonies appear on 10% of plant twigs, spray Dimethoate 30 EC @ 1 ml/litre during evening hours to protect foraging bees.',
      preventiveMeasure:
        'Maintain bee safety by avoiding insecticide spraying during active morning foraging hours.',
    },
    {
      crop: 'Vegetables (Protected Cultivation)',
      stage: 'Seedling raising for Tomato, Brinjal, Capsicum',
      advisory:
        'Provide adequate ventilation in polyhouses during noon hours to check damping-off disease. Drench nursery beds with Trichoderma viride @ 5g/litre of water.',
      preventiveMeasure: 'Regulate night temperature with double covering if frost is forecasted.',
    },
    {
      crop: 'Livestock / Dairy',
      stage: 'Spring transition',
      advisory:
        'Provide clean lukewarm drinking water and mineral mixture @ 50g per adult cow. Vaccinate animals against Foot and Mouth Disease (FMD) if not done recently.',
      preventiveMeasure:
        'Keep shed floor dry using dry paddy straw or sawdust bedding to prevent mastitis.',
    },
  ],
};

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'tr-01',
    title: 'Modern High-Density Apple Plantation, Canopy Pruning & Trellis Architecture',
    category: 'Farmers',
    startDate: 'March 28, 2026',
    endDate: 'March 30, 2026',
    duration: '3 Days',
    venue: 'KVK Instructional Farm & ETC Hall, Malangpora',
    coordinator: 'Dr. Shahida Altaf (SMS Horticulture)',
    totalSeats: 35,
    availableSeats: 8,
    eligibility: 'Apple growers and orchardists of Pulwama district',
    status: 'Filling Fast',
  },
  {
    id: 'tr-02',
    title: 'Scientific Saffron Corm Grading, Drip Fertigation & Corm Rot Management under NSM',
    category: 'Farmers',
    startDate: 'April 05, 2026',
    endDate: 'April 07, 2026',
    duration: '3 Days',
    venue: 'Advance Saffron Research Station & KVK Pampore Centre',
    coordinator: 'Dr. Tariq Ahmad Dar (SMS Agronomy)',
    totalSeats: 40,
    availableSeats: 16,
    eligibility: 'Saffron cultivators of Pampore, Kakapora, and Tral belts',
    status: 'Open',
  },
  {
    id: 'tr-03',
    title: 'Commercial Apiculture (Beekeeping) & Honey Value Addition for Rural Youth (ARYA)',
    category: 'Rural Youth',
    startDate: 'April 14, 2026',
    endDate: 'April 20, 2026',
    duration: '7 Days (Vocational)',
    venue: 'KVK Demonstration Apiary, Malangpora',
    coordinator: 'Dr. Jauhar Rafeeq (SMS Entomology)',
    totalSeats: 25,
    availableSeats: 5,
    eligibility: 'Unemployed rural youth (18–35 yrs) of District Pulwama',
    status: 'Filling Fast',
  },
  {
    id: 'tr-04',
    title: 'Oyster & Button Mushroom Spawn Production and Cottage Enterprise for Women SHGs',
    category: 'Women SHG',
    startDate: 'April 24, 2026',
    endDate: 'April 28, 2026',
    duration: '5 Days',
    venue: 'Extension Training Center (ETC), Malangpora',
    coordinator: 'Dr. Shahnaz Parveen (SMS)',
    totalSeats: 30,
    availableSeats: 12,
    eligibility: 'Women self-help group members, rural women entrepreneurs',
    status: 'Open',
  },
  {
    id: 'tr-05',
    title: 'Soil Health Card Interpretation, Soil Sample Collection & Balanced Fertilizer Scheduling',
    category: 'Extension Personnel',
    startDate: 'May 02, 2026',
    endDate: 'May 03, 2026',
    duration: '2 Days',
    venue: 'Soil Testing Lab, KVK Malangpora',
    coordinator: 'Dr. M. A. Wani (SMS Soil Science)',
    totalSeats: 25,
    availableSeats: 10,
    eligibility: 'Agriculture Extension Assistants, Field Officers, Lead Farmers',
    status: 'Open',
  },
];

export const SEED_STOCK_INVENTORY: SeedStockItem[] = [
  {
    id: 'seed-01',
    crop: 'Saffron (Crocus sativus)',
    variety: 'Certified Kashmiri Saffron Corms (>10g grade)',
    category: 'Planting Material',
    availableQty: '45 Quintals',
    unitPrice: '₹ 180 / kg',
    unit: 'Kg',
    season: 'Kharif / Autumn (Pre-booking open)',
    status: 'Booking Open',
  },
  {
    id: 'seed-02',
    crop: 'Paddy / Rice',
    variety: 'Shalimar Rice-4 (SR-4) — High Yielding Cold Tolerant',
    category: 'Certified Seed',
    availableQty: '65 Quintals',
    unitPrice: '₹ 42 / kg',
    unit: 'Kg',
    season: 'Kharif 2026',
    status: 'Available',
  },
  {
    id: 'seed-03',
    crop: 'Paddy / Rice',
    variety: 'Jhelum / K-39 — Traditional High Aroma',
    category: 'Foundation Seed',
    availableQty: '30 Quintals',
    unitPrice: '₹ 48 / kg',
    unit: 'Kg',
    season: 'Kharif 2026',
    status: 'Available',
  },
  {
    id: 'seed-04',
    crop: 'Yellow Sarson / Mustard',
    variety: 'Shalimar Sarson-2 (High oil content 42%)',
    category: 'Breeder Seed',
    availableQty: '18 Quintals',
    unitPrice: '₹ 85 / kg',
    unit: 'Kg',
    season: 'Rabi 2026-27',
    status: 'Limited Stock',
  },
  {
    id: 'seed-05',
    crop: 'Apple Clonal Rootstock',
    variety: 'M9 & MM106 Virus-Indexed Clonal Rootstocks',
    category: 'Planting Material',
    availableQty: '4,500 Plants',
    unitPrice: '₹ 110 / plant',
    unit: 'Plant',
    season: 'Spring 2026',
    status: 'Available',
  },
  {
    id: 'seed-06',
    crop: 'Bio-Fungicide',
    variety: 'Trichoderma viride (KVK Formulated Strain)',
    category: 'Bio-Control / Compost',
    availableQty: '420 Packets (1 kg each)',
    unitPrice: '₹ 90 / packet',
    unit: 'Pkt',
    season: 'All Year',
    status: 'Available',
  },
  {
    id: 'seed-07',
    crop: 'Enriched Vermicompost',
    variety: 'KVK Organic Vermicompost with beneficial microbes',
    category: 'Bio-Control / Compost',
    availableQty: '120 Bags (40 kg bag)',
    unitPrice: '₹ 280 / bag',
    unit: 'Bag',
    season: 'All Year',
    status: 'Available',
  },
];

export const INITIAL_QUERIES: FarmerQuery[] = [
  {
    id: 'q-101',
    farmerName: 'Mohammad Shafi Mir',
    village: 'Ladoo',
    tehsil: 'Pampore',
    phone: '94191XXXXX',
    crop: 'Saffron',
    subject: 'Yellowing of young saffron leaves and soft rotten corms',
    question:
      'My saffron corms in the 3rd year field have developed soft rot around the base with white fungal mycelium. Leaves are turning pale prematurely. What immediate treatment is recommended?',
    date: '2026-03-18',
    status: 'Answered',
    response:
      'The symptoms indicate Corm Rot caused by Fusarium oxysporum / Rhizoctonia. Drench the affected patches immediately with Carbendazim 50 WP (Bavistin) @ 1.5 g/L or Mancozeb 75 WP @ 2.5 g/L of water. Remove badly rotten corms and bury away from the field. In future planting, strictly dip corms in Trichoderma viride suspension @ 10g/L for 30 minutes before planting.',
    expertName: 'Dr. Shahida Altaf & Dr. M. A. Wani',
  },
  {
    id: 'q-102',
    farmerName: 'Bashir Ahmad Bhat',
    village: 'Tahab',
    tehsil: 'Pulwama',
    phone: '97972XXXXX',
    crop: 'Apple',
    subject: 'Spray timing for High Density Gala and Granny Smith',
    question:
      'When should we spray Horticultural Mineral Oil (HMO) on Gala high density trees grafted on M9? Trees are between silver tip and early green tip.',
    date: '2026-03-19',
    status: 'Answered',
    response:
      'Spray HMO (2% concentration, i.e., 2 litres in 100 litres of water) right at the late Silver Tip to early Green Tip stage on a bright sunny day when minimum temperature remains above 4°C. Ensure spray coats the branches evenly to smother overwintering eggs of European Red Mite and scale insects.',
    expertName: 'Dr. Jauhar Rafeeq (SMS Entomology)',
  },
  {
    id: 'q-103',
    farmerName: 'Ghulam Hassan Dar',
    village: 'Aripal',
    tehsil: 'Tral',
    phone: '99064XXXXX',
    crop: 'Brown Sarson',
    subject: 'Yellowing of leaves in mustard after recent rains',
    question:
      'After the recent rain spells in Tral, lower leaves in our mustard crop have developed water-soaked yellowish lesions. How can we distinguish sulfur deficiency from white rust?',
    date: '2026-03-20',
    status: 'Answered',
    response:
      'Check the undersides of the leaves. White to cream-colored raised pustules (blisters) indicate White Rust (Albugo candida). If leaves are simply uniformly pale yellow without blisters, it is temporary nitrogen/sulfur leaching from saturated soil. For White Rust, apply a spray of Metalaxyl 8% + Mancozeb 64% (Ridomil MZ) @ 2 g/litre during clear weather.',
    expertName: 'Dr. Tariq Ahmad Dar (SMS Agronomy)',
  },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'story-01',
    farmerName: 'Ab. Rashid Wani',
    village: 'Konibal, Pampore',
    enterprise: 'High-Density Saffron Cultivation & Micro-Sprinkler Irrigation',
    innovation:
      'Adopted KVK Pulwama recommendation of raised bed saffron cultivation with certified 10–12g corms and drip-fertigation under National Saffron Mission.',
    annualIncomeBefore: '₹ 1,80,000 / ha',
    annualIncomeAfter: '₹ 6,50,000 / ha',
    impact:
      'Stigma yield increased from 2.1 kg/ha to 7.8 kg/ha. Stigma crocin content (coloring strength) tested superior grade at National Saffron Mission spice park Dussu.',
    image: KVK_ASSETS.saffronKarewa,
  },
  {
    id: 'story-02',
    farmerName: 'Shabir Ahmad Malik',
    village: 'Achan, Pulwama',
    enterprise: 'Intensive High Density Apple Orchard (M9 Clonal Rootstock)',
    innovation:
      'Replaced declining 40-year old seedling orchard with 3,000 trees/ha of Gala, Red Velox and Granny Smith on four-wire trellis with solar-powered drip system guided by KVK scientists.',
    annualIncomeBefore: '₹ 3,20,000 / acre',
    annualIncomeAfter: '₹ 14,80,000 / acre',
    impact:
      'Commercial bearing achieved in 2nd year. 92% fruit categorized as premium "A-Grade" with export-quality red coloration and uniform sizing.',
    image: KVK_ASSETS.appleMotherBlock,
  },
  {
    id: 'story-03',
    farmerName: 'Parveena Akhtar',
    village: 'Malangpora (Women SHG Lead)',
    enterprise: 'Commercial Mushroom Cultivation & Value Added Pickles',
    innovation:
      'Trained at KVK Pulwama vocational programme in spawn production, pasteurization of paddy straw, and oyster mushroom cropping in climate-controlled shed.',
    annualIncomeBefore: '₹ 45,000 (Subsistence)',
    annualIncomeAfter: '₹ 3,40,000 (Round the year)',
    impact:
      'Now coordinates 14 women farmers supplying fresh organic mushrooms to Pulwama town and Srinagar markets, with zero pesticide residues.',
    image: KVK_ASSETS.fieldDayFarmers,
  },
];

export const LATEST_NOTICES: NoticeItem[] = [
  {
    id: 'n-01',
    title: 'KVK Pulwama convened 28th SAC Meeting on 12th-July-2025 at Malangpora Campus',
    date: 'July 12, 2025',
    category: 'Event',
    isNew: true,
  },
  {
    id: 'n-02',
    title: 'Viksit Krishi Sankalp Abhiyan : A movement towards modern, sustainable, and profitable farming from 29th May to 12th June 2025',
    date: 'May 29, 2025',
    category: 'Event',
    isNew: true,
  },
  {
    id: 'n-03',
    title: 'Urgent Advisory: Pre-bloom spray schedule for High Density Apple Orchards in District Pulwama',
    date: 'March 20, 2026',
    category: 'Advisory',
    isNew: true,
  },
  {
    id: 'n-04',
    title: 'Sale & Booking Open: Quality Foundation Paddy Seed (SR-4 & Jhelum) at KVK Farm Malangpora',
    date: 'March 18, 2026',
    category: 'Circular',
  },
  {
    id: 'n-05',
    title: 'Free Soil Testing Campaign under Soil Health Card Scheme for Kakapora & Pampore Blocks',
    date: 'March 12, 2026',
    category: 'Circular',
  },
];

export const PHOTO_GALLERY: GalleryImage[] = [
  {
    id: 'g-1',
    title: 'Inauguration of High Density Apple Mother Block by Hon\'ble VC SKUAST-K',
    category: 'Apple Orchards',
    url: KVK_ASSETS.appleMotherBlock,
    date: 'July 2025',
    description: 'Inauguration ceremony of the modern Apple Mother Block at KVK Malangpora campus.',
  },
  {
    id: 'g-2',
    title: 'Saffron Harvest & Karewa Cultivation in Pampore, Pulwama',
    category: 'Saffron',
    url: KVK_ASSETS.saffronKarewa,
    date: 'Autumn',
    description: 'Farmers harvesting world-renowned GI Kashmiri saffron flowers in Pampore, Pulwama.',
  },
  {
    id: 'g-3',
    title: 'Paddy Cultivation Field Day (Variety SR-4) at Demonstration Site',
    category: 'Kisan Mela',
    url: KVK_ASSETS.fieldDayFarmers,
    date: 'Kharif Season',
    description: 'Farmers and KVK scientists inspecting high-yielding Shalimar Rice-4 demonstration plots.',
  },
  {
    id: 'g-4',
    title: 'Orchard Diagnostic Visit & Canopy Inspection in Pulwama',
    category: 'Trainings',
    url: KVK_ASSETS.orchardDiagnostic,
    date: 'Summer',
    description: 'Multi-disciplinary scientist visit to apple orchards for pest diagnosis and advisory.',
  },
  {
    id: 'g-5',
    title: '28th Scientific Advisory Committee (SAC) Meeting at Malangpora',
    category: 'Labs & Farm',
    url: KVK_ASSETS.eventsSeminar,
    date: 'July 12, 2025',
    description: 'Annual SAC review of On-Farm Trials, Frontline Demonstrations, and Extension Action Plans.',
  },
  {
    id: 'g-6',
    title: 'Head KVK Pulwama Farmer Orientation & Video Briefing',
    category: 'Trainings',
    url: KVK_ASSETS.headKvkMessage,
    date: '2026',
    description: 'Dr. Javaid Ahmad Mugloo addressing orchardists and saffron growers on technology adoption.',
  },
];

export const PULWAMA_TEHSILS = [
  'Pulwama',
  'Pampore',
  'Kakapora',
  'Tral',
  'Awantipora',
  'Rajpora',
  'Shadimarg',
  'Aripal',
  'Litter',
];
