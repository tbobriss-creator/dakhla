import React, { useState, useEffect, useRef } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
  useMapsLibrary,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {
  MapPin,
  Search,
  ExternalLink,
  Star,
  ArrowRight,
  Compass,
  RotateCcw,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { Lang, PageId } from '../data/siteData';
import { RevealSection, MagneticMagicButton } from './MagicEffects';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

const DAKHLA_CENTER: google.maps.LatLngLiteral = {
  lat: 23.7082,
  lng: -15.9367,
};

interface MapCategory {
  key: 'hotels' | 'auto' | 'commerces' | 'landmarks';
  label: string;
  query: string;
  pinBg: string;
  pinBorder: string;
}

interface RealPlaceItem {
  id: string;
  name: string;
  address: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
  rating?: number | null;
  ratingCount?: number | null;
  typeLabel?: string | null;
}

const MAP_COPY: Record<
  Lang,
  {
    badge: string;
    titlePre: string;
    titleAccent: string;
    subtitle: string;
    searchPlaceholder: string;
    searchBtn: string;
    resetView: string;
    viewHybrid: string;
    viewRoadmap: string;
    viewSatellite: string;
    loadingText: string;
    emptyText: string;
    errorText: string;
    openInMaps: string;
    ctaPlace: string;
    ctaFooter: string;
    noKeyText: string;
    categories: MapCategory[];
  }
> = {
  fr: {
    badge: 'Google Maps Réel · Dakhla',
    titlePre: 'Explorez',
    titleAccent: 'Dakhla en Temps Réel',
    subtitle:
      'Naviguez sur la vraie carte satellite et Street View de Dakhla et découvrez les hôtels, agences et commerces locaux.',
    searchPlaceholder: 'Rechercher un lieu ou secteur à Dakhla...',
    searchBtn: 'Chercher',
    resetView: 'Vue Dakhla',
    viewHybrid: 'Satellite + Rues',
    viewRoadmap: 'Plan',
    viewSatellite: 'Satellite',
    loadingText: 'Chargement des lieux Google Maps...',
    emptyText: 'Aucun résultat trouvé pour cette recherche à Dakhla.',
    errorText: 'Impossible de charger les lieux pour le moment.',
    openInMaps: 'Ouvrir dans Google Maps',
    ctaPlace: 'Digitaliser ce secteur',
    ctaFooter: 'Lancer votre projet à Dakhla',
    noKeyText: 'Clé Google Maps non configurée.',
    categories: [
      {
        key: 'hotels',
        label: 'Hôtels & Kitesurf',
        query: 'hotel kitesurf camp Dakhla Morocco',
        pinBg: '#0ea5e9',
        pinBorder: '#bae6fd',
      },
      {
        key: 'auto',
        label: 'Location 4x4 & Auto',
        query: 'car rental location voiture Dakhla Morocco',
        pinBg: '#8b5cf6',
        pinBorder: '#ddd6fe',
      },
      {
        key: 'commerces',
        label: 'Commerces & Cafés',
        query: 'restaurant cafe boutique Dakhla Morocco',
        pinBg: '#ec4899',
        pinBorder: '#fbcfe8',
      },
      {
        key: 'landmarks',
        label: 'Sites & Aéroport',
        query: 'Dakhla Airport Lagoon tourist attraction Morocco',
        pinBg: '#10b981',
        pinBorder: '#a7f3d0',
      },
    ],
  },
  ar: {
    badge: 'خريطة Google Maps الحقيقية · الداخلة',
    titlePre: 'استكشف',
    titleAccent: 'مدينة الداخلة مباشرة',
    subtitle:
      'تصفح الخريطة الحقيقية بالأقمار الصناعية وشوارع الداخلة واكتشف الفنادق ومخيمات الكايت والمحلات المحلية مباشرة من Google Maps.',
    searchPlaceholder: 'ابحث عن مكان أو نشاط تجاري في الداخلة...',
    searchBtn: 'بحث',
    resetView: 'نظرة عامة',
    viewHybrid: 'ستالايت + شوارع',
    viewRoadmap: 'خريطة',
    viewSatellite: 'ستالايت',
    loadingText: 'جاري جلب الأماكن الحقيقية من Google Maps...',
    emptyText: 'لم يتم العثور على نتائج لهذا البحث في الداخلة.',
    errorText: 'تعذر تحميل قائمة الأماكن حالياً.',
    openInMaps: 'فتح في Google Maps',
    ctaPlace: 'رقمنة هذا القطاع',
    ctaFooter: 'ابدأ مشروعك في الداخلة',
    noKeyText: 'مفتاح Google Maps غير مفعّل.',
    categories: [
      {
        key: 'hotels',
        label: 'فنادق وكايت سورف',
        query: 'hotel kitesurf camp Dakhla Morocco',
        pinBg: '#0ea5e9',
        pinBorder: '#bae6fd',
      },
      {
        key: 'auto',
        label: 'كراء السيارات 4x4',
        query: 'car rental location voiture Dakhla Morocco',
        pinBg: '#8b5cf6',
        pinBorder: '#ddd6fe',
      },
      {
        key: 'commerces',
        label: 'محلات ومقاهي',
        query: 'restaurant cafe boutique Dakhla Morocco',
        pinBg: '#ec4899',
        pinBorder: '#fbcfe8',
      },
      {
        key: 'landmarks',
        label: 'معالم ومطار الداخلة',
        query: 'Dakhla Airport Lagoon tourist attraction Morocco',
        pinBg: '#10b981',
        pinBorder: '#a7f3d0',
      },
    ],
  },
  en: {
    badge: 'Live Google Maps · Dakhla',
    titlePre: 'Explore',
    titleAccent: 'Dakhla Live on Google Maps',
    subtitle:
      'Pan across Dakhla in real satellite and Street View, and explore verified local hotels, kite camps, 4x4 rentals, and businesses.',
    searchPlaceholder: 'Search a place or business in Dakhla...',
    searchBtn: 'Search',
    resetView: 'Reset View',
    viewHybrid: 'Satellite + Roads',
    viewRoadmap: 'Map',
    viewSatellite: 'Satellite',
    loadingText: 'Loading live places from Google Maps...',
    emptyText: 'No places found for that query in Dakhla.',
    errorText: 'Unable to load place results right now.',
    openInMaps: 'Open in Google Maps',
    ctaPlace: 'Grow in this zone',
    ctaFooter: 'Launch your project in Dakhla',
    noKeyText: 'Google Maps API key not configured.',
    categories: [
      {
        key: 'hotels',
        label: 'Hotels & Kite Camps',
        query: 'hotel kitesurf camp Dakhla Morocco',
        pinBg: '#0ea5e9',
        pinBorder: '#bae6fd',
      },
      {
        key: 'auto',
        label: '4x4 & Car Rentals',
        query: 'car rental location voiture Dakhla Morocco',
        pinBg: '#8b5cf6',
        pinBorder: '#ddd6fe',
      },
      {
        key: 'commerces',
        label: 'Shops & Cafes',
        query: 'restaurant cafe boutique Dakhla Morocco',
        pinBg: '#ec4899',
        pinBorder: '#fbcfe8',
      },
      {
        key: 'landmarks',
        label: 'Landmarks & Airport',
        query: 'Dakhla Airport Lagoon tourist attraction Morocco',
        pinBg: '#10b981',
        pinBorder: '#a7f3d0',
      },
    ],
  },
};

const PlaceMarkerItem: React.FC<{
  place: RealPlaceItem;
  lang: Lang;
  isSelected: boolean;
  pinBg: string;
  pinBorder: string;
  openInMapsLabel: string;
  ctaPlaceLabel: string;
  onSelect: () => void;
  onClose: () => void;
  onNavigateContact: (placeName: string) => void;
}> = ({
  place,
  lang,
  isSelected,
  pinBg,
  pinBorder,
  openInMapsLabel,
  ctaPlaceLabel,
  onSelect,
  onClose,
  onNavigateContact,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.name}
        onClick={onSelect}
        zIndex={isSelected ? 50 : 10}
      >
        <Pin
          background={isSelected ? '#38bdf8' : pinBg}
          borderColor={isSelected ? '#ffffff' : pinBorder}
          glyphColor="#ffffff"
          scale={isSelected ? 1.25 : 1.0}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={280} onCloseClick={onClose}>
          <div
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="text-slate-900 p-1 space-y-2 font-sans"
          >
            <div className="space-y-0.5">
              {place.typeLabel && (
                <p className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                  {place.typeLabel}
                </p>
              )}
              <h4 className="font-bold text-sm text-slate-950 leading-snug">
                {place.name}
              </h4>
              <p className="text-xs text-slate-600 leading-snug">{place.address}</p>
            </div>

            {place.rating != null && (
              <div className="flex items-center gap-1 text-xs font-semibold text-amber-600">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>{place.rating.toFixed(1)}</span>
                {place.ratingCount != null && (
                  <span className="text-slate-500 font-normal">({place.ratingCount})</span>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {place.googleMapsURI && (
                <a
                  href={place.googleMapsURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                >
                  <span>{openInMapsLabel}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onNavigateContact(place.name)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
              >
                <span>{ctaPlaceLabel}</span>
              </button>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const DakhlaMapViewport: React.FC<{
  lang: Lang;
  searchQuery: string;
  activePinBg: string;
  activePinBorder: string;
  mapTypeId: 'hybrid' | 'roadmap' | 'satellite';
  places: RealPlaceItem[];
  selectedPlaceId: string | null;
  resetToken: number;
  onPlacesLoaded: (items: RealPlaceItem[]) => void;
  onLoadingChange: (loading: boolean) => void;
  onErrorChange: (msg: string | null) => void;
  onSelectPlace: (place: RealPlaceItem | null) => void;
  openInMapsLabel: string;
  ctaPlaceLabel: string;
  onNavigateContact: (placeName: string) => void;
}> = ({
  lang,
  searchQuery,
  activePinBg,
  activePinBorder,
  mapTypeId,
  places,
  selectedPlaceId,
  resetToken,
  onPlacesLoaded,
  onLoadingChange,
  onErrorChange,
  onSelectPlace,
  openInMapsLabel,
  ctaPlaceLabel,
  onNavigateContact,
}) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');

  const lastFetchedKeyRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);

  const callbacksRef = useRef({ onPlacesLoaded, onLoadingChange, onErrorChange });
  callbacksRef.current = { onPlacesLoaded, onLoadingChange, onErrorChange };

  const primitiveSearchKey = `${lang}::${searchQuery}`;

  useEffect(() => {
    if (!placesLib || !searchQuery.trim()) return;
    if (lastFetchedKeyRef.current === primitiveSearchKey) return;

    lastFetchedKeyRef.current = primitiveSearchKey;
    const reqId = ++requestIdRef.current;

    callbacksRef.current.onLoadingChange(true);
    callbacksRef.current.onErrorChange(null);

    placesLib.Place.searchByText({
      textQuery: searchQuery,
      fields: [
        'id',
        'displayName',
        'formattedAddress',
        'location',
        'googleMapsURI',
        'rating',
        'userRatingCount',
        'primaryTypeDisplayName',
      ],
      locationBias: {
        center: DAKHLA_CENTER,
        radius: 25000,
      },
      language: lang,
      region: 'MA',
      maxResultCount: 8,
    })
      .then(({ places: results }) => {
        if (reqId !== requestIdRef.current) return;

        const mapped: RealPlaceItem[] = (results ?? [])
          .filter((p) => Boolean(p.location))
          .map((p, idx) => ({
            id: p.id || `place-${idx}`,
            name: p.displayName || 'Dakhla',
            address: p.formattedAddress || 'Dakhla, Maroc',
            location: {
              lat: p.location!.lat(),
              lng: p.location!.lng(),
            },
            googleMapsURI: p.googleMapsURI ?? undefined,
            rating: p.rating ?? null,
            ratingCount: p.userRatingCount ?? null,
            typeLabel: p.primaryTypeDisplayName ?? null,
          }));

        callbacksRef.current.onPlacesLoaded(mapped);
      })
      .catch((err: unknown) => {
        if (reqId !== requestIdRef.current) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        callbacksRef.current.onErrorChange(msg);
        callbacksRef.current.onPlacesLoaded([]);
      })
      .finally(() => {
        if (reqId === requestIdRef.current) {
          callbacksRef.current.onLoadingChange(false);
        }
      });
  }, [placesLib, primitiveSearchKey, lang, searchQuery]);

  useEffect(() => {
    if (!map || !selectedPlaceId) return;
    const match = places.find((p) => p.id === selectedPlaceId);
    if (match) {
      map.panTo(match.location);
      const currentZoom = map.getZoom() ?? 12;
      if (currentZoom < 14) {
        map.setZoom(14);
      }
    }
  }, [map, selectedPlaceId, places]);

  useEffect(() => {
    if (!map || resetToken === 0) return;
    map.panTo(DAKHLA_CENTER);
    map.setZoom(12);
  }, [map, resetToken]);

  return (
    <GoogleMap
      defaultCenter={DAKHLA_CENTER}
      defaultZoom={12}
      mapId="DEMO_MAP_ID"
      mapTypeId={mapTypeId}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={true}
      fullscreenControl={true}
      zoomControl={true}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      {places.map((place) => (
        <PlaceMarkerItem
          key={place.id}
          place={place}
          lang={lang}
          isSelected={place.id === selectedPlaceId}
          pinBg={activePinBg}
          pinBorder={activePinBorder}
          openInMapsLabel={openInMapsLabel}
          ctaPlaceLabel={ctaPlaceLabel}
          onSelect={() => onSelectPlace(place)}
          onClose={() => onSelectPlace(null)}
          onNavigateContact={onNavigateContact}
        />
      ))}
    </GoogleMap>
  );
};

export const DakhlaRealMap: React.FC<{
  lang: Lang;
  onNavigate: (page: PageId, options?: { filter?: string; serviceName?: string }) => void;
}> = ({ lang, onNavigate }) => {
  const copy = MAP_COPY[lang];
  const [activeCatKey, setActiveCatKey] = useState<MapCategory['key']>('hotels');
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState(copy.categories[0].query);
  const [mapTypeId, setMapTypeId] = useState<'hybrid' | 'roadmap' | 'satellite'>('hybrid');
  const [places, setPlaces] = useState<RealPlaceItem[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<RealPlaceItem | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resetToken, setResetToken] = useState(0);

  const activeCategory =
    copy.categories.find((c) => c.key === activeCatKey) ?? copy.categories[0];

  const handleCategoryClick = (cat: MapCategory) => {
    setActiveCatKey(cat.key);
    setSearchInput('');
    setSelectedPlace(null);
    setActiveQuery(cat.query);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchInput.trim();
    if (!cleaned) return;
    setSelectedPlace(null);
    setActiveQuery(
      cleaned.toLowerCase().includes('dakhla') ? cleaned : `${cleaned} Dakhla Morocco`
    );
  };

  const handleNavigateContact = (placeName: string) => {
    onNavigate('contact', { serviceName: placeName });
  };

  return (
    <RevealSection delayMs={100}>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a153d]/85 border border-cyan-400/35 text-xs font-semibold text-cyan-200">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>{copy.badge}</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white dd-cinema-text-shadow">
            {copy.titlePre}{' '}
            <span className="text-dd-gradient">{copy.titleAccent}</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </div>

        {/* Filter Bar + Search + Map Type */}
        <div className="dd-card rounded-3xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {copy.categories.map((cat) => {
                const isSelected = activeCatKey === cat.key && !searchInput;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-dd-btn text-white'
                        : 'dd-btn-3d-glass text-slate-200 hover:text-white'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Search Box */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2 w-full lg:w-auto"
            >
              <div className="relative flex-1 lg:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="w-full min-h-[42px] rounded-full bg-[#071138]/95 border border-blue-400/30 focus:border-cyan-400 focus:outline-none ps-9 pe-4 text-xs sm:text-sm text-white placeholder:text-slate-400"
                />
              </div>
              <button
                type="submit"
                className="min-h-[42px] px-4 rounded-full bg-dd-btn text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                {copy.searchBtn}
              </button>
            </form>
          </div>

          {/* Map Type Switcher + Reset View */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-blue-400/15">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'hybrid', label: copy.viewHybrid },
                  { id: 'roadmap', label: copy.viewRoadmap },
                  { id: 'satellite', label: copy.viewSatellite },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setMapTypeId(mode.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    mapTypeId === mode.id
                      ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-200'
                      : 'bg-[#071138]/70 border border-blue-400/20 text-slate-300 hover:text-white'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedPlace(null);
                setResetToken((prev) => prev + 1);
              }}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#071138]/80 border border-blue-400/25 hover:border-cyan-400/60 text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
              <span>{copy.resetView}</span>
            </button>
          </div>

          {/* Map + Live Results Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Real Google Map Viewport (explicit non-zero height required per CF2) */}
            <div className="lg:col-span-8 relative h-[400px] sm:h-[470px] w-full rounded-2xl overflow-hidden border border-blue-400/30 bg-[#040a24] shadow-2xl">
              {!MAPS_API_KEY ? (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-slate-300">
                  {copy.noKeyText}
                </div>
              ) : (
                <APIProvider
                  apiKey={MAPS_API_KEY}
                  libraries={['marker', 'places']}
                  language={lang}
                  region="MA"
                >
                  <DakhlaMapViewport
                    lang={lang}
                    searchQuery={activeQuery}
                    activePinBg={activeCategory.pinBg}
                    activePinBorder={activeCategory.pinBorder}
                    mapTypeId={mapTypeId}
                    places={places}
                    selectedPlaceId={selectedPlace?.id ?? null}
                    resetToken={resetToken}
                    onPlacesLoaded={setPlaces}
                    onLoadingChange={setIsLoading}
                    onErrorChange={setErrorMsg}
                    onSelectPlace={setSelectedPlace}
                    openInMapsLabel={copy.openInMaps}
                    ctaPlaceLabel={copy.ctaPlace}
                    onNavigateContact={handleNavigateContact}
                  />
                </APIProvider>
              )}
            </div>

            {/* Real Places Directory Sidebar */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-2xl bg-[#060f32]/90 border border-blue-400/25 p-4 h-[400px] sm:h-[470px]">
              <div className="flex-1 overflow-y-auto space-y-2.5 pe-1">
                {isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center gap-2.5 text-center text-slate-300 text-sm">
                    <Loader2 className="w-6 h-6 text-cyan-400 animate-spin" />
                    <span>{copy.loadingText}</span>
                  </div>
                ) : errorMsg && places.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center gap-2 text-center px-3 text-slate-300 text-sm">
                    <AlertCircle className="w-6 h-6 text-amber-400" />
                    <span>{copy.errorText}</span>
                  </div>
                ) : places.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-center px-3 text-slate-400 text-sm">
                    {copy.emptyText}
                  </div>
                ) : (
                  places.map((place) => {
                    const isSelected = selectedPlace?.id === place.id;
                    return (
                      <button
                        key={place.id}
                        type="button"
                        onClick={() => setSelectedPlace(place)}
                        className={`w-full text-start rounded-xl p-3 border transition-all cursor-pointer space-y-1 ${
                          isSelected
                            ? 'bg-gradient-to-r from-violet-600/35 to-cyan-600/25 border-cyan-400/75 shadow-md'
                            : 'bg-[#0a1642]/75 border-blue-400/20 hover:border-cyan-400/50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display font-bold text-sm text-white leading-snug">
                            {place.name}
                          </h3>
                          {place.rating != null && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 shrink-0 tabular-nums">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                              {place.rating.toFixed(1)}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-300 line-clamp-2">{place.address}</p>
                        {place.typeLabel && (
                          <p className="text-[11px] font-medium text-cyan-300">
                            {place.typeLabel}
                          </p>
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              <MagneticMagicButton
                type="button"
                onClick={() => onNavigate('contact', { serviceName: activeCategory.label })}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-dd-btn text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{copy.ctaFooter}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </MagneticMagicButton>
            </div>
          </div>
        </div>
      </section>
    </RevealSection>
  );
};
