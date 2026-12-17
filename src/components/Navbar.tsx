import React, { useState } from 'react';
import {
  Menu,
  X,
  Home,
  Landmark,
  Award,
  CalendarCheck,
  Compass,
  Sprout,
  CalendarDays,
  Tractor,
  Users,
  FileText,
  Images,
  CloudSun,
  Phone,
  type LucideIcon,
} from 'lucide-react';

export type NavTabId =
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
  | 'soil-lab';

interface NavbarProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavTabId; label: string; icon: LucideIcon }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: Landmark },
    { id: 'leadership', label: 'Leadership', icon: Award },
    { id: 'activities', label: 'Activities', icon: CalendarCheck },
    { id: 'oft', label: 'OFT', icon: Compass },
    { id: 'fld', label: 'FLD', icon: Sprout },
    { id: 'events', label: 'Events', icon: CalendarDays },
    { id: 'custom-hiring', label: 'Custom Hiring', icon: Tractor },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'publications', label: 'Publications', icon: FileText },
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'weather', label: 'Weather', icon: CloudSun },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  const handleNavigate = (id: NavTabId) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeItem = navItems.find((i) => i.id === activeTab) ?? navItems[0];
  const ActiveIcon = activeItem.icon;

  return (
    <nav className="sticky top-0 z-40 w-full bg-[#4e9525] text-white border-b border-[#3d781b] shadow-sm">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        {/* Desktop Stately Icon + Label Menu Strip */}
        <div className="hidden lg:flex items-stretch justify-center divide-x divide-white/20 border-x border-white/20 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                className={`group relative flex-1 min-w-0 px-2 xl:px-3 py-2.5 flex flex-col items-center justify-center gap-1.5 text-center transition-colors ${
                  isActive
                    ? 'bg-[#3d781b] text-white'
                    : 'text-white/95 hover:bg-[#43821f] hover:text-white'
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-white text-[#4e9525] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform shrink-0">
                  <Icon className="w-4 h-4 stroke-[2.2]" />
                </span>
                <span className="text-[10px] xl:text-[11px] font-bold uppercase tracking-wider leading-none whitespace-nowrap">
                  {item.label}
                </span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-white"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Tablet / Mobile Navigation Bar */}
        <div className="flex lg:hidden items-center justify-between h-12 px-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-white text-[#4e9525] flex items-center justify-center shadow-xs">
              <ActiveIcon className="w-3.5 h-3.5 stroke-[2.2]" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              {activeItem.label}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-white hover:bg-[#3d781b] focus:outline-hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#43821f] border-t border-[#3d781b] px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#336616] text-white'
                    : 'text-white/95 hover:bg-[#4e9525]'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-white text-[#4e9525] flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 stroke-[2.2]" />
                </span>
                <span className="uppercase tracking-wide text-[11px] font-bold">{item.label}</span>
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
};
