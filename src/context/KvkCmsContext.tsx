import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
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
  serverTimestamp,
  writeBatch,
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

const DEFAULT_HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'slide-1',
    kicker: 'SKUAST-KASHMIR · ICAR · PULWAMA VALLEY',
    titleLine1: 'Empowering Farmers',
    titleLine2: 'Through Science',
    description:
      'Field demonstrations, training and applied research strengthening temperate horticulture & saffron across District Pulwama.',
    image: KVK_ASSETS.saffronKarewa,
    alt: 'Saffron crocus fields in Pampore Karewas with Himalayan mountains in Pulwama',
    sortOrder: 1,
  },
  {
    id: 'slide-2',
    kicker: 'HIGH DENSITY HORTICULTURE · MALANGPORA CAMPUS',
    titleLine1: 'Modern Apple',
    titleLine2: 'Mother Block',
    description:
      'Inaugurated by Hon’ble Vice Chancellor SKUAST-K to supply virus-indexed clonal rootstocks and boost orchard profitability.',
    image: KVK_ASSETS.appleMotherBlock,
    alt: 'High-Density Apple Mother Block at KVK Malangpora, Pulwama',
    sortOrder: 2,
  },
  {
    id: 'slide-3',
    kicker: 'ON-FARM TESTING · FRONTLINE DEMONSTRATIONS',
    titleLine1: 'Lab to Land',
    titleLine2: 'Extension Impact',
    description:
      'Bringing certified Shalimar Rice-4, oilseed CFLDs, and Soil Health Cards directly to 94 villages across Pulwama.',
    image: KVK_ASSETS.fieldDayFarmers,
    alt: 'Farmers and scientists during Field Day in Pulwama',
    sortOrder: 3,
  },
];

const BOOTSTRAPPED_ADMIN_EMAIL = 'pcpulwama@gmail.com';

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

