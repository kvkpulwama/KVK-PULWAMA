import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { NavTabId } from './Navbar';
import { useKvkCms } from '../context/KvkCmsContext';

interface FooterProps {
  onNavigateTab?: (tab: NavTabId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateTab }) => {
  const { siteConfig } = useKvkCms();
  return (
    <footer className="w-full bg-slate-100 text-slate-600 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Col 1: KVK Identity & NARS Blurb */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigateTab && onNavigateTab('home')}
              className="flex items-center gap-3 text-left focus:outline-hidden"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 p-1.5 shrink-0 flex items-center justify-center shadow-2xs">
                <img
                  src="/assets/aistudio/icar_logo_c9bdb7b9.png"
                  alt="ICAR Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-sm sm:text-base text-slate-900 tracking-tight">
                  KRISHI VIGYAN KENDRA{' '}
                  <span className="section-title">PULWAMA</span>
                </div>
                <div className="text-xs text-slate-500">
                  Malangpora, Pulwama, Jammu &amp; Kashmir
                </div>
              </div>
            </button>

            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              {siteConfig.narsStatement}
            </p>
          </div>

          {/* Col 2: Useful Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Useful Links</h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] font-medium text-slate-600">
              <li>
                <a
                  href="https://skuastkashmir.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-600 transition-colors"
                >
                  SKUAST-Kashmir Portal
                </a>
              </li>
              <li>
                <a
                  href="https://kvk.icar.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-600 transition-colors"
                >
                  ICAR KVK Portal
                </a>
              </li>
              <li>
                <a
                  href="https://icar.org.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-600 transition-colors"
                >
                  Indian Council of Agricultural Research
                </a>
              </li>
              <li>
                <a
                  href="https://atarizone1.icar.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-600 transition-colors"
                >
                  KVKs of Zone-I (ATARI Ludhiana)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Us */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Contact Us</h4>
            <div className="text-xs sm:text-[13px] text-slate-600 space-y-1.5 leading-relaxed">
              <p className="font-bold text-slate-900">
                {siteConfig.shortName} / ETC
              </p>
              <p>{siteConfig.address}</p>
              <p className="tabular-nums">
                Contact:{' '}
                <a href={`tel:${siteConfig.phone}`} className="hover:text-emerald-600 font-medium">
                  {siteConfig.phone}
                </a>
                {' / '}
                <a href={`tel:${siteConfig.mobile}`} className="hover:text-emerald-600 font-medium">
                  {siteConfig.mobile}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${siteConfig.email}`} className="hover:text-emerald-600 font-medium">
                  {siteConfig.email}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-emerald-500 text-slate-600 hover:text-emerald-600 flex items-center justify-center transition-colors shadow-2xs"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-sky-500 text-slate-600 hover:text-sky-600 flex items-center justify-center transition-colors shadow-2xs"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-emerald-500 text-slate-600 hover:text-emerald-600 flex items-center justify-center transition-colors shadow-2xs"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 py-4 px-4 sm:px-6 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>
            © 2026 Krishi Vigyan Kendra Malangpora, Pulwama (SKUAST-Kashmir &amp; ICAR). All Rights Reserved.
          </span>
          <span>
            National Agricultural Research System (NARS) · ATARI Zone-I, Ludhiana
          </span>
        </div>
      </div>
    </footer>
  );
};
