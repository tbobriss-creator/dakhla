import React, { useState } from 'react';
import {
  MapPin,
  ArrowRight,
  Play,
  Rocket,
  TrendingUp,
  Handshake,
  ChevronRight,
  Target,
  Gem,
  Check,
  Users,
  Star,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Quote,
} from 'lucide-react';
import {
  Lang,
  PageId,
  CONTACT_INFO,
  SOCIAL_ICONS,
  SOCIAL_LINKS,
  ServiceItem,
  ProjectItem,
  SiteContent,
} from '../data/siteData';
import {
  HeroVisualShowcase,
  ServiceIconBadge,
  SectorCardVisual,
  SectorBadgeIcon,
  PortfolioVisualPreview,
  PageHeroBackdrop,
  SocialIconsRow,
} from './VisualScenes';
import {
  MagicTypewriter,
  StarburstLogo,
  MagneticMagicButton,
  MagneticMagicLink,
  RevealSection,
  Magic3DCard,
  AnimatedCounter,
} from './MagicEffects';
import { DakhlaRealMap } from './DakhlaRealMap';

const MoroccanFlag: React.FC = () => (
  <svg
    viewBox="0 0 24 16"
    className="w-5 h-3.5 rounded-[2px] shadow-sm shrink-0"
    aria-label="Maroc"
  >
    <rect width="24" height="16" fill="#c1272d" />
    <path
      d="M12 3.6l1.15 3.55h3.73l-3.02 2.19 1.15 3.55L12 10.7l-3.01 2.19 1.15-3.55-3.02-2.19h3.73z"
      fill="none"
      stroke="#006233"
      strokeWidth="1.2"
    />
  </svg>
);

