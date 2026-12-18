import React from 'react';
import { X, Check, Clock, ArrowRight, Play, MapPin, TrendingUp } from 'lucide-react';
import {
  ServiceItem,
  ProjectItem,
  SiteContent,
  DAKHLA_BAY_SIGN_SRC,
  LOGO_SRC,
} from '../data/siteData';
import { ServiceIconBadge, PortfolioVisualPreview } from './VisualScenes';
import { MagneticMagicButton } from './MagicEffects';

export const ServiceDetailModal: React.FC<{
  content: SiteContent;
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceName: string) => void;
}> = ({ content, service, onClose, onRequestQuote }) => {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl dd-card p-6 sm:p-8 space-y-5 shadow-[0_32px_90px_rgba(0,0,0,0.96)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={content.modals.close}
          className="absolute top-5 end-5 w-9 h-9 rounded-full dd-btn-3d-glass flex items-center justify-center text-slate-200 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-4">
          <ServiceIconBadge iconKey={service.iconKey} size="md" />
          <div>
            <h3 className="font-display font-bold text-2xl text-white">{service.title}</h3>
            <p className="text-sm text-cyan-300">{service.shortDesc}</p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{service.fullDesc}</p>

        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {content.modals.included}
          </p>
          <ul className="space-y-2">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2 border-t border-blue-400/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Clock className="w-4 h-4 text-violet-400" />
            <span>
              {content.modals.delayPrefix} {service.delay}
            </span>
          </div>
          <MagneticMagicButton
            type="button"
            onClick={() => onRequestQuote(service.title)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dd-btn text-white text-sm font-semibold cursor-pointer"
          >
            <span>{content.modals.requestQuote}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </MagneticMagicButton>
        </div>
      </div>
    </div>
  );
};

export const ProjectDetailModal: React.FC<{
  content: SiteContent;
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: (projectTitle: string) => void;
}> = ({ content, project, onClose, onStartSimilar }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl dd-card overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.96)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={content.modals.close}
          className="absolute top-4 end-4 z-20 w-9 h-9 rounded-full dd-btn-3d-glass flex items-center justify-center text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative h-56 sm:h-64">
          <PortfolioVisualPreview type={project.previewType} title={project.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070e2a] via-transparent to-black/30" />
          <div className="absolute bottom-4 inset-x-6">
            <span className="text-xs font-semibold text-cyan-300">{project.categoryLabel}</span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyan-400" />
              {project.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
              <TrendingUp className="w-4 h-4" />
              {project.resultMetric}
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {project.description}
          </p>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              {content.modals.deliverables}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.deliverables.map((d) => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0b1846] border border-blue-400/25 text-xs text-slate-200"
                >
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-blue-400/15 flex justify-end">
            <MagneticMagicButton
              type="button"
              onClick={() => onStartSimilar(project.title)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-dd-btn text-white text-sm font-semibold cursor-pointer"
            >
              <span>{content.modals.similarProject}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </MagneticMagicButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export const VideoPromoModal: React.FC<{
  content: SiteContent;
  open: boolean;
  onClose: () => void;
  onContact: () => void;
}> = ({ content, open, onClose, onContact }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl dd-card overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.96)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={content.modals.close}
          className="absolute top-4 end-4 z-20 w-9 h-9 rounded-full dd-btn-3d-glass flex items-center justify-center text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-video bg-[#040a24] overflow-hidden">
          <img
            src={DAKHLA_BAY_SIGN_SRC}
            alt="DAKHLA DIGITAL"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040a24] via-[#071138]/60 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-4">
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-cyan-400/60 shadow-[0_0_30px_rgba(45,212,255,0.5)]">
              <img
                src={LOGO_SRC}
                alt="DAKHLA DIGITAL"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 dir="ltr" className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              DAKHLA <span className="text-dd-gradient">DIGITAL</span>
            </h3>
            <p className="text-sm sm:text-base text-slate-200 max-w-md">
              {content.modals.videoDesc}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-cyan-200">
              {content.modals.videoTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#0b1846]/90 border border-cyan-400/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 bg-[#060d29]">
          <div className="flex items-center gap-2.5 text-sm text-slate-300">
            <Play className="w-4 h-4 text-cyan-400" />
            <span>{content.modals.videoPrompt}</span>
          </div>
          <MagneticMagicButton
            type="button"
            onClick={onContact}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dd-btn text-white text-sm font-semibold cursor-pointer"
          >
            <span>{content.modals.videoBtn}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </MagneticMagicButton>
        </div>
      </div>
    </div>
  );
};
