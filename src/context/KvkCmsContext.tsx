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
  setDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  Timestamp,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  KVK_INFO,
  KVK_ASSETS,
  MAJOR_EVENTS,
  LATEST_NOTICES,
  SEED_STOCK_INVENTORY,
  MajorEventItem,
} from '../data/kvkData';
import { NoticeItem, SeedStockItem } from '../types/kvk';

export interface SiteConfigData {
  shortName: string;
  narsStatement: string;
  headName: string;
  headRole: string;
  headMessage: string;
  headImage: string;
  headVideoUrl: string;
  aboutGenesis: string;
  phone: string;
  mobile: string;
  email: string;
  address: string;
  hours: string;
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
  phone: KVK_INFO.phone,
  mobile: KVK_INFO.mobile,
  email: KVK_INFO.email,
  address: KVK_INFO.address,
  hours: KVK_INFO.hours,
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

const BOOTSTRAPPED_ADMIN_EMAIL = 'pcpulwama@gmail.com';
const CMS_SYNC_CHANNEL = 'kvk-pulwama-cms-sync';
const CMS_SYNC_STORAGE_KEY = 'kvk_pulwama_cms_sync_ts';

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
    phone: typeof d.phone === 'string' ? d.phone : DEFAULT_SITE_CONFIG.phone,
    mobile: typeof d.mobile === 'string' ? d.mobile : DEFAULT_SITE_CONFIG.mobile,
    email: typeof d.email === 'string' ? d.email : DEFAULT_SITE_CONFIG.email,
    address: typeof d.address === 'string' ? d.address : DEFAULT_SITE_CONFIG.address,
    hours: typeof d.hours === 'string' ? d.hours : DEFAULT_SITE_CONFIG.hours,
    farmersTrained: typeof d.farmersTrained === 'string' ? d.farmersTrained : DEFAULT_SITE_CONFIG.farmersTrained,
    fldConducted: typeof d.fldConducted === 'string' ? d.fldConducted : DEFAULT_SITE_CONFIG.fldConducted,
    soilSamplesTested: typeof d.soilSamplesTested === 'string' ? d.soilSamplesTested : DEFAULT_SITE_CONFIG.soilSamplesTested,
    seedSuppliedQuintals:
      typeof d.seedSuppliedQuintals === 'string' ? d.seedSuppliedQuintals : DEFAULT_SITE_CONFIG.seedSuppliedQuintals,
    villagesAdopted: typeof d.villagesAdopted === 'string' ? d.villagesAdopted : DEFAULT_SITE_CONFIG.villagesAdopted,
    extensionActivities:
      typeof d.extensionActivities === 'string' ? d.extensionActivities : DEFAULT_SITE_CONFIG.extensionActivities,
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
    phone: next.phone.trim().slice(0, 40),
    mobile: next.mobile.trim().slice(0, 40),
    email: next.email.trim().slice(0, 120),
    address: next.address.trim().slice(0, 300),
    hours: next.hours.trim().slice(0, 160),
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

interface KvkCmsContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  loadingCms: boolean;
  hasCustomFirestoreData: boolean;
  lastUpdatedLabel: string;
  siteConfig: SiteConfigData;
  heroSlides: HeroSlideItem[];
  frontCards: FrontCardItem[];
  majorEvents: MajorEventItem[];
  notices: NoticeItem[];
  seedStock: SeedStockItem[];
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
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState<string>('12/11/2026');

  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [heroSlides, setHeroSlides] = useState<HeroSlideItem[]>([]);
  const [frontCards, setFrontCards] = useState<FrontCardItem[]>(DEFAULT_FRONT_CARDS);
  const [majorEvents, setMajorEvents] = useState<MajorEventItem[]>(MAJOR_EVENTS);
  const [notices, setNotices] = useState<NoticeItem[]>(LATEST_NOTICES);
  const [seedStock, setSeedStock] = useState<SeedStockItem[]>(SEED_STOCK_INVENTORY);
  const [admins, setAdmins] = useState<AdminRecord[]>([]);

  const hasConfigInDbRef = useRef(false);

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