/* ======================== HOME VIEW ======================== */
export const HomeView: React.FC<{
  content: SiteContent;
  lang?: Lang;
  onNavigate: (page: PageId, options?: { filter?: string; serviceName?: string }) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenVideo: () => void;
}> = ({ content, lang = 'fr', onNavigate, onSelectService, onOpenVideo }) => {
  const { home, services, sectors } = content;

  return (
    <div className="space-y-14 sm:space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative pt-8 sm:pt-12 pb-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a153d]/85 border border-blue-400/30 text-sm text-slate-100 shadow-inner">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{home.locationBadge}</span>
                <MoroccanFlag />
              </div>

              <div className="space-y-2">
                <h1
                  dir="ltr"
                  className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[56px] leading-[1.06] tracking-tight text-white rtl:text-right dd-hero-title-live"
                >
                  <span className="dd-brand-word-dakhla">{home.heroBrand1}</span>{' '}
                  <span className="dd-brand-word-digital">{home.heroBrand2}</span>
                </h1>
                <p className="font-display font-bold text-2xl sm:text-3xl xl:text-[34px] leading-tight text-white text-balance min-h-[1.3em] dd-cinema-text-shadow">
                  <MagicTypewriter
                    key={home.heroSubtitlePre}
                    prefix={home.heroSubtitlePre}
                    accent={home.heroSubtitleAccent}
                  />
                </p>
              </div>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
                {home.heroDesc}
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-5 pt-1">
                <MagneticMagicButton
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-dd-btn text-white font-semibold text-sm sm:text-base cursor-pointer whitespace-nowrap"
                >
                  <span>{home.discoverServices}</span>
                  <span className="w-6 h-6 rounded-full bg-white text-violet-700 flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 stroke-[2.5] rtl:rotate-180" />
                  </span>
                </MagneticMagicButton>

                <MagneticMagicButton
                  type="button"
                  onClick={onOpenVideo}
                  className="inline-flex items-center gap-3 px-4 py-2 rounded-full dd-btn-3d-glass text-white hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500/80 to-cyan-500/80 border border-white/40 flex items-center justify-center shadow-lg">
                    <Play className="w-4 h-4 fill-white text-white ms-0.5 drop-shadow" />
                  </span>
                  <span className="text-start leading-tight">
                    <span className="block text-sm font-semibold">{home.watchVideoTop}</span>
                    <span className="block text-xs text-slate-300 group-hover:text-cyan-300">
                      {home.watchVideoBottom}
                    </span>
                  </span>
                </MagneticMagicButton>
              </div>

              {/* Hero Highlights */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 text-sm text-slate-200">
                <span className="inline-flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-violet-400" />
                  <span>{home.highlight1}</span>
                </span>
                <span className="hidden sm:inline text-slate-600">|</span>
                <span className="inline-flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  <span>{home.highlight2}</span>
                </span>
                <span className="hidden sm:inline text-slate-600">|</span>
                <span className="inline-flex items-center gap-2">
                  <Handshake className="w-4 h-4 text-blue-400" />
                  <span>{home.highlight3}</span>
                </span>
              </div>
            </div>

            {/* Right Showcase with Laptop + 3D WebGL Hologram + Rotating Dakhla Backgrounds */}
            <div className="lg:col-span-6">
              <HeroVisualShowcase
                homeText={home}
                onSelectServiceById={(id) => {
                  const found = services.find((s) => s.id === id);
                  if (found) onSelectService(found);
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nos Services Section */}
      <RevealSection delayMs={60}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-4 sm:gap-8">
              <div className="hidden sm:block h-px flex-1 max-w-[220px] bg-gradient-to-r from-transparent via-blue-500/40 to-cyan-400/60" />
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white dd-cinema-text-shadow">
                {home.servicesTitlePre}{' '}
                <span className="text-dd-gradient">{home.servicesTitleAccent}</span>
              </h2>
              <div className="hidden sm:block h-px flex-1 max-w-[220px] bg-gradient-to-l from-transparent via-blue-500/40 to-violet-400/60" />
            </div>
            <p className="text-slate-300 text-sm sm:text-base">{home.servicesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3.5 dd-3d-stage">
            {services.map((service) => (
              <Magic3DCard
                key={service.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectService(service)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectService(service);
                  }
                }}
                className="dd-card rounded-2xl p-4 text-center cursor-pointer group"
              >
                <div className="flex flex-col items-center justify-start gap-3 w-full">
                  <div className="dd-3d-pop">
                    <ServiceIconBadge iconKey={service.iconKey} size="sm" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{service.shortDesc}</p>
                  </div>
                </div>
              </Magic3DCard>
            ))}
          </div>
        </section>
      </RevealSection>

      {/* Nous travaillons avec divers secteurs */}
      <RevealSection delayMs={120}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-display font-bold text-3xl sm:text-[34px] leading-tight text-white dd-cinema-text-shadow">
                {home.sectorsTitlePre}{' '}
                <span className="text-dd-gradient block sm:inline">
                  {home.sectorsTitleAccent}
                </span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {home.sectorsDesc}
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 dd-3d-stage">
              {sectors.map((sector) => (
                <Magic3DCard
                  key={sector.id}
                  preserveFill
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    onNavigate('realisations', { filter: sector.filterKey })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onNavigate('realisations', { filter: sector.filterKey });
                    }
                  }}
                  className="group relative h-40 rounded-2xl border border-blue-400/25 hover:border-cyan-400/70 transition-all text-start cursor-pointer shadow-lg"
                >
                  <SectorCardVisual sectorKey={sector.iconKey} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#03081e] via-[#040c2c]/35 to-transparent" />
                  <div className="absolute bottom-3 inset-x-3 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[#0b1846]/90 border border-blue-400/40 flex items-center justify-center shrink-0">
                      <SectorBadgeIcon sectorKey={sector.iconKey} />
                    </span>
                    <span className="font-display font-semibold text-sm text-white truncate">
                      {sector.title}
                    </span>
                  </div>
                </Magic3DCard>
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Real Interactive Google Map of Dakhla */}
      <DakhlaRealMap lang={lang} onNavigate={onNavigate} />

      {/* Bottom CTA Banner */}
      <RevealSection delayMs={160}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-violet-400/40 bg-gradient-to-r from-[#0e1948]/92 via-[#1b1452]/88 to-[#0c1b4d]/92 p-5 sm:p-7 shadow-[0_28px_70px_rgba(0,0,0,0.94),0_0_50px_rgba(79,70,229,0.4)]">
            <div className="absolute -left-10 -bottom-16 w-60 h-60 rounded-full bg-violet-600/25 blur-3xl pointer-events-none" />
            <div className="absolute right-10 -top-16 w-60 h-60 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center text-center sm:text-start gap-5">
                <StarburstLogo size={80} autoIntervalMs={7200} showMergeName />
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white dd-cinema-text-shadow">
                    {home.ctaTitle}
                  </h3>
                  <p className="text-slate-200 text-sm sm:text-base">{home.ctaSubtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-5 shrink-0">
                <MagneticMagicButton
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full dd-btn-3d-light text-[#0b1437] font-bold text-sm cursor-pointer whitespace-nowrap"
                >
                  <span>{home.ctaBtn}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </MagneticMagicButton>

                <SocialIconsRow />
              </div>
            </div>
          </div>
        </section>
      </RevealSection>
    </div>
  );
};

/* ======================== SERVICES VIEW ======================== */
export const ServicesView: React.FC<{
  content: SiteContent;
  onNavigate: (page: PageId, options?: { serviceName?: string }) => void;
  onSelectService: (service: ServiceItem) => void;
}> = ({ content, onNavigate, onSelectService }) => {
  const { servicesPage, services } = content;

  return (
    <div className="pb-16 space-y-10">
      <section className="relative py-12 sm:py-16 overflow-hidden border-b border-blue-500/15">
        <PageHeroBackdrop variant="services" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a153d]/85 border border-blue-400/30 text-xs font-medium text-cyan-200">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>{servicesPage.badge}</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white dd-cinema-text-shadow">
            {servicesPage.titlePre}{' '}
            <span className="text-dd-gradient">{servicesPage.titleAccent}</span>
          </h1>
          <p className="font-display font-semibold text-xl sm:text-2xl text-slate-100 max-w-2xl">
            {servicesPage.lead}
          </p>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            {servicesPage.desc}
          </p>
        </div>
      </section>

      <RevealSection delayMs={80}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 dd-3d-stage">
            {services.map((service) => (
              <Magic3DCard
                key={service.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectService(service)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectService(service);
                  }
                }}
                className="dd-card rounded-2xl p-6 text-center cursor-pointer group"
              >
                <div className="flex flex-col items-center gap-3.5 w-full">
                  <div className="dd-3d-pop">
                    <ServiceIconBadge iconKey={service.iconKey} size="md" />
                  </div>
                  <h2 className="font-display font-bold text-lg text-white group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{service.shortDesc}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(service);
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white transition-colors cursor-pointer"
                >
                  <span>{servicesPage.learnMore}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              </Magic3DCard>
            ))}

            <div className="dd-card-featured rounded-2xl p-6 flex flex-col items-center text-center justify-center gap-4">
              <div className="w-14 h-14 dd-icon-plinth rounded-2xl border border-fuchsia-400/55 flex items-center justify-center">
                <Rocket className="w-7 h-7 text-fuchsia-200 drop-shadow" />
              </div>
              <div className="space-y-1">
                <h2 className="font-display font-bold text-lg text-white">
                  {servicesPage.featuredTitle}
                </h2>
                <p className="text-xs text-slate-300">{servicesPage.featuredDesc}</p>
              </div>
              <MagneticMagicButton
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dd-btn text-white text-sm font-semibold cursor-pointer"
              >
                <span>{servicesPage.featuredBtn}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </MagneticMagicButton>
            </div>
          </div>
        </section>
      </RevealSection>
    </div>
  );
};

