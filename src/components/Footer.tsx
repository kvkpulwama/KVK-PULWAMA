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
    <footer className="w-full bg-[#1b3c25] text-emerald-100 border-t-4 border-[#e6b355]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Col 1: KVK Identity & NARS Blurb */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigateTab && onNavigateTab('home')}
              className="flex items-center gap-3 text-left focus:outline-hidden"
            >
              <div className="w-12 h-12 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center">
                <img
                  src="/assets/aistudio/icar_logo_c9bdb7b9.png"
                  alt="ICAR Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-sm sm:text-base text-white tracking-wide">
                  KRISHI VIGYAN KENDRA <span className="text-[#e6b355]">PULWAMA</span>
                </div>
                <div className="text-xs text-emerald-200">
                  Malangpora, Pulwama, Jammu &amp; Kashmir
                </div>
              </div>
            </button>

            <p className="text-xs sm:text-[13px] text-emerald-100/85 leading-relaxed">
              {siteConfig.narsStatement}
            </p>
          </div>

          {/* Col 2: Useful Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-base font-bold text-[#e6b355]">Useful Links</h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] font-medium text-emerald-100/90">
              <li>
                <a
                  href="https://skuastkashmir.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#e6b355] transition-colors"
                >
                  SKUAST KASHMIR
                </a>
              </li>
              <li>
                <a
                  href="https://kvk.icar.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#e6b355] transition-colors"
                >
                  KVK PORTAL
                </a>
              </li>
              <li>
                <a
                  href="https://icar.org.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#e6b355] transition-colors"
                >
                  ICAR
                </a>
              </li>
              <li>
                <a
                  href="https://atarizone1.icar.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#e6b355] transition-colors"
                >
                  KVK'S OF ZONE-I
                </a>
              </li>
              <li>
                <a
                  href="https://atarizone1.icar.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#e6b355] transition-colors"
                >
                  ATARI ZONE-I
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Us */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-base font-bold text-[#e6b355]">Contact Us</h4>
            <div className="text-xs sm:text-[13px] text-emerald-100/90 space-y-1.5 leading-relaxed">
              <p className="font-bold text-white">
                {siteConfig.shortName} / ETC
              </p>
              <p>{siteConfig.address}</p>
              <p className="tabular-nums">
                Contact:{' '}
                <a href={`tel:${siteConfig.phone}`} className="hover:text-[#e6b355]">
                  {siteConfig.phone}
                </a>
                {' / '}
                <a href={`tel:${siteConfig.mobile}`} className="hover:text-[#e6b355]">
                  {siteConfig.mobile}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${siteConfig.email}`} className="hover:text-[#e6b355]">
                  {siteConfig.email}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Institutional Bar */}
      <div className="bg-[#132b1a] border-t border-white/10 py-3 px-4 sm:px-6 text-[11px] text-emerald-200/80">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <span>
            © 2026 Krishi Vigyan Kendra Malangpora, Pulwama (SKUAST-Kashmir &amp; ICAR).
          </span>
          <span>
            National Agricultural Research System (NARS) · ATARI Zone-I, Ludhiana
            {onNavigateTab && (
              <>
                {' · '}
                <button
                  type="button"
                  onClick={() => onNavigateTab('admin')}
                  className="text-[#e6b355] hover:underline font-semibold"
                >
                  Admin Panel
                </button>
              </>
            )}
          </span>
        </div>
      </div>
    </footer>
  );
};
