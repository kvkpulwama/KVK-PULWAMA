import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ShieldCheck,
  LogIn,
  LogOut,
  Save,
  Plus,
  Trash2,
  Edit3,
  RefreshCw,
  Database,
  FileText,
  Calendar,
  Image as ImageIcon,
  Megaphone,
  Sprout,
  Users,
  CheckCircle2,
  AlertTriangle,
  X,
  Upload,
  Globe,
  LayoutGrid,
  Video,
  Home,
  BookOpen,
  Award,
  Activity,
  FlaskConical,
  Table2,
  Tractor,
  CloudSun,
  MapPin,
  ArrowUp,
  ArrowDown,
  ExternalLink,
  Inbox,
} from 'lucide-react';
import { FIRESTORE_QUOTA_UPGRADE_URL } from '../firebase';
import {
  useKvkCms,
  SiteConfigData,
  HeroSlideItem,
  FrontCardItem,
} from '../context/KvkCmsContext';
import { MajorEventItem } from '../data/kvkData';
import { NoticeItem, SeedStockItem } from '../types/kvk';
import { compressAdminPhoto } from './admin/adminPhotoUtils';
import {
  AdminAboutPageEditor,
  AdminLeadershipPageEditor,
} from './admin/AdminAboutAndLeadershipEditors';
import {
  AdminActivitiesPageEditor,
  AdminOftPageEditor,
  AdminFldPageEditor,
} from './admin/AdminActivitiesOftFldEditors';
import {
  AdminCustomHiringPageEditor,
  AdminTeamPageEditor,
  AdminPublicationsPageEditor,
} from './admin/AdminHiringTeamPubsEditors';
import {
  AdminGalleryPageEditor,
  AdminWeatherPageEditor,
  AdminContactPageEditor,
} from './admin/AdminGalleryWeatherContactEditors';
import { AdminInquiriesManager } from './admin/AdminInquiriesManager';

type AdminPageTab =
  | 'home'
  | 'about'
  | 'leadership'
  | 'activities'
  | 'oft'
  | 'fld'
  | 'events'
  | 'custom-hiring'
  | 'team'
  | 'publications'
  | 'gallery'
  | 'weather'
  | 'contact'
  | 'inquiries'
  | 'admins';

type HomeSubTab = 'overview' | 'slides' | 'front-cards' | 'notices';
type HiringSubTab = 'machinery' | 'seeds';

