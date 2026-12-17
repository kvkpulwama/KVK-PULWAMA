import React from 'react';
import { Mail, Phone, Facebook, Twitter, Instagram, MessageCircle } from 'lucide-react';
import { NavTabId } from './Navbar';
import { useKvkCms } from '../context/KvkCmsContext';

interface HeaderProps {
  onNavigateTab?: (tab: NavTabId) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateTab }) => {
  const { siteConfig } = useKvkCms();

  return (
    <header className="w-full">
      {/* Top Institutional Utility Bar */}
      <div className="bg-slate-900 text-slate-200 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-4 sm:gap-6 truncate">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors truncate"
            >
              <Mail className="w-3 h-3 text-emerald-400 shrink-0" />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={`tel:${siteConfig.mobile}`}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-3 h-3 text-sky-400 shrink-0" />
              <span>{siteConfig.mobile}</span>
            </a>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-5 h-5 rounded bg-white/10 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
            >
              <Facebook className="w-3 h-3" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="w-5 h-5 rounded bg-white/10 hover:bg-sky-600 text-white flex items-center justify-center transition-colors"
            >
              <Twitter className="w-3 h-3" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-5 h-5 rounded bg-white/10 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
            >
              <Instagram className="w-3 h-3" />
            </a>
            <a
              href="https://wa.me/919797771030"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-5 h-5 rounded bg-white/10 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Frosted Glass SKUAST-K / ICAR Institutional Header */}
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-4">
          <a
            href="https://skuastkashmir.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 sm:w-15 sm:h-15 rounded-xl bg-white border border-slate-200/90 p-1.5 shadow-xs flex items-center justify-center shrink-0 hover:shadow-md transition-shadow"
            title="SKUAST-Kashmir"
          >
            <img
              src="/assets/aistudio/SKUASTK_LOGO_48850306.png"
              alt="SKUAST-Kashmir Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </a>

          <button
            type="button"
            onClick={() => onNavigateTab && onNavigateTab('home')}
            className="text-center focus:outline-hidden group px-2"
          >
            <div className="text-xs sm:text-sm font-medium text-slate-500 leading-snug" dir="rtl">
              کرشی وگیان کیندر، پلوامہ
            </div>
            <div className="font-display font-extrabold text-base sm:text-2xl lg:text-[26px] tracking-tight leading-tight text-slate-900">
              KRISHI VIGYAN KENDRA{' '}
              <span className="section-title">PULWAMA</span>
            </div>
            <div className="text-[11px] sm:text-xs font-medium text-slate-500 mt-0.5">
              कृषि विज्ञान केंद्र पुलवामा · SKUAST-Kashmir &amp; ICAR-ATARI Zone-I
            </div>
          </button>

          <a
            href="https://icar.org.in"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 sm:w-15 sm:h-15 rounded-xl bg-white border border-slate-200/90 p-1.5 shadow-xs flex items-center justify-center shrink-0 hover:shadow-md transition-shadow"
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