  // Manual / fallback one-time refresh
  const refreshCmsData = useCallback(async () => {
    setLoadingCms(true);
    try {
      const [configSnap, slidesSnap, cardsSnap, eventsSnap, noticesSnap, seedsSnap] = await Promise.all([
        getDoc(doc(db, 'siteConfig', 'main')),
        getDocs(query(collection(db, 'heroSlides'), orderBy('sortOrder', 'asc'), limit(20))),
        getDocs(query(collection(db, 'frontCards'), orderBy('sortOrder', 'asc'), limit(12))),
        getDocs(query(collection(db, 'events'), orderBy('createdAt', 'desc'), limit(30))),
        getDocs(query(collection(db, 'notices'), orderBy('createdAt', 'desc'), limit(30))),
        getDocs(query(collection(db, 'seedStock'), orderBy('createdAt', 'desc'), limit(50))),
      ]);

      let anyCustom = false;

      if (configSnap.exists()) {
        anyCustom = true;
        hasConfigInDbRef.current = true;
        const d = configSnap.data();
        setSiteConfig(mapSiteConfigDoc(d));
        if (d.updatedAt instanceof Timestamp) {
          setLastUpdatedLabel(d.updatedAt.toDate().toLocaleDateString('en-GB'));
        }
      }

      if (!slidesSnap.empty) {
        anyCustom = true;
        setHeroSlides(
          slidesSnap.docs.map((docSnap) => ({
            id: docSnap.id,
            kicker: docSnap.data().kicker ?? '',
            titleLine1: docSnap.data().titleLine1 ?? '',
            titleLine2: docSnap.data().titleLine2 ?? '',
            description: docSnap.data().description ?? '',
            image: resolveKvkAssetUrl(docSnap.data().image),
            alt: docSnap.data().alt ?? '',
            imageFit: docSnap.data().imageFit ?? 'auto',
            sortOrder: docSnap.data().sortOrder ?? 1,
          }))
        );
      } else {
        setHeroSlides([]);
      }

      if (!cardsSnap.empty) {
        anyCustom = true;
        setFrontCards(
          cardsSnap.docs.map((docSnap) => ({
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
          }))
        );
      }

      if (!eventsSnap.empty) {
        anyCustom = true;
        setMajorEvents(
          eventsSnap.docs.map((docSnap) => ({
            id: docSnap.id,
            title: docSnap.data().title,
            date: docSnap.data().date,
            summary: docSnap.data().summary,
            fullReport: docSnap.data().fullReport,
            venue: docSnap.data().venue,
            collaborators: docSnap.data().collaborators,
            image: resolveKvkAssetUrl(docSnap.data().image || ''),
            customGraphic:
              docSnap.data().customGraphic === 'viksit-krishi' ? 'viksit-krishi' : undefined,
          }))
        );
      }

      if (!noticesSnap.empty) {
        anyCustom = true;
        setNotices(
          noticesSnap.docs.map((docSnap) => ({
            id: docSnap.id,
            title: docSnap.data().title,
            date: docSnap.data().date,
            category: docSnap.data().category,
          }))
        );
      }

      if (!seedsSnap.empty) {
        anyCustom = true;
        setSeedStock(
          seedsSnap.docs.map((docSnap) => ({
            id: docSnap.id,
            crop: docSnap.data().crop,
            variety: docSnap.data().variety,
            category: docSnap.data().category,
            availableQty: docSnap.data().availableQty,
            unitPrice: docSnap.data().unitPrice,
            unit: docSnap.data().unit,
            season: docSnap.data().season,
            status: docSnap.data().status,
          }))
        );
      }

      setHasCustomFirestoreData(anyCustom);
    } catch (error) {
      if (error instanceof Error && error.message.toLowerCase().includes('permission')) {
        handleFirestoreError(error, OperationType.LIST, 'siteConfig/events/notices');
      }
    } finally {
      setLoadingCms(false);
    }
  }, []);