/* ======================== PORTFOLIO VIEW ======================== */
export const PortfolioView: React.FC<{
  content: SiteContent;
  initialFilter?: string;
  onSelectProject: (project: ProjectItem) => void;
}> = ({ content, initialFilter = 'all', onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<string>(initialFilter);
  const { portfolioPage, projects } = content;

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.categoryKey === activeFilter);

  return (
    <div className="pb-16 space-y-8">
      <section className="relative py-12 sm:py-16 overflow-hidden border-b border-blue-500/15">
        <PageHeroBackdrop variant="realisations" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a153d]/85 border border-blue-400/30 text-xs font-medium text-cyan-200">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>{portfolioPage.badge}</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white">
            {portfolioPage.titlePre}{' '}
            <span className="text-dd-gradient">{portfolioPage.titleAccent}</span>
          </h1>
          <p className="font-display font-semibold text-xl sm:text-2xl text-slate-100">
            {portfolioPage.lead}
          </p>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl">{portfolioPage.desc}</p>
        </div>
      </section>

      <RevealSection delayMs={80}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-wrap items-center gap-2.5">
            {portfolioPage.filters.map((cat) => {
              const isSelected = activeFilter === cat.key;
              return (
                <MagneticMagicButton
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveFilter(cat.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-dd-btn text-white'
                      : 'dd-btn-3d-glass text-slate-200 hover:text-white'
                  }`}
                >
                  {cat.label}
                </MagneticMagicButton>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 dd-3d-stage">
            {filteredProjects.map((project) => (
              <Magic3DCard
                key={project.id}
                preserveFill
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="group relative h-64 sm:h-72 rounded-2xl border border-blue-400/25 hover:border-cyan-400/65 transition-all cursor-pointer shadow-xl"
              >
                <PortfolioVisualPreview type={project.previewType} title={project.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020618] via-[#040a24]/45 to-transparent" />

                <div className="absolute bottom-4 inset-x-5 flex items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600/80 to-blue-600/80 border border-white/25 flex items-center justify-center shadow">
                      <SectorBadgeIcon
                        sectorKey={
                          project.badgeIcon === 'hotel'
                            ? 'hotel'
                            : project.badgeIcon === 'car'
                            ? 'car'
                            : project.badgeIcon === 'shop'
                            ? 'commerce'
                            : 'ecommerce'
                        }
                      />
                    </div>
                    <h2 className="font-display font-bold text-xl text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300">{project.subtitle}</p>
                  </div>

                  <span className="w-10 h-10 rounded-full bg-dd-btn flex items-center justify-center text-white group-hover:scale-110 transition-transform shrink-0">
                    <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                  </span>
                </div>
              </Magic3DCard>
            ))}
          </div>
        </section>
      </RevealSection>
    </div>
  );
};

/* ======================== ABOUT VIEW ======================== */
export const AboutView: React.FC<{
  content: SiteContent;
  onNavigate: (page: PageId) => void;
}> = ({ content, onNavigate }) => {
  const { aboutPage } = content;

  return (
    <div className="pb-16 space-y-10">
      <section className="relative py-12 sm:py-16 overflow-hidden border-b border-blue-500/15">
        <PageHeroBackdrop variant="apropos" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a153d]/85 border border-blue-400/30 text-xs font-medium text-cyan-200">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>{aboutPage.badge}</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight">
            {aboutPage.titlePre}
            <br />
            <span dir="ltr" className="dd-hero-title-live">
              <span className="dd-brand-word-dakhla">DAKHLA</span>{' '}
              <span className="dd-brand-word-digital">DIGITAL</span>
            </span>
          </h1>
          <p className="font-display font-semibold text-xl sm:text-2xl text-slate-100 max-w-xl">
            {aboutPage.lead}
          </p>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            {aboutPage.desc}
          </p>
        </div>
      </section>

      <RevealSection delayMs={80}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="dd-card rounded-2xl p-6 text-center flex flex-col items-center gap-3.5">
              <div className="w-14 h-14 dd-icon-plinth rounded-2xl border border-violet-400/40 flex items-center justify-center">
                <Target className="w-7 h-7 text-cyan-300 drop-shadow" />
              </div>
              <h2 className="font-display font-bold text-xl text-white">
                {aboutPage.missionTitle}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">{aboutPage.missionDesc}</p>
            </div>

            <div className="dd-card rounded-2xl p-6 text-center flex flex-col items-center gap-3.5">
              <div className="w-14 h-14 dd-icon-plinth rounded-2xl border border-blue-400/40 flex items-center justify-center">
                <Handshake className="w-7 h-7 text-sky-300 drop-shadow" />
              </div>
              <h2 className="font-display font-bold text-xl text-white">
                {aboutPage.approachTitle}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">{aboutPage.approachDesc}</p>
            </div>

            <div className="dd-card rounded-2xl p-6 flex flex-col items-center text-center gap-3.5">
              <div className="w-14 h-14 dd-icon-plinth rounded-2xl border border-cyan-400/45 flex items-center justify-center">
                <Gem className="w-7 h-7 text-cyan-300 drop-shadow" />
              </div>
              <h2 className="font-display font-bold text-xl text-white">{aboutPage.whyTitle}</h2>
              <ul className="space-y-2 text-sm text-slate-200 text-start">
                {aboutPage.whyPoints.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 dd-3d-stage">
            <Magic3DCard className="dd-card rounded-2xl p-6 text-center">
              <div className="flex flex-col items-center gap-2">
                <Users className="w-7 h-7 text-cyan-400 mb-1" />
                <p className="font-display font-extrabold text-3xl text-white tabular-nums">
                  <AnimatedCounter target={100} prefix="+" />
                </p>
                <p className="text-sm text-slate-300">{aboutPage.stat1Label}</p>
              </div>
            </Magic3DCard>
            <Magic3DCard className="dd-card rounded-2xl p-6 text-center">
              <div className="flex flex-col items-center gap-2">
                <Rocket className="w-7 h-7 text-violet-400 mb-1" />
                <p className="font-display font-extrabold text-3xl text-white tabular-nums">
                  <AnimatedCounter target={250} prefix="+" />
                </p>
                <p className="text-sm text-slate-300">{aboutPage.stat2Label}</p>
              </div>
            </Magic3DCard>
            <Magic3DCard className="dd-card rounded-2xl p-6 text-center">
              <div className="flex flex-col items-center gap-2">
                <Star className="w-7 h-7 text-cyan-300 fill-cyan-300/30 mb-1" />
                <p className="font-display font-extrabold text-3xl text-white tabular-nums">
                  <AnimatedCounter target={5} suffix="/5" durationMs={900} />
                </p>
                <p className="text-sm text-slate-300">{aboutPage.stat3Label}</p>
              </div>
            </Magic3DCard>
          </div>

          <div className="text-center pt-4">
            <MagneticMagicButton
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-dd-btn text-white font-semibold cursor-pointer"
            >
              <span>{aboutPage.ctaBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </MagneticMagicButton>
          </div>
        </section>
      </RevealSection>
    </div>
  );
};

/* ======================== TESTIMONIALS VIEW ======================== */
export const TestimonialsView: React.FC<{
  content: SiteContent;
  onNavigate: (page: PageId) => void;
}> = ({ content, onNavigate }) => {
  const { testimonialsPage, testimonials } = content;

  return (
    <div className="pb-16 space-y-10">
      <section className="relative py-12 sm:py-16 overflow-hidden border-b border-blue-500/15">
        <PageHeroBackdrop variant="temoignages" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a153d]/85 border border-blue-400/30 text-xs font-medium text-cyan-200">
            <Star className="w-3.5 h-3.5 text-cyan-400" />
            <span>{testimonialsPage.badge}</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white">
            {testimonialsPage.titlePre}{' '}
            <span className="text-dd-gradient">{testimonialsPage.titleAccent}</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl">{testimonialsPage.desc}</p>
        </div>
      </section>

      <RevealSection delayMs={80}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 dd-3d-stage">
            {testimonials.map((t) => (
              <Magic3DCard
                key={t.id}
                preserveFill
                className="dd-card rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-5 h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: t.rating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-cyan-300">{t.outcome}</span>
                    </div>
                    <div className="relative">
                      <Quote className="w-6 h-6 text-violet-400/40 mb-2" />
                      <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                        &laquo; {t.quote} &raquo;
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-blue-400/15 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display font-bold text-white">{t.name}</p>
                      <p className="text-xs text-slate-400">
                        {t.role} · {t.company}
                      </p>
                    </div>
                    <span className="text-xs text-slate-400">{t.sector}</span>
                  </div>
                </div>
              </Magic3DCard>
            ))}
          </div>

          <div className="text-center">
            <MagneticMagicButton
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-dd-btn text-white font-semibold cursor-pointer"
            >
              <span>{testimonialsPage.ctaBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </MagneticMagicButton>
          </div>
        </section>
      </RevealSection>
    </div>
  );
};

/* ======================== CONTACT VIEW ======================== */
export const ContactView: React.FC<{
  content: SiteContent;
  prefilledService?: string;
}> = ({ content, prefilledService = '' }) => {
  const { contactPage } = content;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    prefilledService ? contactPage.prefillTemplate(prefilledService) : ''
  );
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError(contactPage.errName);
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(contactPage.errEmail);
      return;
    }
    if (message.trim().length < 8) {
      setError(contactPage.errMessage);
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="pb-16 space-y-10">
      <section className="relative py-12 sm:py-16 overflow-hidden border-b border-blue-500/15">
        <PageHeroBackdrop variant="contact" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a153d]/85 border border-blue-400/30 text-xs font-medium text-cyan-200">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>{contactPage.badge}</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white">
            {contactPage.titlePre}{' '}
            <span className="text-dd-gradient">{contactPage.titleAccent}</span>
          </h1>
          <p className="font-display font-semibold text-xl sm:text-2xl text-slate-100">
            {contactPage.lead}
          </p>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl">{contactPage.desc}</p>
        </div>
      </section>

      <RevealSection delayMs={80}>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="dd-card rounded-2xl p-4 sm:p-5 flex items-center gap-4">
                <div className="w-12 h-12 dd-icon-plinth rounded-xl border border-blue-400/40 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-cyan-300 drop-shadow" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{contactPage.agencyLabel}</p>
                  <p className="font-display font-semibold text-base text-white">
                    {contactPage.locationValue}
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="dd-card rounded-2xl p-4 sm:p-5 flex items-center gap-4 transition-all hover:border-cyan-400/60"
              >
                <div className="w-12 h-12 dd-icon-plinth rounded-xl border border-cyan-400/40 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-cyan-300 drop-shadow" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{contactPage.emailLabel}</p>
                  <p className="font-display font-semibold text-base text-white">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="dd-card rounded-2xl p-4 sm:p-5 flex items-center gap-4 transition-all hover:border-cyan-400/60"
              >
                <div className="w-12 h-12 dd-icon-plinth rounded-xl border border-violet-400/40 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-violet-300 drop-shadow" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{contactPage.phoneLabel}</p>
                  <p
                    dir="ltr"
                    className="font-display font-semibold text-base text-white tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <span className="text-sm font-semibold text-white">{contactPage.followUs}</span>
                <SocialIconsRow />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="dd-card rounded-3xl p-6 sm:p-8">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h2 className="font-display font-bold text-2xl text-white">
                      {contactPage.successTitle}
                    </h2>
                    <p className="text-sm text-slate-300 max-w-md mx-auto">
                      {contactPage.successText(name, email)}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-5 py-2.5 rounded-full bg-[#0d1c50] border border-blue-400/40 text-sm font-semibold text-white hover:border-cyan-400 transition-colors cursor-pointer"
                    >
                      {contactPage.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="sr-only">
                          {contactPage.namePlaceholder}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          placeholder={contactPage.namePlaceholder}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full rounded-xl bg-[#071138]/90 border border-blue-400/25 focus:border-cyan-400 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-400"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="sr-only">
                          {contactPage.emailPlaceholder}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder={contactPage.emailPlaceholder}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full rounded-xl bg-[#071138]/90 border border-blue-400/25 focus:border-cyan-400 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="sr-only">
                        {contactPage.messagePlaceholder}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder={contactPage.messagePlaceholder}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full rounded-xl bg-[#071138]/90 border border-blue-400/25 focus:border-cyan-400 focus:outline-none px-4 py-3 text-sm text-white placeholder:text-slate-400 resize-none"
                      />
                    </div>

                    {error && (
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-rose-300 bg-rose-500/15 border border-rose-400/30 rounded-xl px-3.5 py-2.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <MagneticMagicButton
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-dd-btn text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{contactPage.submitBtn}</span>
                    </MagneticMagicButton>
                  </form>
                )}
              </div>

              <div className="flex justify-center sm:justify-start">
                <MagneticMagicLink
                  href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(
                    contactPage.whatsappText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    boxShadow:
                      'inset 0 2px 0 rgba(255,255,255,0.45), inset 0 -3.5px 0 rgba(6,78,59,0.75), 0 18px 38px -6px rgba(0,0,0,0.92), 0 0 30px rgba(16,185,129,0.52)',
                  }}
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 border border-emerald-200/60 text-white font-bold text-sm sm:text-base transition-all"
                >
                  <img
                    src={SOCIAL_ICONS.whatsapp}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-5 h-5 object-contain drop-shadow"
                  />
                  <span>{contactPage.whatsappBtn}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </MagneticMagicLink>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>
    </div>
  );
};
