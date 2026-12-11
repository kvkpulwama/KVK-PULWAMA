import React from 'react';
import { Mail, Phone, Facebook, Twitter, Instagram, MessageCircle, ShieldCheck } from 'lucide-react';
import { NavTabId } from './Navbar';
import { useKvkCms } from '../context/KvkCmsContext';

interface HeaderProps {
  onNavigateTab?: (tab: NavTabId) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateTab }) => {
  const { siteConfig, isAdmin } = useKvkCms();

  return (
    <header className="w-full text-white">
      {/* Top Utility Bar (Darkest Forest Green matching reference) */}
      <div className="bg-[#1b3c25] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4 sm:gap-6 truncate">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 text-emerald-100 hover:text-[#e6b355] transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={`tel:${siteConfig.mobile}`}
              className="inline-flex items-center gap-1.5 text-emerald-100 hover:text-[#e6b355] transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              <span>{siteConfig.mobile}</span>
            </a>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateTab && onNavigateTab('admin')}
              className="mr-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-[#e6b355] hover:text-stone-950 text-emerald-100 text-[11px] font-bold inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
              title="Open KVK Pulwama Admin Panel"
            >
              <ShieldCheck className="w-3 h-3 shrink-0" />
              <span>{isAdmin ? 'Admin Console' : 'Admin'}</span>
            </button>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <Facebook className="w-3 h-3" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <Twitter className="w-3 h-3" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <Instagram className="w-3 h-3" />
            </a>
            <a
              href="https://wa.me/919797771030"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Institutional Banner (Forest Green with Framed SKUAST-K & ICAR Logos + Trilingual Title) */}
      <div className="bg-[#255234]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4">
          {/* Left: SKUAST-Kashmir Official Logo in white rounded frame */}
          <a
            href="https://skuastkashmir.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-white p-1 shadow-xs flex items-center justify-center shrink-0 hover:opacity-95 transition-opacity"
            title="SKUAST-Kashmir"
          >
            <img
              src="/assets/aistudio/SKUASTK_LOGO_48850306.png"
              alt="SKUAST-Kashmir Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </a>

          {/* Center: Trilingual KVK Pulwama Title */}
          <button
            type="button"
            onClick={() => onNavigateTab && onNavigateTab('home')}
            className="text-center focus:outline-hidden group px-2"
          >
            <div className="text-sm sm:text-base font-medium text-white/95 leading-snug" dir="rtl">
              کرشی وگیان کیندر، پلوامہ
            </div>
            <div className="font-display font-bold text-base sm:text-2xl lg:text-[26px] tracking-wider leading-tight text-white">
              KRISHI VIGYAN KENDRA <span className="text-[#e6b355]">PULWAMA</span>
            </div>
            <div className="text-xs sm:text-sm font-medium text-white/90 mt-0.5">
              कृषि विज्ञान केंद्र पुलवामा
            </div>
          </button>

          {/* Right: ICAR Official Logo in white rounded frame */}
          <a
            href="https://icar.org.in"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-white p-1 shadow-xs flex items-center justify-center shrink-0 hover:opacity-95 transition-opacity"
            title="Indian Council of Agricultural Research (ICAR)"
          >
            <img
              src="/assets/aistudio/icar_logo_c9bdb7b9.png"
              alt="ICAR Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </a>
        </div>
      </div>
    </header>
  );
};