  // Real-time Firestore listeners + cross-tab instant sync so Admin edits reflect automatically on the public website
  useEffect(() => {
    setLoadingCms(true);
    let pendingInitial = 6;
    const markSettled = () => {
      pendingInitial -= 1;
      if (pendingInitial <= 0) {
        setLoadingCms(false);
      }
    };

    const handleSnapErr = (path: string) => (error: Error) => {
      markSettled();
      if (error.message.toLowerCase().includes('permission')) {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    };

    const unsubConfig = onSnapshot(
      doc(db, 'siteConfig', 'main'),
      (snap) => {
        if (snap.exists()) {
          hasConfigInDbRef.current = true;
          setHasCustomFirestoreData(true);
          const d = snap.data();
          setSiteConfig(mapSiteConfigDoc(d));
          if (d.updatedAt instanceof Timestamp) {
            setLastUpdatedLabel(d.updatedAt.toDate().toLocaleDateString('en-GB'));
          } else {
            setLastUpdatedLabel(new Date().toLocaleDateString('en-GB'));
          }
        }
        markSettled();
      },
      handleSnapErr('siteConfig/main')
    );

    const unsubSlides = onSnapshot(
      query(collection(db, 'heroSlides'), orderBy('sortOrder', 'asc'), limit(20)),
      (snap) => {
        if (!snap.empty) {
          setHasCustomFirestoreData(true);
          setHeroSlides(
            snap.docs.map((docSnap) => ({
              id: docSnap.id,
              kicker: docSnap.data().kicker ?? '',
              titleLine1: docSnap.data().titleLine1 ?? '',
              titleLine2: docSnap.data().titleLine2 ?? '',
              description: docSnap.data().description ?? '',
              image: resolveKvkAssetUrl(docSnap.data().image),
              alt: docSnap.data().alt ?? '',
              imageFit: docSnap.data().imageFit ?? 'auto',
              sortOrder: docSnap.data().sortOrder ?? 1,
            }))
          );
        } else {
          setHeroSlides([]);
        }
        markSettled();
      },
      handleSnapErr('heroSlides')
    );

    const unsubFrontCards = onSnapshot(
      query(collection(db, 'frontCards'), orderBy('sortOrder', 'asc'), limit(12)),
      (snap) => {
        if (!snap.empty) {
          setHasCustomFirestoreData(true);
          setFrontCards(
            snap.docs.map((docSnap) => ({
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
            }))
          );
        }
        markSettled();
      },
      handleSnapErr('frontCards')
    );

    const unsubEvents = onSnapshot(
      query(collection(db, 'events'), orderBy('createdAt', 'desc'), limit(30)),
      (snap) => {
        if (!snap.empty) {
          setHasCustomFirestoreData(true);
          setMajorEvents(
            snap.docs.map((docSnap) => ({
              id: docSnap.id,
              title: docSnap.data().title,
              date: docSnap.data().date,
              summary: docSnap.data().summary,
              fullReport: docSnap.data().fullReport,
              venue: docSnap.data().venue,
              collaborators: docSnap.data().collaborators,
              image: resolveKvkAssetUrl(docSnap.data().image || ''),
              customGraphic:
                docSnap.data().customGraphic === 'viksit-krishi' ? 'viksit-krishi' : undefined,
            }))
          );
        } else if (hasConfigInDbRef.current) {
          setMajorEvents([]);
        }
        markSettled();
      },
      handleSnapErr('events')
    );

    const unsubNotices = onSnapshot(
      query(collection(db, 'notices'), orderBy('createdAt', 'desc'), limit(30)),
      (snap) => {
        if (!snap.empty) {
          setHasCustomFirestoreData(true);
          setNotices(
            snap.docs.map((docSnap) => ({
              id: docSnap.id,
              title: docSnap.data().title,
              date: docSnap.data().date,
              category: docSnap.data().category,
            }))
          );
        } else if (hasConfigInDbRef.current) {
          setNotices([]);
        }
        markSettled();
      },
      handleSnapErr('notices')
    );

    const unsubSeeds = onSnapshot(
      query(collection(db, 'seedStock'), orderBy('createdAt', 'desc'), limit(50)),
      (snap) => {
        if (!snap.empty) {
          setHasCustomFirestoreData(true);
          setSeedStock(
            snap.docs.map((docSnap) => ({
              id: docSnap.id,
              crop: docSnap.data().crop,
              variety: docSnap.data().variety,
              category: docSnap.data().category,
              availableQty: docSnap.data().availableQty,
              unitPrice: docSnap.data().unitPrice,
              unit: docSnap.data().unit,
              season: docSnap.data().season,
              status: docSnap.data().status,
            }))
          );
        } else if (hasConfigInDbRef.current) {
          setSeedStock([]);
        }
        markSettled();
      },
      handleSnapErr('seedStock')
    );

    // Cross-tab BroadcastChannel + storage fallback listener for instant synchronization
    let bc: BroadcastChannel | null = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        bc = new BroadcastChannel(CMS_SYNC_CHANNEL);
        bc.onmessage = (ev) => {
          if (ev.data?.type === 'CMS_UPDATED') {
            void refreshCmsData();
          }
        };
      } catch {
        bc = null;
      }
    }

    const handleStorageSync = (ev: StorageEvent) => {
      if (ev.key === CMS_SYNC_STORAGE_KEY) {
        void refreshCmsData();
      }
    };
    window.addEventListener('storage', handleStorageSync);

    return () => {
      unsubConfig();
      unsubSlides();
      unsubFrontCards();
      unsubEvents();
      unsubNotices();
      unsubSeeds();
      bc?.close();
      window.removeEventListener('storage', handleStorageSync);
    };
  }, [refreshCmsData]);

  const signInAdminWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
  };

  const signOutAdmin = async () => {
    await signOut(auth);
  };

  // Helper: on the very first admin write, seed starter collections if siteConfig/main does not exist yet
  const ensureCmsInitialized = async (uid: string, customConfig?: SiteConfigData) => {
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
          image: c.image.slice(0, 500),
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
      MAJOR_EVENTS.forEach((evt) => {
        batch.set(doc(db, 'events', evt.id), {
          title: evt.title.slice(0, 180),
          date: evt.date.slice(0, 80),
          summary: evt.summary.slice(0, 800),
          fullReport: evt.fullReport.slice(0, 2500),
          venue: evt.venue.slice(0, 200),
          collaborators: evt.collaborators.slice(0, 250),
          image: (evt.image || '').slice(0, 500),
          customGraphic: evt.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : 'none',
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
  };

  // Explicit admin action to seed starter KVK Pulwama content into Firestore
  const seedDefaultContent = async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Sign in required.');
    const path = 'siteConfig/main & initial collections';
    try {
      const batch = writeBatch(db);
      const now = serverTimestamp();

      batch.set(doc(db, 'siteConfig', 'main'), buildConfigPayload(siteConfig, uid));

      DEFAULT_FRONT_CARDS.forEach((c) => {
        batch.set(doc(db, 'frontCards', c.id), {
          title: c.title.slice(0, 100),
          description: c.description.slice(0, 400),
          image: c.image.slice(0, 500),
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

      MAJOR_EVENTS.slice(0, 6).forEach((evt) => {
        batch.set(doc(db, 'events', evt.id), {
          title: evt.title.slice(0, 180),
          date: evt.date.slice(0, 80),
          summary: evt.summary.slice(0, 800),
          fullReport: evt.fullReport.slice(0, 2500),
          venue: evt.venue.slice(0, 200),
          collaborators: evt.collaborators.slice(0, 250),
          image: (evt.image || '').slice(0, 500),
          customGraphic: evt.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : 'none',
          authorId: uid,
          createdAt: now,
          updatedAt: now,
        });
      });

      LATEST_NOTICES.slice(0, 5).forEach((n) => {
        batch.set(doc(db, 'notices', n.id), {
          title: n.title.slice(0, 260),
          date: n.date.slice(0, 60),
          category: n.category,
          authorId: uid,
          createdAt: now,
          updatedAt: now,
        });
      });

      SEED_STOCK_INVENTORY.slice(0, 7).forEach((seed) => {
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

      await batch.commit();
      hasConfigInDbRef.current = true;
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
      setHasCustomFirestoreData(true);
      setLastUpdatedLabel(new Date().toLocaleDateString('en-GB'));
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
      setHasCustomFirestoreData(true);
      setLastUpdatedLabel(new Date().toLocaleDateString('en-GB'));
      broadcastCmsUpdate();
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const saveHeroSlide = async (slide: Omit<HeroSlideItem, 'id'> & { id?: string }) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = slide.id ? sanitizeId(slide.id) : sanitizeId(`slide-${Date.now()}`);
    const path = `heroSlides/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      const existingSnap = await getDoc(doc(db, 'heroSlides', docId));
      const payload = {
        kicker: (slide.kicker || '').trim().slice(0, 140),
        titleLine1: (slide.titleLine1 || '').trim().slice(0, 100),
        titleLine2: (slide.titleLine2 || '').trim().slice(0, 100),
        description: (slide.description || '').trim().slice(0, 400),
        image: slide.image.trim().slice(0, 800000),
        alt: (slide.alt || '').trim().slice(0, 200),
        imageFit: slide.imageFit === 'cover' || slide.imageFit === 'contain' ? slide.imageFit : 'auto',
        sortOrder: Number(slide.sortOrder) || 1,
        authorId: existingSnap.exists() ? existingSnap.data().authorId : uid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'heroSlides', docId), payload);
      broadcastCmsUpdate();
      await refreshCmsData();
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
      broadcastCmsUpdate();
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const ensureFrontCardsSeeded = async (uid: string) => {
    const existingCards = await getDocs(query(collection(db, 'frontCards'), limit(1)));
    if (!existingCards.empty) return;
    const batch = writeBatch(db);
    const now = serverTimestamp();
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
    await batch.commit();
  };

  const saveFrontCard = async (card: Omit<FrontCardItem, 'id'> & { id?: string }) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = card.id ? sanitizeId(card.id) : sanitizeId(`card-${Date.now()}`);
    const path = `frontCards/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      await ensureFrontCardsSeeded(uid);
      const existingSnap = await getDoc(doc(db, 'frontCards', docId));
      const payload = {
        title: card.title.trim().slice(0, 100),
        description: card.description.trim().slice(0, 400),
        image: (card.image || '').trim().slice(0, 800000),
        alt: (card.alt || '').trim().slice(0, 200),
        ctaLabel: (card.ctaLabel || 'Know More').trim().slice(0, 50),
        actionType: card.actionType === 'ask-expert' ? 'ask-expert' : 'tab',
        targetTab: (card.targetTab || '').trim().slice(0, 40),
        isPhone: Boolean(card.isPhone),
        sortOrder: Number(card.sortOrder) || 1,
        authorId: existingSnap.exists() ? existingSnap.data().authorId : uid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'frontCards', docId), payload);
      broadcastCmsUpdate();
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteFrontCard = async (id: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = sanitizeId(id);
    const path = `frontCards/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      await ensureFrontCardsSeeded(uid);
      await deleteDoc(doc(db, 'frontCards', docId));
      broadcastCmsUpdate();
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveMajorEvent = async (evt: Omit<MajorEventItem, 'id'> & { id?: string }) => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Admin authentication required.');
    const docId = evt.id ? sanitizeId(evt.id) : sanitizeId(`evt-${Date.now()}`);
    const path = `events/${docId}`;
    try {
      await ensureCmsInitialized(uid);
      const existingSnap = await getDoc(doc(db, 'events', docId));
      const payload = {
        title: evt.title.trim().slice(0, 180),
        date: evt.date.trim().slice(0, 80),
        summary: evt.summary.trim().slice(0, 800),
        fullReport: evt.fullReport.trim().slice(0, 2500),
        venue: evt.venue.trim().slice(0, 200),
        collaborators: evt.collaborators.trim().slice(0, 250),
        image: (evt.image || '').trim().slice(0, 800000),
        customGraphic: evt.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : 'none',
        authorId: existingSnap.exists() ? existingSnap.data().authorId : uid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'events', docId), payload);
      broadcastCmsUpdate();
      await refreshCmsData();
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
      broadcastCmsUpdate();
      await refreshCmsData();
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
      broadcastCmsUpdate();
      await refreshCmsData();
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
      broadcastCmsUpdate();
      await refreshCmsData();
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
      broadcastCmsUpdate();
      await refreshCmsData();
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
      broadcastCmsUpdate();
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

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
        lastUpdatedLabel,
        siteConfig,
        heroSlides,
        frontCards,
        majorEvents,
        notices,
        seedStock,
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
