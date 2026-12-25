import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Lang,
  PageId,
  ServiceItem,
  ProjectItem,
  CONTENT_BY_LANG,
  SOCIAL_ICONS,
  SOCIAL_LINKS,
} from './data/siteData';
import { CosmicAmbientWaves } from './components/VisualScenes';
import {
  MagicCursorTrail,
  CinematicIntroSplash,
  FloatingWhatsAppButton,
  InteractiveCosmicStarfield,
  ScrollProgressBeam,
} from './components/MagicEffects';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import {
  HomeView,
  ServicesView,
  PortfolioView,
  AboutView,
  TestimonialsView,
  ContactView,
} from './components/Pages';
import {
  ServiceDetailModal,
  ProjectDetailModal,
  VideoPromoModal,
} from './components/Modals';
import { CosmicClickShockwaves } from './components/MagicShowcase3D';

export default function App() {
  const [lang, setLang] = useState<Lang>('fr');
  const [activePage, setActivePage] = useState<PageId>('accueil');
  const [portfolioFilter, setPortfolioFilter] = useState<string>('all');
  const [contactPrefill, setContactPrefill] = useState<string>('');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const handleIntroComplete = useCallback(() => setShowIntro(false), []);

  const content = CONTENT_BY_LANG[lang];
  const isRtl = lang === 'ar';

  const isFirstPageView = useRef(true);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  useEffect(() => {
    if (isFirstPageView.current) {
      isFirstPageView.current = false;
      return;
    }
    const fbq = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq;
    if (typeof fbq === 'function') {
      fbq('track', 'PageView');
    }
  }, [activePage]);

  useEffect(() => {
    const handleWhatsAppClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest?.(
        'a[href*="wa.me"], a[href*="whatsapp.com"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const fbq = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq;
      if (typeof fbq === 'function') {
        fbq('track', 'Contact');
      }
    };
    document.addEventListener('click', handleWhatsAppClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleWhatsAppClick, { capture: true });
    };
  }, []);

  const handleNavigate = (
    page: PageId,
    options?: { filter?: string; serviceName?: string }
  ) => {
    if (options?.filter) {
      setPortfolioFilter(options.filter);
    } else if (page === 'realisations' && !options?.filter) {
      setPortfolioFilter('all');
    }
    if (options?.serviceName !== undefined) {
      setContactPrefill(options.serviceName);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col dd-cosmic-bg text-white relative overflow-x-hidden"
    >
      {showIntro && <CinematicIntroSplash onComplete={handleIntroComplete} />}
      <ScrollProgressBeam />
      <CosmicAmbientWaves />
      <InteractiveCosmicStarfield />
      <MagicCursorTrail />
      <CosmicClickShockwaves />

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        content={content}
        activePage={activePage}
        onNavigate={(page) => handleNavigate(page)}
        onSelectService={(srv) => setSelectedService(srv)}
      />

      <main className="relative z-10 flex-1">
        {activePage === 'accueil' && (
          <HomeView
            content={content}
            lang={lang}
            onNavigate={handleNavigate}
            onSelectService={(srv) => setSelectedService(srv)}
            onOpenVideo={() => setVideoOpen(true)}
          />
        )}

        {activePage === 'services' && (
          <ServicesView
            content={content}
            onNavigate={handleNavigate}
            onSelectService={(srv) => setSelectedService(srv)}
          />
        )}

        {activePage === 'realisations' && (
          <PortfolioView
            key={`${lang}-${portfolioFilter}`}
            content={content}
            initialFilter={portfolioFilter}
            onSelectProject={(proj) => setSelectedProject(proj)}
          />
        )}

        {activePage === 'apropos' && (
          <AboutView content={content} onNavigate={handleNavigate} />
        )}

        {activePage === 'temoignages' && (
          <TestimonialsView content={content} onNavigate={handleNavigate} />
        )}

        {activePage === 'contact' && (
          <ContactView
            key={`${lang}-${contactPrefill}`}
            content={content}
            prefilledService={contactPrefill}
          />
        )}
      </main>

      <Footer
        content={content}
        onNavigate={(page) => handleNavigate(page)}
      />

      <ServiceDetailModal
        content={content}
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={(serviceName) => {
          setSelectedService(null);
          handleNavigate('contact', { serviceName });
        }}
      />

      <ProjectDetailModal
        content={content}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={(projectTitle) => {
          setSelectedProject(null);
          handleNavigate('contact', { serviceName: projectTitle });
        }}
      />

      <VideoPromoModal
        content={content}
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        onContact={() => {
          setVideoOpen(false);
          handleNavigate('contact');
        }}
      />

      <FloatingWhatsAppButton
        href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(
          content.contactPage.whatsappText
        )}`}
        label={content.contactPage.whatsappBtn}
        iconSrc={SOCIAL_ICONS.whatsapp}
      />
    </div>
  );
}
