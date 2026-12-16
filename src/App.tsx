import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Navbar, NavTabId } from './components/Navbar';
import { BreakingTicker } from './components/BreakingTicker';
import { HeroSlider } from './components/HeroSlider';
import { WelcomeVideoSection } from './components/WelcomeVideoSection';
import { MandateCardsSection } from './components/MandateCardsSection';
import { MajorEventsSection } from './components/MajorEventsSection';
import { LeadershipSection } from './components/LeadershipSection';
import { CustomHiringSection } from './components/CustomHiringSection';
import { AgroWeatherCard } from './components/AgroWeatherCard';
import { SeedStockTable } from './components/SeedStockTable';
import { AskExpertDesk } from './components/AskExpertDesk';
import { SoilTestingPortal } from './components/SoilTestingPortal';
import { TrainingsSection } from './components/TrainingsSection';
import { ThrustAreasSection } from './components/ThrustAreasSection';
import { StaffDirectory } from './components/StaffDirectory';
import { ActivitiesSection } from './components/ActivitiesSection';
import { ReportsSection } from './components/ReportsSection';
import { SuccessStories } from './components/SuccessStories';
import { GallerySection } from './components/GallerySection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { useKvkCms } from './context/KvkCmsContext';
import { HelpCircle, X, ExternalLink, ShieldCheck } from 'lucide-react';

const VALID_TABS: NavTabId[] = [
  'home',
  'about',
  'leadership',
  'activities',
  'oft',
  'fld',
  'events',
  'custom-hiring',
  'team',
  'publications',
  'gallery',
  'weather',
  'contact',
  'soil-lab',
];

function checkIsAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/admin' || window.location.hash === '#admin';
}

function getInitialTabFromHash(): NavTabId {
  if (typeof window === 'undefined') return 'home';
  const rawHash = window.location.hash.replace('#', '') as NavTabId;
  if (VALID_TABS.includes(rawHash)) return rawHash;
  return 'home';
}

