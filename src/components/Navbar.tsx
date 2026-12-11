import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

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
  | 'soil-lab'
  | 'admin';

interface NavbarProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavTabId; label: string }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'leadership', label: 'LEADERSHIP' },
    { id: 'activities', label: 'ACTIVITIES' },
    { id: 'oft', label: 'OFT' },
    { id: 'fld', label: 'FLD' },
    { id: 'events', label: 'EVENTS' },
    { id: 'custom-hiring', label: 'CUSTOM HIRING' },
    { id: 'team', label: 'TEAM' },
    { id: 'publications', label: 'PUBLICATIONS' },
    { id: 'gallery', label: 'GALLERY' },
    { id: 'weather', label: 'WEATHER' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavigate = (id: NavTabId) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-[#1e432a] border-t border-b border-white/10 text-white shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Desktop Centered Uppercase Single-Line Nav matching kvkgurez.in/index.html#home */}
        <div className="hidden lg:flex items-center justify-center gap-3.5 xl:gap-5 h-10 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                className={`text-[11px] font-bold tracking-wider whitespace-nowrap shrink-0 py-2 transition-colors ${
                  isActive
                    ? 'text-[#e6b355]'
                    : 'text-white/90 hover:text-[#e6b355]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Tablet / Mobile Navigation Bar */}
        <div className="flex lg:hidden items-center justify-between h-11">
          <span className="text-xs font-bold tracking-wider text-[#e6b355]">
            {navItems.find((i) => i.id === activeTab)?.label || 'HOME'}
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded text-white hover:bg-white/10 focus:outline-hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#193823] border-t border-white/10 px-4 py-3 grid grid-cols-2 gap-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                className={`text-left px-3 py-2 rounded text-xs font-bold tracking-wider ${
                  isActive
                    ? 'bg-[#255234] text-[#e6b355]'
                    : 'text-white/90 hover:bg-[#255234]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
};
