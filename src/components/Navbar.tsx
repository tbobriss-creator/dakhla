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
    `relative px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
      isActive
        ? 'text-white dd-nav-tab-active-3d -translate-y-[1px]'
        : 'text-slate-300 hover:text-white hover:bg-white/[0.06] hover:-translate-y-[1px] hover:shadow-[0_6px_14px_-4px_rgba(0,0,0,0.75)]'
    }`;

  const handleNav = (page: PageId) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full px-2 sm:px-4 lg:px-6 pt-2.5 pb-1 pointer-events-none">
      <div className="pointer-events-auto relative max-w-7xl mx-auto rounded-2xl dd-navbar-3d backdrop-blur-2xl">
        {/* Top specular bevel light streak */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-8 right-8 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent rounded-full"
        />
        {/* Bottom ambient violet-cyan glow edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[1px] left-12 right-12 h-[2px] bg-gradient-to-r from-violet-500/0 via-violet-400/75 via-50% via-cyan-400/80 to-cyan-400/0 blur-[1px] rounded-full"
        />

        <div className="px-3.5 sm:px-5 lg:px-6 h-[68px] flex items-center justify-between gap-3 lg:gap-5">
          {/* Left: Brand Logo */}
          <BrandLockup onClick={() => handleNav('accueil')} />

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            <button
              type="button"
              onClick={() => handleNav('accueil')}
              className={navLinkCls(activePage === 'accueil')}
            >
              <Home className="w-4 h-4 text-cyan-300 drop-shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
              <span>{content.nav.accueil}</span>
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
                    servicesOpen ? 'rotate-180 text-cyan-300' : ''
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute top-full start-0 mt-4 w-72 rounded-2xl dd-card p-2 shadow-[0_26px_60px_-8px_rgba(0,0,0,0.96),0_0_28px_rgba(56,189,248,0.22)] border-cyan-300/35 z-50">
                  <button
                    type="button"
                    onClick={() => handleNav('services')}
                    className="w-full text-start px-3.5 py-2.5 rounded-xl text-sm font-semibold text-cyan-300 hover:bg-blue-500/15 transition-colors cursor-pointer"
                  >
                    {content.nav.allServices}
                  </button>
                  <div className="my-1 border-t border-blue-400/20" />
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
            </button>

            <button
              type="button"
              onClick={() => handleNav('apropos')}
              className={navLinkCls(activePage === 'apropos')}
            >
              <span>{content.nav.apropos}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('temoignages')}
              className={navLinkCls(activePage === 'temoignages')}
            >
              <span>{content.nav.temoignages}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={navLinkCls(activePage === 'contact')}
            >
              <span>{content.nav.contact}</span>
            </button>
          </nav>

          {/* Right: Language Switcher + CTA + Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* 3D Recessed Language Switcher (FR / AR / EN) */}
            <div
              dir="ltr"
              aria-label="Language switcher"
              className="hidden sm:flex items-center gap-0.5 p-1 rounded-full dd-lang-track-3d"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-300 ms-1.5 me-1 shrink-0 drop-shadow-[0_0_6px_rgba(56,189,248,0.65)]" />
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    lang === opt.code
                      ? 'bg-gradient-to-b from-violet-500 to-indigo-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_12px_rgba(99,102,241,0.6)]'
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
              className="lg:hidden w-11 h-11 rounded-xl dd-btn-3d-glass flex items-center justify-center text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Floating 3D Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2.5 rounded-2xl dd-navbar-3d backdrop-blur-2xl px-4 py-4 space-y-2">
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
                    : 'bg-[#0a153d] text-slate-300 border-blue-400/25 shadow-inner'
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
              className={`w-full text-start px-4 py-3 rounded-xl text-base font-medium transition-all cursor-pointer ${
                activePage === item.id
                  ? 'dd-nav-tab-active-3d text-white'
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
