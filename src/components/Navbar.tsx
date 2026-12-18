import React, { useState, useRef, useEffect } from 'react';
import { Home, ChevronDown, Send, Menu, X, Globe } from 'lucide-react';
import { Lang, PageId, ServiceItem, SiteContent } from '../data/siteData';
import { BrandLockup } from './VisualScenes';
import { MagneticMagicButton } from './MagicEffects';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  content: SiteContent;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onSelectService: (service: ServiceItem) => void;
}

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
  { code: 'en', label: 'EN' },
];

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  content,
  activePage,
  onNavigate,
  onSelectService,
}) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navLinkCls = (isActive: boolean) =>
    `relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
    }`;

  const handleNav = (page: PageId) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#040920]/88 backdrop-blur-xl border-b border-blue-500/20 shadow-[0_14px_38px_rgba(0,0,0,0.78)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-3 lg:gap-6">
        {/* Left: Brand Logo */}
        <BrandLockup onClick={() => handleNav('accueil')} />

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          <button
            type="button"
            onClick={() => handleNav('accueil')}
            className={navLinkCls(activePage === 'accueil')}
          >
            <Home className="w-4 h-4 text-cyan-400" />
            <span>{content.nav.accueil}</span>
            {activePage === 'accueil' && (
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 shadow-[0_0_10px_rgba(45,212,255,0.8)]" />
            )}
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={navLinkCls(activePage === 'services')}
            >
              <span>{content.nav.services}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-cyan-400' : ''
                }`}
              />
              {activePage === 'services' && (
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 shadow-[0_0_10px_rgba(45,212,255,0.8)]" />
              )}
            </button>

            {servicesOpen && (
              <div className="absolute top-full start-0 mt-3 w-72 rounded-2xl dd-card p-2 shadow-2xl z-50">
                <button
                  type="button"
                  onClick={() => handleNav('services')}
                  className="w-full text-start px-3.5 py-2.5 rounded-xl text-sm font-semibold text-cyan-300 hover:bg-blue-500/15 transition-colors cursor-pointer"
                >
                  {content.nav.allServices}
                </button>
                <div className="my-1 border-t border-blue-400/15" />
                {content.services.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => {
                      setServicesOpen(false);
                      onSelectService(srv);
                    }}
                    className="w-full text-start px-3.5 py-2 rounded-xl text-sm text-slate-200 hover:text-white hover:bg-violet-500/15 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span>{srv.title}</span>
                    <span className="text-[11px] text-slate-400 shrink-0">{srv.delay}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('realisations')}
            className={navLinkCls(activePage === 'realisations')}
          >
            <span>{content.nav.realisations}</span>
            {activePage === 'realisations' && (
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 shadow-[0_0_10px_rgba(45,212,255,0.8)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('apropos')}
            className={navLinkCls(activePage === 'apropos')}
          >
            <span>{content.nav.apropos}</span>
            {activePage === 'apropos' && (
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 shadow-[0_0_10px_rgba(45,212,255,0.8)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('temoignages')}
            className={navLinkCls(activePage === 'temoignages')}
          >
            <span>{content.nav.temoignages}</span>
            {activePage === 'temoignages' && (
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 shadow-[0_0_10px_rgba(45,212,255,0.8)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={navLinkCls(activePage === 'contact')}
          >
            <span>{content.nav.contact}</span>
            {activePage === 'contact' && (
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 shadow-[0_0_10px_rgba(45,212,255,0.8)]" />
            )}
          </button>
        </nav>

        {/* Right: Language Switcher + CTA + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* 3-Language Switcher (FR / AR / EN) */}
          <div
            dir="ltr"
            aria-label="Language switcher"
            className="hidden sm:flex items-center gap-0.5 p-1 rounded-full bg-[#0a153d]/90 border border-blue-400/30"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-400 ms-1.5 me-1 shrink-0" />
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                  lang === opt.code
                    ? 'bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <MagneticMagicButton
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full bg-dd-btn text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            <span>{content.nav.cta}</span>
          </MagneticMagicButton>

          <button
            type="button"
            aria-label={mobileMenuOpen ? content.nav.closeMenu : content.nav.openMenu}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 rounded-xl border border-blue-400/30 bg-[#0a153d]/80 flex items-center justify-center text-white hover:border-cyan-400 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-blue-500/20 bg-[#040a22]/98 backdrop-blur-xl px-4 py-4 space-y-2">
          {/* Mobile Language Switcher */}
          <div dir="ltr" className="flex items-center justify-center gap-2 pb-2">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  lang === opt.code
                    ? 'bg-dd-btn text-white border-violet-400/60'
                    : 'bg-[#0a153d] text-slate-300 border-blue-400/25'
                }`}
              >
                {opt.code === 'ar'
                  ? 'العربية'
                  : opt.code === 'fr'
                  ? 'Français'
                  : 'English'}
              </button>
            ))}
          </div>

          {(
            [
              { id: 'accueil', label: content.nav.accueil },
              { id: 'services', label: content.nav.services },
              { id: 'realisations', label: content.nav.realisations },
              { id: 'apropos', label: content.nav.apropos },
              { id: 'temoignages', label: content.nav.temoignages },
              { id: 'contact', label: content.nav.contact },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`w-full text-start px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                activePage === item.id
                  ? 'bg-gradient-to-r from-violet-600/30 to-blue-600/20 text-white border border-violet-400/40'
                  : 'text-slate-300 hover:bg-blue-500/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}

          <MagneticMagicButton
            type="button"
            onClick={() => handleNav('contact')}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-dd-btn text-white text-base font-semibold cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{content.nav.cta}</span>
          </MagneticMagicButton>
        </div>
      )}
    </header>
  );
};
