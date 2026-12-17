export interface StaffMember {
  id: string;
  name: string;
  designation: string;
  discipline: string;
  qualification: string;
  email: string;
  phone?: string;
  photoUrl: string;
  specialization: string;
}

export interface AgroAdvisory {
  id: string;
  title: string;
  issueDate: string;
  validUntil: string;
  crops: string[];
  bulletinNo: string;
  summary: string;
  details: {
    crop: string;
    stage: string;
    advisory: string;
    preventiveMeasure: string;
  }[];
}

export interface TrainingProgram {
  id: string;
  title: string;
  category: 'Farmers' | 'Rural Youth' | 'Extension Personnel' | 'Women SHG';
  startDate: string;
  endDate: string;
  duration: string;
  venue: string;
  coordinator: string;
  totalSeats: number;
  availableSeats: number;
  eligibility: string;
  status: 'Open' | 'Filling Fast' | 'Closed';
}

export interface SeedStockItem {
  id: string;
  crop: string;
  variety: string;
  category: 'Breeder Seed' | 'Foundation Seed' | 'Certified Seed' | 'Planting Material' | 'Bio-Control / Compost';
  availableQty: string;
  unitPrice: string;
  unit: string;
  season: string;
  status: 'Available' | 'Limited Stock' | 'Booking Open';
}

export interface FarmerQuery {
  id: string;
  farmerName: string;
  village: string;
  tehsil: string;
  phone: string;
  crop: string;
  subject: string;
  question: string;
  date: string;
  status: 'Answered' | 'Under Review';
  response?: string;
  expertName?: string;
}

export interface SuccessStory {
  id: string;
  farmerName: string;
  village: string;
  enterprise: string;
  innovation: string;
  annualIncomeBefore: string;
  annualIncomeAfter: string;
  impact: string;
  image: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: 'Circular' | 'Tender' | 'Recruitment' | 'Advisory' | 'Event';
  isNew?: boolean;
  link?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'Saffron' | 'Apple Orchards' | 'Trainings' | 'Kisan Mela' | 'Labs & Farm' | 'Events';
  url: string;
  date: string;
  description: string;
}