export const AdminPanel: React.FC = () => {
  const {
    authReady,
    user,
    isAdmin,
    loadingCms,
    hasCustomFirestoreData,
    quotaExceeded,
    cmsSyncError,
    siteConfig,
    heroSlides,
    frontCards,
    majorEvents,
    notices,
    seedStock,
    leaders,
    thrustAreas,
    successStories,
    staffMembers,
    galleryItems,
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
  } = useKvkCms();

  const [activeSubTab, setActiveSubTab] = useState<AdminPageTab>('home');
  const [homeSubTab, setHomeSubTab] = useState<HomeSubTab>('overview');
  const [hiringSubTab, setHiringSubTab] = useState<HiringSubTab>('machinery');
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const pagesFormRef = useRef<HTMLFormElement>(null);
  const frontCardsFormRef = useRef<HTMLFormElement>(null);
  const eventsFormRef = useRef<HTMLFormElement>(null);
  const slidesFormRef = useRef<HTMLFormElement>(null);
  const noticesFormRef = useRef<HTMLFormElement>(null);
  const seedsFormRef = useRef<HTMLFormElement>(null);

  // Page & SiteConfig state
  const [configForm, setConfigForm] = useState<SiteConfigData>(siteConfig);
  useEffect(() => {
    setConfigForm(siteConfig);
  }, [siteConfig]);

  // Major Event form state
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventForm, setEventForm] = useState<{
    title: string;
    date: string;
    venue: string;
    collaborators: string;
    summary: string;
    fullReport: string;
    image: string;
    customGraphic: 'none' | 'viksit-krishi';
    sortOrder: number;
  }>({
    title: '',
    date: '',
    venue: 'KVK Campus, Malangpora, Pulwama',
    collaborators: 'KVK Pulwama (SKUAST-K)',
    summary: '',
    fullReport: '',
    image: '',
    customGraphic: 'none',
    sortOrder: majorEvents.length + 1,
  });

  // Hero Slide form state
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);
  const [slideForm, setSlideForm] = useState<Omit<HeroSlideItem, 'id'>>({
    kicker: '',
    titleLine1: '',
    titleLine2: '',
    description: '',
    image: '',
    alt: '',
    imageFit: 'auto',
    sortOrder: heroSlides.length + 1,
  });

  // Front Page Mandate Card form state
  const [editingFrontCardId, setEditingFrontCardId] = useState<string | null>(null);
  const [frontCardForm, setFrontCardForm] = useState<Omit<FrontCardItem, 'id'>>({
    title: '',
    description: '',
    image: '',
    alt: '',
    ctaLabel: 'Know More',
    actionType: 'tab',
    targetTab: 'about',
    isPhone: false,
    sortOrder: frontCards.length + 1,
  });

  // Dynamic photo presets built strictly from images uploaded/updated by the admin
  const dynamicPhotoPresets = useMemo(() => {
    const seen = new Set<string>();
    const list: { label: string; url: string }[] = [];

    const isDynamicUpdatedPhoto = (url: string | undefined) => {
      if (!url) return false;
      const trimmed = url.trim();
      if (!trimmed) return false;
      return (
        trimmed.startsWith('data:image/') ||
        trimmed.startsWith('/uploads/') ||
        /^https?:\/\//i.test(trimmed)
      );
    };

    const pushPhoto = (label: string, url: string | undefined) => {
      if (url && isDynamicUpdatedPhoto(url) && !seen.has(url)) {
        seen.add(url);
        list.push({ label, url });
      }
    };

    pushPhoto('HoD Photo · Head KVK Pulwama', siteConfig.headImage);

    heroSlides.forEach((s) => {
      const name =
        `${s.titleLine1 || ''} ${s.titleLine2 || ''}`.trim() ||
        s.alt ||
        s.kicker ||
        `Hero Slide #${s.sortOrder}`;
      pushPhoto(`Hero #${s.sortOrder} · ${name.slice(0, 44)}`, s.image);
    });

    frontCards.forEach((c) => pushPhoto(`Front Card · ${c.title.slice(0, 44)}`, c.image));
    majorEvents.forEach((evt) => pushPhoto(`Event · ${evt.title.slice(0, 44)}`, evt.image));
    leaders.forEach((l) => pushPhoto(`Leader · ${l.name.slice(0, 44)}`, l.photo));
    thrustAreas.forEach((t) => pushPhoto(`Thrust Area · ${t.title.slice(0, 44)}`, t.image));
    successStories.forEach((s) => pushPhoto(`Success Story · ${s.farmerName.slice(0, 44)}`, s.image));
    staffMembers.forEach((s) => pushPhoto(`Team · ${s.name.slice(0, 44)}`, s.photoUrl));
    galleryItems.forEach((g) => pushPhoto(`Gallery · ${g.title.slice(0, 44)}`, g.url));

    return list;
  }, [
    siteConfig.headImage,
    heroSlides,
    frontCards,
    majorEvents,
    leaders,
    thrustAreas,
    successStories,
    staffMembers,
    galleryItems,
  ]);

  // Notice form state
  const [editingNoticeId, setEditingNoticeId] = useState<string | null>(null);
  const [noticeForm, setNoticeForm] = useState<{
    title: string;
    date: string;
    category: NoticeItem['category'];
  }>({
    title: '',
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }),
    category: 'Circular',
  });

  // Seed Stock form state
  const [editingSeedId, setEditingSeedId] = useState<string | null>(null);
  const [seedForm, setSeedForm] = useState<Omit<SeedStockItem, 'id'>>({
    crop: '',
    variety: '',
    category: 'Certified Seed',
    availableQty: '',
    unitPrice: '',
    unit: 'Kg',
    season: 'Kharif 2026',
    status: 'Available',
  });

  // Admin Users form state
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');

  useEffect(() => {
    if (isAdmin && activeSubTab === 'admins') {
      void loadAdmins();
    }
  }, [isAdmin, activeSubTab, loadAdmins]);

  const showSuccess = (text: string) => {
    setStatusMsg({ type: 'success', text });
  };

  const showError = (err: unknown, fallback: string) => {
    const msg = err instanceof Error ? err.message : fallback;
    setStatusMsg({ type: 'error', text: msg || fallback });
  };

  const handleGoogleSignIn = async () => {
    setStatusMsg(null);
    setBusyAction('signin');
    try {
      await signInAdminWithGoogle();
    } catch (err) {
      showError(err, 'Google sign-in could not be completed.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleSeedContent = async () => {
    setStatusMsg(null);
    setBusyAction('seed');
    try {
      await seedDefaultContent();
      showSuccess('KVK Pulwama pages, events, notices, and seed stock synced to cloud database.');
    } catch (err) {
      showError(err, 'Failed to sync default content.');
    } finally {
      setBusyAction(null);
    }
  };

  const hasUnsavedConfig = JSON.stringify(configForm) !== JSON.stringify(siteConfig);
  const hasUnsavedActiveItem =
    (activeSubTab === 'home' &&
      homeSubTab === 'front-cards' &&
      Boolean(
        editingFrontCardId ||
          frontCardForm.title.trim() ||
          frontCardForm.description.trim() ||
          frontCardForm.image.trim()
      )) ||
    (activeSubTab === 'events' &&
      Boolean(
        editingEventId ||
          eventForm.title.trim() ||
          eventForm.summary.trim() ||
          eventForm.fullReport.trim()
      )) ||
    (activeSubTab === 'home' &&
      homeSubTab === 'slides' &&
      Boolean(
        editingSlideId ||
          slideForm.kicker.trim() ||
          slideForm.titleLine1.trim() ||
          slideForm.titleLine2.trim() ||
          slideForm.description.trim() ||
          slideForm.image.trim()
      )) ||
    (activeSubTab === 'home' &&
      homeSubTab === 'notices' &&
      Boolean(editingNoticeId || noticeForm.title.trim())) ||
    (activeSubTab === 'custom-hiring' &&
      hiringSubTab === 'seeds' &&
      Boolean(editingSeedId || seedForm.crop.trim() || seedForm.variety.trim()));
  const hasPendingChanges = hasUnsavedConfig || hasUnsavedActiveItem;

  const handleSaveSiteConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setBusyAction('save-config');
    try {
      await saveSiteConfig(configForm);
      showSuccess('Page content & website configuration updated live.');
    } catch (err) {
      showError(err, 'Could not save page settings. Check field lengths.');
    } finally {
      setBusyAction(null);
    }
  };

  const handlePublishAllToWebsite = async () => {
    setStatusMsg(null);

    if (activeSubTab === 'home' && homeSubTab === 'overview' && pagesFormRef.current) {
      if (!pagesFormRef.current.reportValidity()) return;
    }

    if (activeSubTab === 'home' && homeSubTab === 'front-cards' && hasUnsavedActiveItem && frontCardsFormRef.current) {
      if (!frontCardsFormRef.current.reportValidity()) return;
    } else if (activeSubTab === 'events' && hasUnsavedActiveItem && eventsFormRef.current) {
      if (!eventsFormRef.current.reportValidity()) return;
    } else if (activeSubTab === 'home' && homeSubTab === 'slides' && hasUnsavedActiveItem && slidesFormRef.current) {
      if (!slidesFormRef.current.reportValidity()) return;
    } else if (activeSubTab === 'home' && homeSubTab === 'notices' && hasUnsavedActiveItem && noticesFormRef.current) {
      if (!noticesFormRef.current.reportValidity()) return;
    } else if (activeSubTab === 'custom-hiring' && hiringSubTab === 'seeds' && hasUnsavedActiveItem && seedsFormRef.current) {
      if (!seedsFormRef.current.reportValidity()) return;
    }

    setBusyAction('publish-website');
    try {
      if (activeSubTab === 'home' && homeSubTab === 'front-cards' && hasUnsavedActiveItem) {
        await saveFrontCard({
          id: editingFrontCardId ?? undefined,
          ...frontCardForm,
        });
        resetFrontCardForm();
      } else if (activeSubTab === 'events' && hasUnsavedActiveItem) {
        await saveMajorEvent({
          id: editingEventId ?? undefined,
          title: eventForm.title,
          date: eventForm.date,
          venue: eventForm.venue,
          collaborators: eventForm.collaborators,
          summary: eventForm.summary,
          fullReport: eventForm.fullReport,
          image: eventForm.customGraphic === 'viksit-krishi' ? '' : eventForm.image,
          customGraphic: eventForm.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : undefined,
          sortOrder: eventForm.sortOrder,
        });
        resetEventForm();
      } else if (activeSubTab === 'home' && homeSubTab === 'slides' && hasUnsavedActiveItem) {
        await saveHeroSlide({
          id: editingSlideId ?? undefined,
          ...slideForm,
        });
        resetSlideForm();
      } else if (activeSubTab === 'home' && homeSubTab === 'notices' && hasUnsavedActiveItem) {
        await saveNotice({
          id: editingNoticeId ?? undefined,
          title: noticeForm.title,
          date: noticeForm.date,
          category: noticeForm.category,
        });
        resetNoticeForm();
      } else if (activeSubTab === 'custom-hiring' && hiringSubTab === 'seeds' && hasUnsavedActiveItem) {
        await saveSeedStockItem({
          id: editingSeedId ?? undefined,
          ...seedForm,
        });
        resetSeedForm();
      }

      await publishWebsiteChanges(configForm);
      showSuccess('Website updated! All changes are now live for end users.');
    } catch (err) {
      showError(err, 'Could not update changes on the website. Please check your inputs.');
    } finally {
      setBusyAction(null);
    }
  };

  const resetEventForm = () => {
    setEditingEventId(null);
    const maxOrder = majorEvents.reduce(
      (max, item, idx) => Math.max(max, item.sortOrder ?? idx + 1),
      0
    );
    setEventForm({
      title: '',
      date: '',
      venue: 'KVK Campus, Malangpora, Pulwama',
      collaborators: 'KVK Pulwama (SKUAST-K)',
      summary: '',
      fullReport: '',
      image: '',
      customGraphic: 'none',
      sortOrder: maxOrder + 1,
    });
  };

  const startEditEvent = (evt: MajorEventItem, fallbackOrder?: number) => {
    setEditingEventId(evt.id);
    setEventForm({
      title: evt.title,
      date: evt.date,
      venue: evt.venue,
      collaborators: evt.collaborators,
      summary: evt.summary,
      fullReport: evt.fullReport,
      image: evt.image || '',
      customGraphic: evt.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : 'none',
      sortOrder: evt.sortOrder ?? fallbackOrder ?? 1,
    });
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setBusyAction('save-event');
    try {
      await saveMajorEvent({
        id: editingEventId ?? undefined,
        title: eventForm.title,
        date: eventForm.date,
        venue: eventForm.venue,
        collaborators: eventForm.collaborators,
        summary: eventForm.summary,
        fullReport: eventForm.fullReport,
        image: eventForm.customGraphic === 'viksit-krishi' ? '' : eventForm.image,
        customGraphic: eventForm.customGraphic === 'viksit-krishi' ? 'viksit-krishi' : undefined,
        sortOrder: eventForm.sortOrder,
      });
      showSuccess(editingEventId ? 'Major Event updated.' : 'New Major Event published to portal.');
      resetEventForm();
    } catch (err) {
      showError(err, 'Failed to save event. Ensure summary and full report are at least 10 characters.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleMoveEventOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= majorEvents.length) return;
    setStatusMsg(null);
    setBusyAction(`reorder-evt-${majorEvents[index].id}`);
    try {
      const reordered = [...majorEvents];
      const [moved] = reordered.splice(index, 1);
      reordered.splice(targetIndex, 0, moved);
      await Promise.all(
        reordered.map((evt, idx) =>
          saveMajorEvent({
            ...evt,
            sortOrder: idx + 1,
          })
        )
      );
      showSuccess(`Event order updated. "${moved.title}" is now Order #${targetIndex + 1}.`);
    } catch (err) {
      showError(err, 'Could not update event display order.');
    } finally {
      setBusyAction(null);
    }
  };

  const optimizeAndUploadPhoto = async (
    file: File,
    kind: 'hero' | 'event' | 'head' | 'front-card'
  ): Promise<string> => {
    if (!user) throw new Error('Sign in required before uploading photos.');
    return compressAdminPhoto(file, kind === 'hero' ? 1280 : 900);
  };

  const handlePhotoFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    kind: 'hero' | 'event' | 'head' | 'front-card'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setStatusMsg(null);
    setBusyAction(`upload-${kind}`);
    try {
      const uploadedUrl = await optimizeAndUploadPhoto(file, kind);
      const cleanTitle = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
      if (kind === 'hero') {
        setSlideForm((prev) => ({
          ...prev,
          image: uploadedUrl,
          alt: !prev.alt.trim() && cleanTitle ? cleanTitle : prev.alt,
        }));
      } else if (kind === 'front-card') {
        setFrontCardForm((prev) => ({
          ...prev,
          image: uploadedUrl,
          alt: !prev.alt.trim() && cleanTitle ? cleanTitle : prev.alt,
        }));
      } else if (kind === 'head') {
        setConfigForm((prev) => ({ ...prev, headImage: uploadedUrl }));
      } else {
        setEventForm((prev) => ({ ...prev, image: uploadedUrl }));
      }
      showSuccess(
        `Photo "${file.name}" attached and ready for cloud sync. Click ${
          kind === 'hero'
            ? 'Update Hero Slide / Add Hero Slide'
            : kind === 'front-card'
            ? 'Save Front Card / Add Front Card'
            : kind === 'head'
            ? 'Save Page Changes'
            : 'Publish / Save Event'
        } (or Update Changes on Website) to make it live.`
      );
    } catch (err) {
      showError(err, 'Failed to process photo.');
    } finally {
      setBusyAction(null);
    }
  };

  const resetFrontCardForm = () => {
    setEditingFrontCardId(null);
    setFrontCardForm({
      title: '',
      description: '',
      image: '',
      alt: '',
      ctaLabel: 'Know More',
      actionType: 'tab',
      targetTab: 'about',
      isPhone: false,
      sortOrder: frontCards.length + 1,
    });
  };

  const startEditFrontCard = (card: FrontCardItem) => {
    setEditingFrontCardId(card.id);
    setFrontCardForm({
      title: card.title,
      description: card.description,
      image: card.image,
      alt: card.alt,
      ctaLabel: card.ctaLabel,
      actionType: card.actionType,
      targetTab: card.targetTab,
      isPhone: card.isPhone,
      sortOrder: card.sortOrder,
    });
  };

  const handleSaveFrontCard = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setBusyAction('save-front-card');
    try {
      await saveFrontCard({
        id: editingFrontCardId ?? undefined,
        ...frontCardForm,
      });
      showSuccess(editingFrontCardId ? 'Front page card updated live.' : 'Front page card added.');
      resetFrontCardForm();
    } catch (err) {
      showError(err, 'Failed to save front page card.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteFrontCard = async (id: string) => {
    setStatusMsg(null);
    setBusyAction(`del-${id}`);
    try {
      await deleteFrontCard(id);
      if (editingFrontCardId === id) resetFrontCardForm();
      setConfirmDeleteId(null);
      showSuccess('Front page card removed.');
    } catch (err) {
      showError(err, 'Failed to delete front page card.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    setStatusMsg(null);
    setBusyAction(`del-${id}`);
    try {
      await deleteMajorEvent(id);
      if (editingEventId === id) resetEventForm();
      setConfirmDeleteId(null);
      showSuccess('Event removed from portal.');
    } catch (err) {
      showError(err, 'Failed to delete event.');
    } finally {
      setBusyAction(null);
    }
  };

  const resetSlideForm = () => {
    setEditingSlideId(null);
    setSlideForm({
      kicker: '',
      titleLine1: '',
      titleLine2: '',
      description: '',
      image: '',
      alt: '',
      imageFit: 'auto',
      sortOrder: heroSlides.length + 1,
    });
  };

  const startEditSlide = (slide: HeroSlideItem) => {
    setEditingSlideId(slide.id);
    setSlideForm({
      kicker: slide.kicker || '',
      titleLine1: slide.titleLine1 || '',
      titleLine2: slide.titleLine2 || '',
      description: slide.description || '',
      image: slide.image,
      alt: slide.alt || '',
      imageFit: slide.imageFit ?? 'auto',
      sortOrder: slide.sortOrder,
    });
  };

  const handleSaveSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setBusyAction('save-slide');
    try {
      await saveHeroSlide({
        id: editingSlideId ?? undefined,
        ...slideForm,
      });
      showSuccess(editingSlideId ? 'Hero slide updated.' : 'New hero slide added to homepage carousel.');
      resetSlideForm();
    } catch (err) {
      showError(err, 'Failed to save hero slide.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteSlide = async (id: string) => {
    setStatusMsg(null);
    setBusyAction(`del-${id}`);
    try {
      await deleteHeroSlide(id);
      if (editingSlideId === id) resetSlideForm();
      setConfirmDeleteId(null);
      showSuccess('Hero slide deleted.');
    } catch (err) {
      showError(err, 'Failed to delete slide.');
    } finally {
      setBusyAction(null);
    }
  };

  const resetNoticeForm = () => {
    setEditingNoticeId(null);
    setNoticeForm({
      title: '',
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }),
      category: 'Circular',
    });
  };

  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setBusyAction('save-notice');
    try {
      await saveNotice({
        id: editingNoticeId ?? undefined,
        title: noticeForm.title,
        date: noticeForm.date,
        category: noticeForm.category,
      });
      showSuccess(editingNoticeId ? 'Notice updated.' : 'Notice published to homepage ticker.');
      resetNoticeForm();
    } catch (err) {
      showError(err, 'Failed to save notice.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteNotice = async (id: string) => {
    setStatusMsg(null);
    setBusyAction(`del-${id}`);
    try {
      await deleteNotice(id);
      if (editingNoticeId === id) resetNoticeForm();
      setConfirmDeleteId(null);
      showSuccess('Notice removed.');
    } catch (err) {
      showError(err, 'Failed to delete notice.');
    } finally {
      setBusyAction(null);
    }
  };

  const resetSeedForm = () => {
    setEditingSeedId(null);
    setSeedForm({
      crop: '',
      variety: '',
      category: 'Certified Seed',
      availableQty: '',
      unitPrice: '',
      unit: 'Kg',
      season: 'Kharif 2026',
      status: 'Available',
    });
  };

  const startEditSeed = (seed: SeedStockItem) => {
    setEditingSeedId(seed.id);
    setSeedForm({
      crop: seed.crop,
      variety: seed.variety,
      category: seed.category,
      availableQty: seed.availableQty,
      unitPrice: seed.unitPrice,
      unit: seed.unit,
      season: seed.season,
      status: seed.status,
    });
  };

  const handleSaveSeed = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setBusyAction('save-seed');
    try {
      await saveSeedStockItem({
        id: editingSeedId ?? undefined,
        ...seedForm,
      });
      showSuccess(editingSeedId ? 'Seed inventory item updated.' : 'New seed stock item added.');
      resetSeedForm();
    } catch (err) {
      showError(err, 'Failed to save seed inventory.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteSeed = async (id: string) => {
    setStatusMsg(null);
    setBusyAction(`del-${id}`);
    try {
      await deleteSeedStockItem(id);
      if (editingSeedId === id) resetSeedForm();
      setConfirmDeleteId(null);
      showSuccess('Seed inventory item removed.');
    } catch (err) {
      showError(err, 'Failed to delete seed item.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setBusyAction('add-admin');
    try {
      await addAdminUser(newAdminUid, newAdminEmail, newAdminName);
      setNewAdminUid('');
      setNewAdminEmail('');
      setNewAdminName('');
      showSuccess('Administrator added successfully.');
    } catch (err) {
      showError(err, 'Failed to add administrator. Check UID format.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleRemoveAdmin = async (uid: string) => {
    setStatusMsg(null);
    setBusyAction(`del-admin-${uid}`);
    try {
      await removeAdminUser(uid);
      setConfirmDeleteId(null);
      showSuccess('Administrator removed.');
    } catch (err) {
      showError(err, 'Failed to remove administrator.');
    } finally {
      setBusyAction(null);
    }
  };

  if (!authReady) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4 text-center">
        <div className="bg-white rounded-xl border border-stone-200 p-8 shadow-xs">
          <p className="text-sm font-medium text-stone-600">Checking KVK Pulwama administrator session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4">
        <div className="bg-white rounded-xl border border-[#e5decb] shadow-sm overflow-hidden">
          <div className="bg-[#255234] text-white px-6 py-5 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#e6b355] shrink-0" />
            <div>
              <h2 className="font-display text-lg font-bold">KVK Pulwama Admin Console</h2>
              <p className="text-xs text-emerald-100">
                Manage pages, Major Events, Hero banners, Notices, and Farm Seed Stock
              </p>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {statusMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{statusMsg.text}</span>
              </div>
            )}

            <p className="text-sm text-stone-700 leading-relaxed">
              Sign in with the authorized KVK Pulwama Google account (<strong className="text-stone-900">pcpulwama@gmail.com</strong> or an authorized staff account) to publish events and edit portal pages.
            </p>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={busyAction === 'signin'}
              className="w-full py-3 px-4 rounded-lg bg-[#255234] hover:bg-[#1b3c25] disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <LogIn className="w-4 h-4 text-[#e6b355]" />
              <span>{busyAction === 'signin' ? 'Signing in...' : 'Sign in with Google'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4">
        <div className="bg-white rounded-xl border border-amber-200 shadow-sm overflow-hidden">
          <div className="bg-[#255234] text-white px-6 py-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-[#e6b355] shrink-0" />
              <div>
                <h2 className="font-display text-lg font-bold">Administrator Authorization Required</h2>
                <p className="text-xs text-emerald-100">Signed in as {user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>

          <div className="p-6 space-y-4 text-sm text-stone-700">
            <p>
              This account is not currently listed as a verified KVK Pulwama portal administrator.
            </p>
            <div className="bg-stone-50 border border-stone-200 rounded-lg p-3.5 text-xs space-y-1.5">
              <div>
                <strong>Account Email:</strong> {user.email || 'Unknown'}
              </div>
              <div>
                <strong>Email Verified:</strong> {user.emailVerified ? 'Yes' : 'No'}
              </div>
              <div className="break-all">
                <strong>User UID (share with primary admin to grant access):</strong> {user.uid}
              </div>
            </div>
            <p className="text-xs text-stone-500">
              To administer the portal directly, sign in with <strong>pcpulwama@gmail.com</strong> or ask the Programme Coordinator to add your UID under Admin Access.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const subTabs: { id: AdminPageTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home Page', icon: <Home className="w-3.5 h-3.5" /> },
    { id: 'about', label: 'About Page', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'leadership', label: 'Leadership', icon: <Award className="w-3.5 h-3.5" /> },
    { id: 'activities', label: 'Activities', icon: <Activity className="w-3.5 h-3.5" /> },
    { id: 'oft', label: 'OFT', icon: <FlaskConical className="w-3.5 h-3.5" /> },
    { id: 'fld', label: 'FLD', icon: <Table2 className="w-3.5 h-3.5" /> },
    { id: 'events', label: `Events (${majorEvents.length})`, icon: <Calendar className="w-3.5 h-3.5" /> },
    { id: 'custom-hiring', label: 'Custom Hiring', icon: <Tractor className="w-3.5 h-3.5" /> },
    { id: 'team', label: `Team (${staffMembers.length})`, icon: <Users className="w-3.5 h-3.5" /> },
    { id: 'publications', label: 'Publications', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'gallery', label: `Gallery (${galleryItems.length})`, icon: <ImageIcon className="w-3.5 h-3.5" /> },
    { id: 'weather', label: 'Weather', icon: <CloudSun className="w-3.5 h-3.5" /> },
    { id: 'contact', label: 'Contact', icon: <MapPin className="w-3.5 h-3.5" /> },
    { id: 'inquiries', label: 'Inquiries', icon: <Inbox className="w-3.5 h-3.5" /> },
    { id: 'admins', label: 'Admin Access', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Admin Header */}
      <div className="bg-[#255234] text-white rounded-xl p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#e6b355] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>KVK Pulwama Content Management Console</span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold normal-case tracking-normal ${
                quotaExceeded
                  ? 'bg-amber-900/80 text-amber-200'
                  : 'bg-emerald-900/70 text-emerald-200'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  quotaExceeded ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'
                }`}
              />
              {quotaExceeded ? 'Cloud Read Quota Paused' : 'Cloud Sync Active'}
            </span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold">
            Portal Editor &amp; Event Publisher
          </h2>
          <p className="text-xs text-emerald-100">
            Signed in as <strong>{user.email}</strong> · Changes automatically sync live to the main website for all visitors.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void handlePublishAllToWebsite()}
            disabled={busyAction === 'publish-website'}
            className={`px-4 py-2.5 rounded-lg text-xs font-extrabold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 shadow-sm ${
              hasPendingChanges
                ? 'bg-[#e6b355] hover:bg-[#d8a03f] text-stone-950 ring-2 ring-white/80'
                : 'bg-[#e6b355] hover:bg-[#d8a03f] text-stone-950'
            }`}
          >
            <Globe className={`w-4 h-4 ${busyAction === 'publish-website' ? 'animate-spin' : ''}`} />
            <span>
              {busyAction === 'publish-website'
                ? 'Updating Website...'
                : hasPendingChanges
                ? 'Update Changes on Website •'
                : 'Update Changes on Website'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => void handleSeedContent()}
            disabled={busyAction === 'seed'}
            className="px-3.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Database className="w-3.5 h-3.5 text-[#e6b355]" />
            <span>
              {busyAction === 'seed'
                ? 'Syncing...'
                : hasCustomFirestoreData
                ? 'Reset / Sync Starter Content'
                : 'Initialize Cloud Content'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => void refreshCmsData()}
            disabled={loadingCms}
            className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingCms ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="px-3.5 py-2 rounded-lg bg-black/25 hover:bg-black/40 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Cloud Read Quota Exhausted Banner */}
      {quotaExceeded && (
        <div className="bg-red-50 border border-red-300 rounded-xl p-4 space-y-2 text-xs text-red-950">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-bold text-sm text-red-900">
                <AlertTriangle className="w-4 h-4 text-red-700 shrink-0" />
                <span>Firebase Free-Tier Daily Read Quota Reached</span>
              </div>
              <p className="leading-relaxed">
                {cmsSyncError ||
                  'Firebase temporarily paused reading your cloud database because the free daily read limit was exceeded.'}{' '}
                <strong>Your saved edits were NOT deleted</strong> — they remain safely stored in Firebase and will automatically appear once daily quota resets (<strong>12:00 AM Pacific Time / ~1:30 PM IST</strong>) or when you upgrade this Free Tier database via the button on the right.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={FIRESTORE_QUOTA_UPGRADE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <span>Open Firebase Quota / Upgrade</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => void refreshCmsData()}
                disabled={loadingCms}
                className="px-3.5 py-2 rounded-lg bg-white border border-red-300 hover:bg-red-100 text-red-900 font-bold whitespace-nowrap transition-colors"
              >
                {loadingCms ? 'Checking...' : 'Retry Load'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* First-time sync reminder */}
      {!hasCustomFirestoreData && !quotaExceeded && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950">
          <div>
            <strong>Cloud database not initialized yet:</strong> Currently displaying built-in starter content. Click <strong>Initialize Cloud Content</strong> to save pages, events, notices, and seed stock into Firestore so you can edit or delete any item individually.
          </div>
          <button
            type="button"
            onClick={() => void handleSeedContent()}
            disabled={busyAction === 'seed'}
            className="px-4 py-2 rounded-lg bg-[#255234] text-white font-bold whitespace-nowrap shrink-0 hover:bg-[#1b3c25]"
          >
            Initialize Now
          </button>
        </div>
      )}

      {/* Status Toast / Alert */}
      {statusMsg && (
        <div
          className={`rounded-xl p-3.5 border flex items-center justify-between gap-3 text-xs font-medium ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-red-50 border-red-300 text-red-900'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMsg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-red-700 shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMsg(null)}
            className="p-1 hover:opacity-75"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Page-by-Page Navigation */}
      <div className="bg-white border border-stone-200 rounded-xl p-1.5 flex flex-wrap gap-1 shadow-xs">
        {subTabs.map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveSubTab(tab.id);
                setConfirmDeleteId(null);
              }}
              className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#255234] text-[#e6b355]'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Inner Home Page Sub-Tabs */}
      {activeSubTab === 'home' && (
        <div className="bg-white border border-stone-200 rounded-xl p-1.5 flex flex-wrap gap-1.5 shadow-xs">
          {[
            { id: 'overview' as const, label: 'Overview, HoD Video & KPIs', icon: <FileText className="w-3.5 h-3.5" /> },
            { id: 'slides' as const, label: `Hero Slides (${heroSlides.length})`, icon: <ImageIcon className="w-3.5 h-3.5" /> },
            { id: 'front-cards' as const, label: `Front Page Cards (${frontCards.length})`, icon: <LayoutGrid className="w-3.5 h-3.5" /> },
            { id: 'notices' as const, label: `Ticker Notices (${notices.length})`, icon: <Megaphone className="w-3.5 h-3.5" /> },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setHomeSubTab(item.id);
                setConfirmDeleteId(null);
              }}
              className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                homeSubTab === item.id
                  ? 'bg-[#255234] text-[#e6b355]'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Inner Custom Hiring Page Sub-Tabs */}
      {activeSubTab === 'custom-hiring' && (
        <div className="bg-white border border-stone-200 rounded-xl p-1.5 flex flex-wrap gap-1.5 shadow-xs">
          {[
            { id: 'machinery' as const, label: 'CHC Machinery & Implements', icon: <Tractor className="w-3.5 h-3.5" /> },
            { id: 'seeds' as const, label: `Seed & Planting Stock (${seedStock.length})`, icon: <Sprout className="w-3.5 h-3.5" /> },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setHiringSubTab(item.id);
                setConfirmDeleteId(null);
              }}
              className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                hiringSubTab === item.id
                  ? 'bg-[#255234] text-[#e6b355]'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* TAB 1: HOME OVERVIEW, HOD VIDEO & KPIS */}
      {activeSubTab === 'home' && homeSubTab === 'overview' && (
        <form
          ref={pagesFormRef}
          onSubmit={handleSaveSiteConfig}
          className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 space-y-6 shadow-xs"
        >
          <div className="border-b border-stone-200 pb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-stone-900">
                Homepage, Head Message, About &amp; Contact Settings
              </h3>
              <p className="text-xs text-stone-500">
                Updates reflect across the Front Page, Welcome Section, About KVK Pulwama, Header, Contact page, and Footer.
              </p>
            </div>
            <button
              type="submit"
              disabled={busyAction === 'save-config'}
              className="px-5 py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] disabled:opacity-60 text-white text-xs font-bold flex items-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4 text-[#e6b355]" />
              <span>{busyAction === 'save-config' ? 'Saving...' : 'Save Page Changes'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Campus Short Heading</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={configForm.shortName}
                onChange={(e) => setConfigForm({ ...configForm, shortName: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Official Email</label>
              <input
                type="email"
                required
                minLength={5}
                maxLength={120}
                value={configForm.email}
                onChange={(e) => setConfigForm({ ...configForm, email: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-bold text-stone-700 mb-1">
                NARS Institutional Overview Statement (Front Page &amp; Footer)
              </label>
              <textarea
                rows={3}
                required
                minLength={10}
                maxLength={800}
                value={configForm.narsStatement}
                onChange={(e) => setConfigForm({ ...configForm, narsStatement: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Head / Programme Coordinator Name</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={configForm.headName}
                onChange={(e) => setConfigForm({ ...configForm, headName: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Head Designation / Title</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={150}
                value={configForm.headRole}
                onChange={(e) => setConfigForm({ ...configForm, headRole: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-bold text-stone-700 mb-1">
                Message From Head KVK Pulwama (Displayed in Video Caption &amp; Transcript Modal)
              </label>
              <textarea
                rows={3}
                required
                minLength={10}
                maxLength={2000}
                value={configForm.headMessage}
                onChange={(e) => setConfigForm({ ...configForm, headMessage: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div className="md:col-span-2 bg-[#f8f4eb] border border-[#e5decb] rounded-xl p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-[#255234]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#255234]">
                    Front Page HoD Video &amp; Thumbnail Photo
                  </h4>
                </div>
                <span className="text-[11px] text-stone-600">
                  Plays inside the &ldquo;Message From Head KVK Pulwama&rdquo; section
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                <div className="space-y-2.5">
                  <label className="block font-bold text-stone-700">
                    HoD Thumbnail / Poster Photo (Optional)
                  </label>
                  <label className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded-lg border border-dashed border-[#255234]/50 bg-white hover:bg-emerald-50 text-[#255234] font-bold cursor-pointer transition-colors">
                    <Upload className="w-4 h-4 shrink-0" />
                    <span>
                      {busyAction === 'upload-head'
                        ? 'Processing HoD photo...'
                        : 'Upload HoD Photo from Device (JPG, PNG, WebP)'}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      disabled={busyAction === 'upload-head'}
                      onChange={(e) => void handlePhotoFileChange(e, 'head')}
                      className="sr-only"
                    />
                  </label>

                  {configForm.headImage?.startsWith('data:image/') ? (
                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
                      <span className="font-semibold">Custom HoD photo attached</span>
                      <button
                        type="button"
                        onClick={() => setConfigForm({ ...configForm, headImage: '' })}
                        className="text-[11px] font-bold text-red-700 hover:underline"
                      >
                        Clear Photo
                      </button>
                    </div>
                  ) : (
                    <input
                      type="text"
                      maxLength={500}
                      placeholder="Or paste HoD photo URL (leave blank for default)"
                      value={configForm.headImage || ''}
                      onChange={(e) => setConfigForm({ ...configForm, headImage: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                    />
                  )}

                  {configForm.headImage && (
                    <div className="aspect-video rounded-lg overflow-hidden border border-stone-200 bg-stone-900">
                      <img
                        src={configForm.headImage}
                        alt="HoD thumbnail preview"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-2.5">
                  <label className="block font-bold text-stone-700">
                    HoD Video Link — YouTube, Google Drive, or Direct MP4 (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={500}
                    placeholder="e.g. https://www.youtube.com/watch?v=... or https://drive.google.com/file/d/.../view"
                    value={configForm.headVideoUrl || ''}
                    onChange={(e) => setConfigForm({ ...configForm, headVideoUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                  />
                  <p className="text-[11px] text-stone-600 leading-relaxed">
                    Paste a YouTube video URL, a public Google Drive video share link (&ldquo;Anyone with the link&rdquo;), or a direct <code>.mp4</code> URL. Leave blank to display the HoD photo with interactive speech caption and transcript modal.
                  </p>
                  {configForm.headVideoUrl?.trim() && (
                    <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
                      <span className="font-semibold">
                        Real HoD Video configured — visitors can play it directly on the front page
                      </span>
                      <button
                        type="button"
                        onClick={() => setConfigForm({ ...configForm, headVideoUrl: '' })}
                        className="text-[11px] font-bold text-red-700 hover:underline shrink-0 ml-2"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block font-bold text-stone-700 mb-1">
                About Page — Genesis &amp; Historical Background
              </label>
              <textarea
                rows={3}
                required
                minLength={10}
                maxLength={2000}
                value={configForm.aboutGenesis}
                onChange={(e) => setConfigForm({ ...configForm, aboutGenesis: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Office Landline</label>
              <input
                type="text"
                required
                minLength={5}
                maxLength={40}
                value={configForm.phone}
                onChange={(e) => setConfigForm({ ...configForm, phone: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Mobile / Helpline</label>
              <input
                type="text"
                required
                minLength={5}
                maxLength={40}
                value={configForm.mobile}
                onChange={(e) => setConfigForm({ ...configForm, mobile: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Campus Address</label>
              <input
                type="text"
                required
                minLength={5}
                maxLength={300}
                value={configForm.address}
                onChange={(e) => setConfigForm({ ...configForm, address: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Office Working Hours</label>
              <input
                type="text"
                required
                minLength={5}
                maxLength={160}
                value={configForm.hours}
                onChange={(e) => setConfigForm({ ...configForm, hours: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>
          </div>

          <div className="border-t border-stone-200 pt-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600">
              Front Page Impact Metrics
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-stone-600 mb-1">Farmers Trained</label>
                <input
                  type="text"
                  required
                  maxLength={30}
                  value={configForm.farmersTrained}
                  onChange={(e) => setConfigForm({ ...configForm, farmersTrained: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-stone-300 rounded-lg tabular-nums font-bold"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-600 mb-1">FLDs Conducted</label>
                <input
                  type="text"
                  required
                  maxLength={30}
                  value={configForm.fldConducted}
                  onChange={(e) => setConfigForm({ ...configForm, fldConducted: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-stone-300 rounded-lg tabular-nums font-bold"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-600 mb-1">Soil Health Cards</label>
                <input
                  type="text"
                  required
                  maxLength={30}
                  value={configForm.soilSamplesTested}
                  onChange={(e) => setConfigForm({ ...configForm, soilSamplesTested: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-stone-300 rounded-lg tabular-nums font-bold"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-600 mb-1">Seed Produced</label>
                <input
                  type="text"
                  required
                  maxLength={30}
                  value={configForm.seedSuppliedQuintals}
                  onChange={(e) => setConfigForm({ ...configForm, seedSuppliedQuintals: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-stone-300 rounded-lg tabular-nums font-bold"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-600 mb-1">Villages Covered</label>
                <input
                  type="text"
                  required
                  maxLength={30}
                  value={configForm.villagesAdopted}
                  onChange={(e) => setConfigForm({ ...configForm, villagesAdopted: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-stone-300 rounded-lg tabular-nums font-bold"
                />
              </div>
              <div>
                <label className="block font-semibold text-stone-600 mb-1">Extension Events</label>
                <input
                  type="text"
                  required
                  maxLength={30}
                  value={configForm.extensionActivities}
                  onChange={(e) => setConfigForm({ ...configForm, extensionActivities: e.target.value })}
                  className="w-full px-2.5 py-1.5 border border-stone-300 rounded-lg tabular-nums font-bold"
                />
              </div>
            </div>
          </div>
        </form>
      )}

      {/* TAB 2: MAJOR EVENTS MANAGER */}
      {activeSubTab === 'events' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Upload / Edit Form */}
          <form
            ref={eventsFormRef}
            onSubmit={handleSaveEvent}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs text-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingEventId ? 'Edit Major Event' : 'Upload New Major Event'}
              </h3>
              {editingEventId && (
                <button
                  type="button"
                  onClick={resetEventForm}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Event Title *</label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={180}
                placeholder="e.g. Kisan Mela & Apple Pruning Workshop 2026"
                value={eventForm.title}
                onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Event Date *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="e.g. 24 August 2026"
                  value={eventForm.date}
                  onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Venue *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={200}
                  value={eventForm.venue}
                  onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Organised / Collaborating Agencies *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={250}
                value={eventForm.collaborators}
                onChange={(e) => setEventForm({ ...eventForm, collaborators: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-bold text-stone-700 mb-1">Card Visual Style</label>
                <select
                  value={eventForm.customGraphic}
                  onChange={(e) =>
                    setEventForm({
                      ...eventForm,
                      customGraphic: e.target.value === 'viksit-krishi' ? 'viksit-krishi' : 'none',
                    })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="none">Event Photograph</option>
                  <option value="viksit-krishi">Viksit Krishi Sankalp Abhiyan Official Banner</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Order No. *</label>
                <input
                  type="number"
                  min={1}
                  max={1000}
                  required
                  value={eventForm.sortOrder}
                  onChange={(e) =>
                    setEventForm({ ...eventForm, sortOrder: Math.max(1, Number(e.target.value) || 1) })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234] tabular-nums"
                />
                <span className="block text-[10px] text-stone-500 mt-0.5">
                  1 = First, 2 = After #1
                </span>
              </div>
            </div>

            {eventForm.customGraphic === 'none' && (
              <div className="space-y-2.5">
                <label className="block font-bold text-stone-700">
                  Upload Event Photo, Choose Preset, or Paste URL
                </label>

                <label className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-lg border border-dashed border-[#255234]/50 bg-[#f8f4eb] hover:bg-emerald-50 text-[#255234] font-bold cursor-pointer transition-colors">
                  <Upload className="w-4 h-4 shrink-0" />
                  <span>
                    {busyAction === 'upload-event'
                      ? 'Uploading photo...'
                      : 'Upload Event Photo from Device (JPG, PNG, WebP)'}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={busyAction === 'upload-event'}
                    onChange={(e) => void handlePhotoFileChange(e, 'event')}
                    className="sr-only"
                  />
                </label>

                <select
                  value={dynamicPhotoPresets.some((p) => p.url === eventForm.image) ? eventForm.image : ''}
                  onChange={(e) => {
                    if (e.target.value) setEventForm({ ...eventForm, image: e.target.value });
                  }}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="">
                    {dynamicPhotoPresets.length > 0
                      ? '-- Or Reuse Uploaded Photo --'
                      : '-- No Uploaded Photos Yet (Upload Above) --'}
                  </option>
                  {dynamicPhotoPresets.map((p) => (
                    <option key={p.url} value={p.url}>
                      {p.label}
                    </option>
                  ))}
                </select>
                {eventForm.image.startsWith('data:image/') ? (
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
                    <span className="font-semibold">Uploaded photo attached (cloud-synced)</span>
                    <button
                      type="button"
                      onClick={() => setEventForm({ ...eventForm, image: '' })}
                      className="text-[11px] font-bold text-red-700 hover:underline"
                    >
                      Clear Photo
                    </button>
                  </div>
                ) : (
                  <input
                    type="text"
                    maxLength={500}
                    placeholder="Or paste public photo URL (https://...)"
                    value={eventForm.image}
                    onChange={(e) => setEventForm({ ...eventForm, image: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
                  />
                )}
                {eventForm.image && (
                  <div className="aspect-16/9 rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
                    <img
                      src={eventForm.image}
                      alt="Event preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            )}

            <div>
              <label className="block font-bold text-stone-700 mb-1">Short Summary (10–800 chars) *</label>
              <textarea
                rows={3}
                required
                minLength={10}
                maxLength={800}
                placeholder="Brief summary displayed on the event card..."
                value={eventForm.summary}
                onChange={(e) => setEventForm({ ...eventForm, summary: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Full Event Report (10–2500 chars) *</label>
              <textarea
                rows={4}
                required
                minLength={10}
                maxLength={2500}
                placeholder="Complete report shown when visitors click an event card..."
                value={eventForm.fullReport}
                onChange={(e) => setEventForm({ ...eventForm, fullReport: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
              />
            </div>

            <button
              type="submit"
              disabled={busyAction === 'save-event'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] disabled:opacity-60 text-white font-bold flex items-center justify-center gap-2 transition-colors"
            >
              {editingEventId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>
                {busyAction === 'save-event'
                  ? 'Publishing...'
                  : editingEventId
                  ? 'Save Event Changes'
                  : 'Publish Major Event'}
              </span>
            </button>
          </form>

          {/* Existing Events List */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Published Major Events ({majorEvents.length})
            </h3>
            <div className="space-y-3">
              {majorEvents.map((evt, idx) => (
                <div
                  key={evt.id}
                  className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-[#8c5d22] uppercase tabular-nums">
                        Order #{evt.sortOrder ?? idx + 1}
                      </span>
                      <span className="text-stone-300" aria-hidden="true">·</span>
                      <span className="font-bold text-[#255234]">
                        {evt.date} · {evt.venue}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-stone-900 truncate">{evt.title}</h4>
                    <p className="text-xs text-stone-600 line-clamp-2">{evt.summary}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0 || busyAction === `reorder-evt-${evt.id}`}
                      onClick={() => void handleMoveEventOrder(idx, 'up')}
                      title="Move earlier (show before previous event)"
                      aria-label="Move event up"
                      className="p-1.5 rounded border border-stone-300 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed text-stone-700"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === majorEvents.length - 1 || busyAction === `reorder-evt-${evt.id}`}
                      onClick={() => void handleMoveEventOrder(idx, 'down')}
                      title="Move later (show after next event)"
                      aria-label="Move event down"
                      className="p-1.5 rounded border border-stone-300 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed text-stone-700"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => startEditEvent(evt, evt.sortOrder ?? idx + 1)}
                      className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 text-xs font-semibold text-stone-700 flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {confirmDeleteId === evt.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void handleDeleteEvent(evt.id)}
                          disabled={busyAction === `del-${evt.id}`}
                          className="px-2.5 py-1.5 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 rounded text-xs text-stone-600 hover:bg-stone-200"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(evt.id)}
                        className="px-2.5 py-1.5 rounded border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-700 flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: HERO SLIDER MANAGER */}
      {activeSubTab === 'home' && homeSubTab === 'slides' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            ref={slidesFormRef}
            onSubmit={handleSaveSlide}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs text-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingSlideId ? 'Edit Hero Slide' : 'Add Homepage Hero Slide'}
              </h3>
              {editingSlideId && (
                <button
                  type="button"
                  onClick={resetSlideForm}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">
                Kicker Line <span className="font-normal text-stone-500">(Optional)</span>
              </label>
              <input
                type="text"
                maxLength={140}
                placeholder="Leave blank if your banner image already has text"
                value={slideForm.kicker}
                onChange={(e) => setSlideForm({ ...slideForm, kicker: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  Title Line 1 (White) <span className="font-normal text-stone-500">(Optional)</span>
                </label>
                <input
                  type="text"
                  maxLength={100}
                  placeholder="Optional headline"
                  value={slideForm.titleLine1}
                  onChange={(e) => setSlideForm({ ...slideForm, titleLine1: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  Title Line 2 (Gold) <span className="font-normal text-stone-500">(Optional)</span>
                </label>
                <input
                  type="text"
                  maxLength={100}
                  placeholder="Optional sub-headline"
                  value={slideForm.titleLine2}
                  onChange={(e) => setSlideForm({ ...slideForm, titleLine2: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">
                Description <span className="font-normal text-stone-500">(Optional)</span>
              </label>
              <textarea
                rows={2}
                maxLength={400}
                placeholder="Optional short caption (leave blank for clean image-only banner)"
                value={slideForm.description}
                onChange={(e) => setSlideForm({ ...slideForm, description: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="space-y-2.5">
              <label className="block font-bold text-stone-700">
                Upload Banner Photo, Choose Preset, or Paste URL *
              </label>

              <label className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-lg border border-dashed border-[#255234]/50 bg-[#f8f4eb] hover:bg-emerald-50 text-[#255234] font-bold cursor-pointer transition-colors">
                <Upload className="w-4 h-4 shrink-0" />
                <span>
                  {busyAction === 'upload-hero'
                    ? 'Processing photo...'
                    : 'Upload Hero Photo from Device (JPG, PNG, WebP)'}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  disabled={busyAction === 'upload-hero'}
                  onChange={(e) => void handlePhotoFileChange(e, 'hero')}
                  className="sr-only"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-stone-600 mb-1">Or Photo Preset</label>
                  <select
                    value={dynamicPhotoPresets.some((p) => p.url === slideForm.image) ? slideForm.image : ''}
                    onChange={(e) => {
                      if (e.target.value) setSlideForm({ ...slideForm, image: e.target.value });
                    }}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                  >
                    <option value="">
                      {dynamicPhotoPresets.length > 0
                        ? '-- Reuse Uploaded Photo --'
                        : '-- No Uploaded Photos Yet (Upload Above) --'}
                    </option>
                    {dynamicPhotoPresets.map((p) => (
                      <option key={p.url} value={p.url}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-stone-600 mb-1">Order *</label>
                  <input
                    type="number"
                    min={0}
                    max={1000}
                    required
                    value={slideForm.sortOrder}
                    onChange={(e) => setSlideForm({ ...slideForm, sortOrder: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-600 mb-1">Banner Display Mode</label>
                <select
                  value={slideForm.imageFit ?? 'auto'}
                  onChange={(e) =>
                    setSlideForm({
                      ...slideForm,
                      imageFit: e.target.value as 'auto' | 'cover' | 'contain',
                    })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="auto">Auto (Full-Screen Width with text, Uncropped Poster if no text)</option>
                  <option value="cover">Full-Screen Width (Fill Edge-to-Edge)</option>
                  <option value="contain">Show Full Poster (No Cropping)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-stone-600 mb-1">
                  Banner Image Path / URL *
                </label>
                {slideForm.image.startsWith('data:image/') ? (
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
                    <span className="font-semibold">
                      Uploaded photo attached (syncs across live site)
                    </span>
                    <button
                      type="button"
                      onClick={() => setSlideForm({ ...slideForm, image: '' })}
                      className="text-[11px] font-bold text-red-700 hover:underline shrink-0"
                    >
                      Clear Photo
                    </button>
                  </div>
                ) : (
                  <input
                    type="text"
                    required
                    minLength={5}
                    maxLength={800000}
                    placeholder="Upload a photo above, choose preset, or paste image URL"
                    value={slideForm.image}
                    onChange={(e) => setSlideForm({ ...slideForm, image: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                )}
                {slideForm.image.startsWith('/uploads/') && (
                  <p className="mt-1 text-[11px] text-amber-700 font-medium">
                    This uses an older local path. Please click &ldquo;Upload Hero Photo from Device&rdquo; above and save so it syncs permanently to the live site.
                  </p>
                )}
              </div>

              {slideForm.image && (
                <div className="aspect-16/9 rounded-lg overflow-hidden border border-stone-200 bg-[#142e1d]">
                  <img
                    src={slideForm.image}
                    alt={slideForm.alt || 'Hero slide preview'}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${
                      slideForm.imageFit === 'contain' ||
                      ((!slideForm.imageFit || slideForm.imageFit === 'auto') &&
                        !slideForm.kicker.trim() &&
                        !slideForm.titleLine1.trim() &&
                        !slideForm.titleLine2.trim() &&
                        !slideForm.description.trim())
                        ? 'object-contain'
                        : 'object-cover object-[center_22%]'
                    }`}
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">
                Image Alt Description <span className="font-normal text-stone-500">(Optional)</span>
              </label>
              <input
                type="text"
                maxLength={200}
                placeholder="Optional accessibility description"
                value={slideForm.alt}
                onChange={(e) => setSlideForm({ ...slideForm, alt: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <button
              type="submit"
              disabled={busyAction === 'save-slide' || busyAction === 'upload-hero'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] disabled:opacity-60 text-white font-bold flex items-center justify-center gap-2"
            >
              {editingSlideId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>{editingSlideId ? 'Update Hero Slide' : 'Add Hero Slide'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Active Homepage Slides ({heroSlides.length})
            </h3>
            <div className="space-y-3">
              {heroSlides.length === 0 ? (
                <div className="border border-dashed border-stone-300 rounded-lg p-6 text-center text-xs text-stone-600 bg-stone-50">
                  No homepage hero slides published yet. Upload a banner photo on the left and click{' '}
                  <strong>Add Hero Slide</strong> to display it on the website.
                </div>
              ) : (
                heroSlides.map((slide) => (
                <div
                  key={slide.id}
                  className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={slide.image}
                      alt={slide.alt || 'Hero slide'}
                      referrerPolicy="no-referrer"
                      className="w-20 h-14 object-cover rounded border border-stone-200 shrink-0 bg-stone-100"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                        Order #{slide.sortOrder}
                        {slide.kicker ? ` · ${slide.kicker}` : ' · Image Banner'}
                      </div>
                      <h4 className="text-sm font-bold text-stone-900 truncate">
                        {slide.titleLine1 || slide.titleLine2
                          ? `${slide.titleLine1} ${slide.titleLine2}`.trim()
                          : slide.alt || 'Full Banner Slide (No Text Overlay)'}
                      </h4>
                      <p className="text-xs text-stone-600 line-clamp-1">
                        {slide.description || 'Clean image banner without text overlay'}
                      </p>
                      {slide.image.startsWith('/uploads/') && (
                        <p className="text-[11px] text-amber-700 font-semibold mt-0.5">
                          Edit &amp; re-upload photo so it displays on the live site
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditSlide(slide)}
                      className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 text-xs font-semibold"
                    >
                      Edit
                    </button>
                    {confirmDeleteId === slide.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void handleDeleteSlide(slide.id)}
                          className="px-2.5 py-1.5 rounded bg-red-600 text-white text-xs font-bold"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 rounded text-xs text-stone-600"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(slide.id)}
                        className="px-2.5 py-1.5 rounded border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-700"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB: FRONT PAGE MANDATE CARDS */}
      {activeSubTab === 'home' && homeSubTab === 'front-cards' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            ref={frontCardsFormRef}
            onSubmit={handleSaveFrontCard}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs text-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingFrontCardId ? 'Edit Front Page Card' : 'Add Front Page Card'}
              </h3>
              {editingFrontCardId && (
                <button
                  type="button"
                  onClick={resetFrontCardForm}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Card Heading *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                placeholder="e.g. Field Days"
                value={frontCardForm.title}
                onChange={(e) => setFrontCardForm({ ...frontCardForm, title: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Card Description *</label>
              <textarea
                rows={3}
                required
                minLength={5}
                maxLength={400}
                placeholder="Short summary displayed under the card photo..."
                value={frontCardForm.description}
                onChange={(e) =>
                  setFrontCardForm({ ...frontCardForm, description: e.target.value })
                }
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="space-y-2.5">
              <label className="block font-bold text-stone-700">
                Upload Card Photo, Choose Preset, or Paste URL
              </label>

              <label className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-lg border border-dashed border-[#255234]/50 bg-[#f8f4eb] hover:bg-emerald-50 text-[#255234] font-bold cursor-pointer transition-colors">
                <Upload className="w-4 h-4 shrink-0" />
                <span>
                  {busyAction === 'upload-front-card'
                    ? 'Processing photo...'
                    : 'Upload Card Photo from Device (JPG, PNG, WebP)'}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  disabled={busyAction === 'upload-front-card'}
                  onChange={(e) => void handlePhotoFileChange(e, 'front-card')}
                  className="sr-only"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-stone-600 mb-1">Or Uploaded Photo</label>
                  <select
                    value={
                      dynamicPhotoPresets.some((p) => p.url === frontCardForm.image)
                        ? frontCardForm.image
                        : ''
                    }
                    onChange={(e) => {
                      if (e.target.value) setFrontCardForm({ ...frontCardForm, image: e.target.value });
                    }}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                  >
                    <option value="">
                      {dynamicPhotoPresets.length > 0
                        ? '-- Reuse Uploaded Photo --'
                        : '-- No Uploaded Photos Yet --'}
                    </option>
                    {dynamicPhotoPresets.map((p) => (
                      <option key={p.url} value={p.url}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-stone-600 mb-1">Order *</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={frontCardForm.sortOrder}
                    onChange={(e) =>
                      setFrontCardForm({ ...frontCardForm, sortOrder: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              {frontCardForm.image.startsWith('data:image/') ? (
                <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <span className="font-semibold">Uploaded card photo attached (cloud-synced)</span>
                  <button
                    type="button"
                    onClick={() => setFrontCardForm({ ...frontCardForm, image: '' })}
                    className="text-[11px] font-bold text-red-700 hover:underline shrink-0"
                  >
                    Clear Photo
                  </button>
                </div>
              ) : (
                <input
                  type="text"
                  maxLength={800000}
                  placeholder="Or paste photo URL (https://...)"
                  value={frontCardForm.image}
                  onChange={(e) => setFrontCardForm({ ...frontCardForm, image: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              )}

              {frontCardForm.image && (
                <div className="aspect-4/3 rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
                  <img
                    src={frontCardForm.image}
                    alt={frontCardForm.alt || frontCardForm.title || 'Card preview'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Button Text *</label>
                <input
                  type="text"
                  required
                  minLength={1}
                  maxLength={50}
                  placeholder="Know More"
                  value={frontCardForm.ctaLabel}
                  onChange={(e) =>
                    setFrontCardForm({ ...frontCardForm, ctaLabel: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Button Action</label>
                <select
                  value={frontCardForm.actionType}
                  onChange={(e) =>
                    setFrontCardForm({
                      ...frontCardForm,
                      actionType: e.target.value === 'ask-expert' ? 'ask-expert' : 'tab',
                    })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="tab">Open Portal Section</option>
                  <option value="ask-expert">Open Ask Expert Consultation Popup</option>
                </select>
              </div>
            </div>

            {frontCardForm.actionType === 'tab' && (
              <div>
                <label className="block font-bold text-stone-700 mb-1">Target Page Section</label>
                <select
                  value={frontCardForm.targetTab}
                  onChange={(e) =>
                    setFrontCardForm({ ...frontCardForm, targetTab: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="about">About KVK Pulwama</option>
                  <option value="leadership">Leadership &amp; Head Message</option>
                  <option value="activities">Activities &amp; Trainings</option>
                  <option value="oft">On-Farm Testing (OFT)</option>
                  <option value="fld">Frontline Demonstrations (FLD)</option>
                  <option value="events">Major Events</option>
                  <option value="custom-hiring">Custom Hiring &amp; Seed Stock</option>
                  <option value="soil-lab">Soil Lab &amp; NPK Calculator</option>
                  <option value="weather">Weather &amp; Agromet Advisory</option>
                  <option value="team">Scientific Team</option>
                  <option value="publications">Publications</option>
                  <option value="gallery">Photo Gallery</option>
                  <option value="contact">Contact Us</option>
                </select>
              </div>
            )}

            <label className="flex items-center gap-2 font-semibold text-stone-700 cursor-pointer">
              <input
                type="checkbox"
                checked={frontCardForm.isPhone}
                onChange={(e) =>
                  setFrontCardForm({ ...frontCardForm, isPhone: e.target.checked })
                }
                className="rounded border-stone-300 text-[#255234]"
              />
              <span>Show phone icon inside button (for helpline numbers)</span>
            </label>

            <button
              type="submit"
              disabled={busyAction === 'save-front-card' || busyAction === 'upload-front-card'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] disabled:opacity-60 text-white font-bold flex items-center justify-center gap-2"
            >
              {editingFrontCardId ? (
                <Save className="w-4 h-4 text-[#e6b355]" />
              ) : (
                <Plus className="w-4 h-4 text-[#e6b355]" />
              )}
              <span>{editingFrontCardId ? 'Save Front Card' : 'Add Front Card'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Active Front Page Cards ({frontCards.length})
            </h3>
            <div className="space-y-3">
              {frontCards.map((card) => (
                <div
                  key={card.id}
                  className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {card.image ? (
                      <img
                        src={card.image}
                        alt={card.alt || card.title}
                        referrerPolicy="no-referrer"
                        className="w-20 h-14 object-cover rounded border border-stone-200 shrink-0 bg-stone-100"
                      />
                    ) : (
                      <div className="w-20 h-14 rounded bg-[#1b3c25] text-[#e6b355] flex items-center justify-center shrink-0">
                        <Sprout className="w-5 h-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                        Order #{card.sortOrder} · Button: {card.ctaLabel}
                      </div>
                      <h4 className="text-sm font-bold text-stone-900 truncate">{card.title}</h4>
                      <p className="text-xs text-stone-600 line-clamp-1">{card.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditFrontCard(card)}
                      className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 text-xs font-semibold"
                    >
                      Edit
                    </button>
                    {confirmDeleteId === card.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void handleDeleteFrontCard(card.id)}
                          className="px-2.5 py-1.5 rounded bg-red-600 text-white text-xs font-bold"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 rounded text-xs text-stone-600"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(card.id)}
                        className="px-2.5 py-1.5 rounded border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-700"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: NOTICES & CIRCULARS */}
      {activeSubTab === 'home' && homeSubTab === 'notices' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            ref={noticesFormRef}
            onSubmit={handleSaveNotice}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs text-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingNoticeId ? 'Edit Notice' : 'Publish Ticker Notice / Circular'}
              </h3>
              {editingNoticeId && (
                <button
                  type="button"
                  onClick={resetNoticeForm}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel
                </button>
              )}
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Notice Headline (5–260 chars) *</label>
              <textarea
                rows={3}
                required
                minLength={5}
                maxLength={260}
                placeholder="e.g. Applications invited for Mushroom Cultivation Training at KVK Malangpora..."
                value={noticeForm.title}
                onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Date *</label>
                <input
                  type="text"
                  required
                  minLength={3}
                  maxLength={60}
                  value={noticeForm.date}
                  onChange={(e) => setNoticeForm({ ...noticeForm, date: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Category *</label>
                <select
                  value={noticeForm.category}
                  onChange={(e) =>
                    setNoticeForm({
                      ...noticeForm,
                      category: e.target.value as NoticeItem['category'],
                    })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="Circular">Circular</option>
                  <option value="Advisory">Advisory</option>
                  <option value="Event">Event</option>
                  <option value="Tender">Tender</option>
                  <option value="Recruitment">Recruitment</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={busyAction === 'save-notice'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
            >
              {editingNoticeId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>{editingNoticeId ? 'Update Notice' : 'Publish Notice'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Live Ticker Announcements ({notices.length})
            </h3>
            <div className="space-y-2.5">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                      {n.category} · {n.date}
                    </div>
                    <p className="text-xs font-semibold text-stone-900">{n.title}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNoticeId(n.id);
                        setNoticeForm({ title: n.title, date: n.date, category: n.category });
                      }}
                      className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 text-xs font-semibold"
                    >
                      Edit
                    </button>
                    {confirmDeleteId === n.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void handleDeleteNotice(n.id)}
                          className="px-2.5 py-1.5 rounded bg-red-600 text-white text-xs font-bold"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 rounded text-xs text-stone-600"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(n.id)}
                        className="px-2.5 py-1.5 rounded border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-700"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CUSTOM HIRING: CHC MACHINERY */}
      {activeSubTab === 'custom-hiring' && hiringSubTab === 'machinery' && (
        <AdminCustomHiringPageEditor
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {/* CUSTOM HIRING: SEED STOCK MANAGER */}
      {activeSubTab === 'custom-hiring' && hiringSubTab === 'seeds' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            ref={seedsFormRef}
            onSubmit={handleSaveSeed}
            className="lg:col-span-4 bg-white border border-stone-200 rounded-xl p-5 space-y-3.5 shadow-xs text-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingSeedId ? 'Update Seed Item' : 'Add Seed / Planting Stock'}
              </h3>
              {editingSeedId && (
                <button
                  type="button"
                  onClick={resetSeedForm}
                  className="text-xs font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel
                </button>
              )}
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Crop / Input *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                placeholder="e.g. Paddy / Rice"
                value={seedForm.crop}
                onChange={(e) => setSeedForm({ ...seedForm, crop: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Variety / Specification *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={180}
                placeholder="e.g. Shalimar Rice-4 (SR-4)"
                value={seedForm.variety}
                onChange={(e) => setSeedForm({ ...seedForm, variety: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Seed Class *</label>
                <select
                  value={seedForm.category}
                  onChange={(e) =>
                    setSeedForm({
                      ...seedForm,
                      category: e.target.value as SeedStockItem['category'],
                    })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="Breeder Seed">Breeder Seed</option>
                  <option value="Foundation Seed">Foundation Seed</option>
                  <option value="Certified Seed">Certified Seed</option>
                  <option value="Planting Material">Planting Material</option>
                  <option value="Bio-Control / Compost">Bio-Control / Compost</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Status *</label>
                <select
                  value={seedForm.status}
                  onChange={(e) =>
                    setSeedForm({
                      ...seedForm,
                      status: e.target.value as SeedStockItem['status'],
                    })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="Available">Available</option>
                  <option value="Limited Stock">Limited Stock</option>
                  <option value="Booking Open">Booking Open</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Available Qty *</label>
                <input
                  type="text"
                  required
                  maxLength={60}
                  placeholder="e.g. 65 Quintals"
                  value={seedForm.availableQty}
                  onChange={(e) => setSeedForm({ ...seedForm, availableQty: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Rate *</label>
                <input
                  type="text"
                  required
                  maxLength={40}
                  placeholder="e.g. ₹ 42 / kg"
                  value={seedForm.unitPrice}
                  onChange={(e) => setSeedForm({ ...seedForm, unitPrice: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Unit *</label>
                <input
                  type="text"
                  required
                  maxLength={30}
                  placeholder="Kg / Plant / Bag"
                  value={seedForm.unit}
                  onChange={(e) => setSeedForm({ ...seedForm, unit: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Season *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="Kharif 2026"
                  value={seedForm.season}
                  onChange={(e) => setSeedForm({ ...seedForm, season: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={busyAction === 'save-seed'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
            >
              {editingSeedId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>{editingSeedId ? 'Save Stock Item' : 'Add Seed Stock'}</span>
            </button>
          </form>

          <div className="lg:col-span-8 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Instructional Farm Seed &amp; Planting Material ({seedStock.length})
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-100 text-stone-700 font-bold uppercase text-[11px]">
                  <tr>
                    <th className="py-2.5 px-3">Crop &amp; Variety</th>
                    <th className="py-2.5 px-3">Stock</th>
                    <th className="py-2.5 px-3">Rate</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {seedStock.map((s) => (
                    <tr key={s.id} className="hover:bg-stone-50">
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-stone-900">{s.crop}</div>
                        <div className="text-[11px] text-stone-600">{s.variety}</div>
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-emerald-800">{s.availableQty}</td>
                      <td className="py-2.5 px-3 font-bold tabular-nums">{s.unitPrice}</td>
                      <td className="py-2.5 px-3">{s.status}</td>
                      <td className="py-2.5 px-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEditSeed(s)}
                            className="px-2 py-1 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
                          >
                            Edit
                          </button>
                          {confirmDeleteId === s.id ? (
                            <button
                              type="button"
                              onClick={() => void handleDeleteSeed(s.id)}
                              className="px-2 py-1 rounded bg-red-600 text-white font-bold"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(s.id)}
                              className="px-2 py-1 rounded border border-red-200 text-red-700 hover:bg-red-50 font-semibold"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* DEDICATED WEBSITE PAGE EDITORS */}
      {activeSubTab === 'about' && (
        <AdminAboutPageEditor
          configForm={configForm}
          onChangeConfig={setConfigForm}
          onSaveConfig={handleSaveSiteConfig}
          savingConfig={busyAction === 'save-config'}
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {activeSubTab === 'leadership' && (
        <AdminLeadershipPageEditor
          configForm={configForm}
          onChangeConfig={setConfigForm}
          onSaveConfig={handleSaveSiteConfig}
          savingConfig={busyAction === 'save-config'}
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {activeSubTab === 'activities' && (
        <AdminActivitiesPageEditor
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {activeSubTab === 'oft' && (
        <AdminOftPageEditor
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {activeSubTab === 'fld' && (
        <AdminFldPageEditor
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {activeSubTab === 'team' && (
        <AdminTeamPageEditor
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {activeSubTab === 'publications' && (
        <AdminPublicationsPageEditor
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {activeSubTab === 'gallery' && (
        <AdminGalleryPageEditor
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {activeSubTab === 'weather' && (
        <AdminWeatherPageEditor
          onSuccess={showSuccess}
          onError={showError}
          photoPresets={dynamicPhotoPresets}
        />
      )}

      {activeSubTab === 'contact' && (
        <AdminContactPageEditor
          configForm={configForm}
          onChangeConfig={setConfigForm}
          onSaveConfig={handleSaveSiteConfig}
          savingConfig={busyAction === 'save-config'}
        />
      )}

      {activeSubTab === 'inquiries' && (
        <AdminInquiriesManager onSuccess={showSuccess} onError={showError} />
      )}

      {/* ADMIN ACCESS MANAGEMENT */}
      {activeSubTab === 'admins' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddAdmin}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs text-xs"
          >
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Grant Portal Admin Access
            </h3>
            <p className="text-stone-600 leading-relaxed">
              Primary office email <strong>pcpulwama@gmail.com</strong> always has administrator rights. Add additional KVK Pulwama scientists or staff using their Firebase User UID.
            </p>
            <div>
              <label className="block font-bold text-stone-700 mb-1">Firebase User UID *</label>
              <input
                type="text"
                required
                minLength={6}
                maxLength={128}
                placeholder="Paste user UID shown on their Admin Login screen"
                value={newAdminUid}
                onChange={(e) => setNewAdminUid(e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-bold text-stone-700 mb-1">Staff Email *</label>
              <input
                type="email"
                required
                maxLength={120}
                placeholder="scientist@skuastkashmir.ac.in"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-bold text-stone-700 mb-1">Display Name *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                placeholder="Dr. Shahida Altaf"
                value={newAdminName}
                onChange={(e) => setNewAdminName(e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
            <button
              type="submit"
              disabled={busyAction === 'add-admin'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4 text-[#e6b355]" />
              <span>Authorize Administrator</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Authorized Staff Accounts
            </h3>
            <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
              <strong>Primary Bootstrapped Office Account:</strong> pcpulwama@gmail.com (Always active)
            </div>
            {admins.length === 0 ? (
              <p className="text-xs text-stone-500 py-4">No additional staff UIDs registered yet.</p>
            ) : (
              <div className="space-y-2.5">
                {admins.map((a) => (
                  <div
                    key={a.uid}
                    className="border border-stone-200 rounded-lg p-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-stone-900">{a.displayName}</div>
                      <div className="text-stone-600">{a.email}</div>
                      <div className="text-[11px] text-stone-400">UID: {a.uid}</div>
                    </div>
                    {confirmDeleteId === a.uid ? (
                      <button
                        type="button"
                        onClick={() => void handleRemoveAdmin(a.uid)}
                        className="px-2.5 py-1.5 rounded bg-red-600 text-white font-bold"
                      >
                        Confirm Remove
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(a.uid)}
                        className="px-2.5 py-1.5 rounded border border-red-200 text-red-700 hover:bg-red-50 font-semibold"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