export default function App() {
  const { siteConfig } = useKvkCms();
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(checkIsAdminRoute);
  const [activeTab, setActiveTab] = useState<NavTabId>(getInitialTabFromHash);
  const [isAskExpertModalOpen, setIsAskExpertModalOpen] = useState(false);

  useEffect(() => {
    if (!checkIsAdminRoute() && !window.location.hash) {
      window.history.replaceState(null, '', '#home');
    }
    const syncRoute = () => {
      const adminActive = checkIsAdminRoute();
      setIsAdminRoute(adminActive);
      if (!adminActive) {
        const next = window.location.hash.replace('#', '') as NavTabId;
        if (VALID_TABS.includes(next)) {
          setActiveTab(next);
        }
      }
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleNavigateTab = (tab: NavTabId) => {
    setActiveTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.history.pushState(null, '', `#${tab}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-[#f8f4eb] text-stone-900 flex flex-col font-sans selection:bg-[#255234] selection:text-white">
        <header className="w-full bg-[#1b3c25] text-white border-b-2 border-[#e6b355]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center">
                <img
                  src="/assets/aistudio/SKUASTK_LOGO_48850306.png"
                  alt="SKUAST-Kashmir Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#e6b355]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>KVK Pulwama · Dedicated Admin Console</span>
                </div>
                <h1 className="font-display text-sm sm:text-base font-bold text-white leading-tight">
                  Krishi Vigyan Kendra Malangpora — Portal Management
                </h1>
              </div>
            </div>

            <a
              href="/#home"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#e6b355] hover:bg-[#d9a443] text-stone-950 text-xs font-bold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Public Website (New Tab)</span>
            </a>
          </div>
        </header>

        <main className="flex-1 w-full">
          <AdminPanel />
        </main>

        <footer className="bg-[#132b1a] text-emerald-200/80 text-[11px] py-3 px-4 sm:px-6 text-center border-t border-white/10">
          © 2026 Krishi Vigyan Kendra Malangpora, Pulwama · Standalone Content Management Console
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f4eb] text-stone-900 flex flex-col font-sans selection:bg-[#255234] selection:text-white">
      {/* Top Utility Bar & Trilingual Forest-Green Banner with SKUAST-K + ICAR Logos */}
      <Header onNavigateTab={handleNavigateTab} />

      {/* Centered Single-Line Uppercase Navigation Bar (#home, #about, etc.) */}
      <Navbar activeTab={activeTab} onSelectTab={handleNavigateTab} />

      {/* Main Content */}
      <main className="flex-1 w-full">
        {/* #home FRONT PAGE */}
        {activeTab === 'home' && (
          <div>
            {/* Full-Bleed Scenic Hero Slider with Mountain Ridge Silhouette */}
            <HeroSlider onNavigateTab={handleNavigateTab} />

            {/* Warm Cream Notices Strip */}
            <BreakingTicker onNavigateTab={handleNavigateTab} />

            {/* Institutional Impact Strip */}
            <section className="w-full bg-[#f8f4eb] pt-8">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="bg-white border border-[#e5decb] rounded-lg px-4 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
                  <div>
                    <span className="text-xl font-extrabold text-[#255234] tabular-nums">
                      {siteConfig.farmersTrained}
                    </span>
                    <p className="text-xs font-semibold text-stone-600 mt-0.5">Farmers Trained</p>
                  </div>
                  <div>
                    <span className="text-xl font-extrabold text-[#255234] tabular-nums">
                      {siteConfig.fldConducted}
                    </span>
                    <p className="text-xs font-semibold text-stone-600 mt-0.5">FLDs Conducted</p>
                  </div>
                  <div>
                    <span className="text-xl font-extrabold text-[#255234] tabular-nums">
                      {siteConfig.soilSamplesTested}
                    </span>
                    <p className="text-xs font-semibold text-stone-600 mt-0.5">Soil Health Cards</p>
                  </div>
                  <div>
                    <span className="text-xl font-extrabold text-[#255234] tabular-nums">
                      {siteConfig.seedSuppliedQuintals}
                    </span>
                    <p className="text-xs font-semibold text-stone-600 mt-0.5">Seed Produced</p>
                  </div>
                  <div>
                    <span className="text-xl font-extrabold text-[#255234] tabular-nums">
                      {siteConfig.villagesAdopted}
                    </span>
                    <p className="text-xs font-semibold text-stone-600 mt-0.5">Villages Covered</p>
                  </div>
                  <div>
                    <span className="text-xl font-extrabold text-[#255234] tabular-nums">
                      {siteConfig.extensionActivities}
                    </span>
                    <p className="text-xs font-semibold text-stone-600 mt-0.5">Extension Events</p>
                  </div>
                </div>
              </div>
            </section>

            {/* KVK Malangpora Overview & Head KVK Pulwama Video Message */}
            <WelcomeVideoSection onNavigateTab={handleNavigateTab} />

            {/* 4-Column Mandate Cards (CFLD, Field Days, Diagnostic Visit, Agro Advisory) */}
            <MandateCardsSection
              onNavigateTab={handleNavigateTab}
              onOpenAskExpert={() => setIsAskExpertModalOpen(true)}
            />

            {/* Forest Green Major Events Section */}
            <MajorEventsSection />
          </div>
        )}

        {/* #about */}
        {activeTab === 'about' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <AboutSection />
            <ThrustAreasSection
              onNavigateTab={handleNavigateTab}
              onOpenAskExpert={() => setIsAskExpertModalOpen(true)}
            />
          </div>
        )}

        {/* #leadership */}
        {activeTab === 'leadership' && (
          <div className="space-y-8">
            <WelcomeVideoSection onNavigateTab={handleNavigateTab} />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
              <LeadershipSection />
            </div>
          </div>
        )}

        {/* #activities */}
        {activeTab === 'activities' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <ActivitiesSection initialMandate="training" />
            <TrainingsSection />
          </div>
        )}

        {/* #oft */}
        {activeTab === 'oft' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <ActivitiesSection initialMandate="oft" />
          </div>
        )}

        {/* #fld */}
        {activeTab === 'fld' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <ActivitiesSection initialMandate="fld" />
            <SuccessStories />
          </div>
        )}

        {/* #events */}
        {activeTab === 'events' && (
          <div>
            <MajorEventsSection />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
              <SuccessStories />
            </div>
          </div>
        )}

        {/* #custom-hiring (Farm Machinery CHC, Seed Stock, Soil Testing Lab) */}
        {activeTab === 'custom-hiring' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <CustomHiringSection />
            <SeedStockTable />
            <SoilTestingPortal />
          </div>
        )}

        {/* #team */}
        {activeTab === 'team' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <StaffDirectory />
          </div>
        )}

        {/* #publications */}
        {activeTab === 'publications' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <ReportsSection />
          </div>
        )}

        {/* #gallery */}
        {activeTab === 'gallery' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <GallerySection />
          </div>
        )}

        {/* #weather */}
        {activeTab === 'weather' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <AgroWeatherCard />
            <AskExpertDesk />
          </div>
        )}

        {/* #contact */}
        {activeTab === 'contact' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <ContactSection />
            <StaffDirectory />
          </div>
        )}

        {/* #soil-lab */}
        {activeTab === 'soil-lab' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 py-8">
            <SoilTestingPortal />
          </div>
        )}

      </main>

      {/* Diagnostic Visit / Ask Agro-Scientist Modal */}
      {isAskExpertModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75">
          <div className="relative max-w-4xl w-full bg-white rounded-lg shadow-2xl overflow-hidden border border-stone-200 max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 z-10 bg-[#255234] text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#e6b355]" />
                <h3 className="text-sm sm:text-base font-bold">
                  Diagnostic Visit &amp; Ask KVK Pulwama Scientist
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAskExpertModalOpen(false)}
                className="p-1 rounded text-white/90 hover:text-white"
                aria-label="Close consultation modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 sm:p-5">
              <AskExpertDesk />
            </div>
          </div>
        </div>
      )}

      {/* Official Forest-Green Footer */}
      <Footer onNavigateTab={handleNavigateTab} />
    </div>
  );
}
