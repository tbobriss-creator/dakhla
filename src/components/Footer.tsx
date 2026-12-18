import React from 'react';
import { MapPin, Mail, Phone, ChevronUp } from 'lucide-react';
import { CONTACT_INFO, PageId, SiteContent } from '../data/siteData';
import { BrandLockup, SocialIconsRow } from './VisualScenes';

interface FooterProps {
  content: SiteContent;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ content, onNavigate }) => {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-blue-500/25 bg-[#020616]/95 shadow-[0_-16px_42px_rgba(0,0,0,0.85)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row items-center justify-between gap-4">
        <BrandLockup
          compact
          onClick={() => {
            onNavigate('accueil');
            scrollTop();
          }}
        />

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{content.footer.location}</span>
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
          >
            <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{CONTACT_INFO.email}</span>
          </a>
          <span className="hidden sm:inline text-slate-600">|</span>
          <a
            href={`tel:${CONTACT_INFO.phoneRaw}`}
            dir="ltr"
            className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <SocialIconsRow size="sm" />
          <p className="text-xs text-slate-400">{content.footer.rights}</p>
          <button
            type="button"
            onClick={scrollTop}
            aria-label={content.footer.backToTop}
            className="w-10 h-10 rounded-xl dd-btn-3d-glass flex items-center justify-center text-white cursor-pointer"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