interface KvkCmsContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  loadingCms: boolean;
  hasCustomFirestoreData: boolean;
  siteConfig: SiteConfigData;
  heroSlides: HeroSlideItem[];
  majorEvents: MajorEventItem[];
  notices: NoticeItem[];
  seedStock: SeedStockItem[];
  admins: AdminRecord[];
  signInAdminWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  refreshCmsData: () => Promise<void>;
  seedDefaultContent: () => Promise<void>;
  saveSiteConfig: (next: SiteConfigData) => Promise<void>;
  saveHeroSlide: (slide: Omit<HeroSlideItem, 'id'> & { id?: string }) => Promise<void>;
  deleteHeroSlide: (id: string) => Promise<void>;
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

  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [heroSlides, setHeroSlides] = useState<HeroSlideItem[]>(DEFAULT_HERO_SLIDES);
  const [majorEvents, setMajorEvents] = useState<MajorEventItem[]>(MAJOR_EVENTS);
  const [notices, setNotices] = useState<NoticeItem[]>(LATEST_NOTICES);
  const [seedStock, setSeedStock] = useState<SeedStockItem[]>(SEED_STOCK_INVENTORY);
  const [admins, setAdmins] = useState<AdminRecord[]>([]);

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

  // Load public CMS content cleanly with bounded one-time reads
  const refreshCmsData = useCallback(async () => {
    setLoadingCms(true);
    try {
      const [configSnap, slidesSnap, eventsSnap, noticesSnap, seedsSnap] = await Promise.all([
        getDoc(doc(db, 'siteConfig', 'main')),
        getDocs(query(collection(db, 'heroSlides'), orderBy('sortOrder', 'asc'), limit(20))),
        getDocs(query(collection(db, 'events'), orderBy('createdAt', 'desc'), limit(30))),
        getDocs(query(collection(db, 'notices'), orderBy('createdAt', 'desc'), limit(30))),
        getDocs(query(collection(db, 'seedStock'), orderBy('createdAt', 'desc'), limit(50))),
      ]);

      let anyCustom = false;

      if (configSnap.exists()) {
        anyCustom = true;
        const d = configSnap.data();
        setSiteConfig({
          shortName: d.shortName ?? DEFAULT_SITE_CONFIG.shortName,
          narsStatement: d.narsStatement ?? DEFAULT_SITE_CONFIG.narsStatement,
          headName: d.headName ?? DEFAULT_SITE_CONFIG.headName,
          headRole: d.headRole ?? DEFAULT_SITE_CONFIG.headRole,
          headMessage: d.headMessage ?? DEFAULT_SITE_CONFIG.headMessage,
          aboutGenesis: d.aboutGenesis ?? DEFAULT_SITE_CONFIG.aboutGenesis,
          phone: d.phone ?? DEFAULT_SITE_CONFIG.phone,
          mobile: d.mobile ?? DEFAULT_SITE_CONFIG.mobile,
          email: d.email ?? DEFAULT_SITE_CONFIG.email,
          address: d.address ?? DEFAULT_SITE_CONFIG.address,
          hours: d.hours ?? DEFAULT_SITE_CONFIG.hours,
          farmersTrained: d.farmersTrained ?? DEFAULT_SITE_CONFIG.farmersTrained,
          fldConducted: d.fldConducted ?? DEFAULT_SITE_CONFIG.fldConducted,
          soilSamplesTested: d.soilSamplesTested ?? DEFAULT_SITE_CONFIG.soilSamplesTested,
          seedSuppliedQuintals: d.seedSuppliedQuintals ?? DEFAULT_SITE_CONFIG.seedSuppliedQuintals,
          villagesAdopted: d.villagesAdopted ?? DEFAULT_SITE_CONFIG.villagesAdopted,
          extensionActivities: d.extensionActivities ?? DEFAULT_SITE_CONFIG.extensionActivities,
        });
      }

      if (!slidesSnap.empty) {
        anyCustom = true;
        setHeroSlides(
          slidesSnap.docs.map((docSnap) => ({
            id: docSnap.id,
            kicker: docSnap.data().kicker,
            titleLine1: docSnap.data().titleLine1,
            titleLine2: docSnap.data().titleLine2,
            description: docSnap.data().description,
            image: resolveKvkAssetUrl(docSnap.data().image),
            alt: docSnap.data().alt,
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
      // Keep local fallback content if offline or uninitialized, but log structured error if permission denied
      if (error instanceof Error && error.message.toLowerCase().includes('permission')) {
        handleFirestoreError(error, OperationType.LIST, 'siteConfig/events/notices');
      }
    } finally {
      setLoadingCms(false);
    }
  }, []);

  useEffect(() => {
    void refreshCmsData();
  }, [refreshCmsData]);

  const signInAdminWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
  };

  const signOutAdmin = async () => {
    await signOut(auth);
  };

  // Explicit admin action to seed starter KVK Pulwama content into Firestore
  const seedDefaultContent = async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Sign in required.');
    const path = 'siteConfig/main & initial collections';
    try {
      const batch = writeBatch(db);
      const now = serverTimestamp();

      batch.set(doc(db, 'siteConfig', 'main'), {
        ...siteConfig,
        updatedBy: uid,
        updatedAt: now,
      });

      DEFAULT_HERO_SLIDES.slice(0, 3).forEach((s) => {
        batch.set(doc(db, 'heroSlides', s.id), {
          kicker: s.kicker.slice(0, 140),
          titleLine1: s.titleLine1.slice(0, 100),
          titleLine2: s.titleLine2.slice(0, 100),
          description: s.description.slice(0, 400),
          image: s.image.slice(0, 500),
          alt: s.alt.slice(0, 200),
          sortOrder: s.sortOrder,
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
      await setDoc(doc(db, 'siteConfig', 'main'), {
        shortName: next.shortName.trim().slice(0, 100),
        narsStatement: next.narsStatement.trim().slice(0, 800),
        headName: next.headName.trim().slice(0, 120),
        headRole: next.headRole.trim().slice(0, 150),
        headMessage: next.headMessage.trim().slice(0, 2000),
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
      });
      setSiteConfig(next);
      setHasCustomFirestoreData(true);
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
      const existingSnap = await getDoc(doc(db, 'heroSlides', docId));
      const payload = {
        kicker: slide.kicker.trim().slice(0, 140),
        titleLine1: slide.titleLine1.trim().slice(0, 100),
        titleLine2: slide.titleLine2.trim().slice(0, 100),
        description: slide.description.trim().slice(0, 400),
        image: slide.image.trim().slice(0, 500),
        alt: slide.alt.trim().slice(0, 200),
        sortOrder: Number(slide.sortOrder) || 1,
        authorId: existingSnap.exists() ? existingSnap.data().authorId : uid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'heroSlides', docId), payload);
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteHeroSlide = async (id: string) => {
    const docId = sanitizeId(id);
    const path = `heroSlides/${docId}`;
    try {
      await deleteDoc(doc(db, 'heroSlides', docId));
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
      const existingSnap = await getDoc(doc(db, 'events', docId));
      const payload = {
        title: evt.title.trim().slice(0, 180),
        date: evt.date.trim().slice(0, 80),
        summary: evt.summary.trim().slice(0, 800),
        fullReport: evt.fullReport.trim().slice(0, 2500),
        venue: evt.venue.trim().slice(0, 200),
        collaborators: evt.collaborators.trim().slice(0, 250),
        image: (evt.image || '').trim().slice(0, 500),
        customGraphic: evt.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : 'none',
        authorId: existingSnap.exists() ? existingSnap.data().authorId : uid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'events', docId), payload);
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteMajorEvent = async (id: string) => {
    const docId = sanitizeId(id);
    const path = `events/${docId}`;
    try {
      await deleteDoc(doc(db, 'events', docId));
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
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteNotice = async (id: string) => {
    const docId = sanitizeId(id);
    const path = `notices/${docId}`;
    try {
      await deleteDoc(doc(db, 'notices', docId));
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
      await refreshCmsData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteSeedStockItem = async (id: string) => {
    const docId = sanitizeId(id);
    const path = `seedStock/${docId}`;
    try {
      await deleteDoc(doc(db, 'seedStock', docId));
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
        siteConfig,
        heroSlides,
        majorEvents,
        notices,
        seedStock,
        admins,
        signInAdminWithGoogle,
        signOutAdmin,
        refreshCmsData,
        seedDefaultContent,
        saveSiteConfig,
        saveHeroSlide,
        deleteHeroSlide,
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
