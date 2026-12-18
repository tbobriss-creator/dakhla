import React, { useState, useEffect, useRef, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MapPin,
  Search,
  ExternalLink,
  ArrowRight,
  Compass,
  RotateCcw,
  Loader2,
  AlertCircle,
  Layers,
} from 'lucide-react';
import { Lang, PageId } from '../data/siteData';
import { RevealSection, MagneticMagicButton } from './MagicEffects';

const DAKHLA_CENTER: [number, number] = [23.7082, -15.9367];
const DAKHLA_DEFAULT_ZOOM = 12;
// Bounding box around the Dakhla peninsula & lagoon (left, top, right, bottom)
const DAKHLA_VIEWBOX = '-16.08,23.95,-15.65,23.58';

type MapStyleMode = 'hybrid' | 'satellite' | 'roadmap';

interface MapCategory {
  key: 'hotels' | 'auto' | 'commerces' | 'landmarks';
  label: string;
  query: string;
  fallbackQuery: string;
  pinBg: string;
  pinBorder: string;
}

interface RealPlaceItem {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  googleMapsUrl: string;
  typeLabel?: string | null;
}

interface NominatimResult {
  place_id: number;
  osm_type?: string;
  osm_id?: number;
  lat: string;
  lon: string;
  name?: string;
  display_name: string;
  category?: string;
  class?: string;
  type?: string;
  address?: Record<string, string | undefined>;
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
    resultsCount: (n: number) => string;
    categories: MapCategory[];
  }
> = {
  fr: {
    badge: 'Carte Satellite en Direct · Dakhla',
    titlePre: 'Explorez',
    titleAccent: 'Dakhla en Temps Réel',
    subtitle:
      'Naviguez sur la vraie carte satellite et les rues de Dakhla pour découvrir les hôtels, agences et commerces locaux — sans limite ni clé API.',
    searchPlaceholder: 'Rechercher un lieu ou secteur à Dakhla...',
    searchBtn: 'Chercher',
    resetView: 'Vue Dakhla',
    viewHybrid: 'Satellite + Rues',
    viewRoadmap: 'Plan',
    viewSatellite: 'Satellite',
    loadingText: 'Chargement des lieux à Dakhla...',
    emptyText: 'Aucun résultat trouvé pour cette recherche à Dakhla.',
    errorText: 'Impossible de charger les lieux pour le moment.',
    openInMaps: 'Ouvrir dans Google Maps',
    ctaPlace: 'Digitaliser ce secteur',
    ctaFooter: 'Lancer votre projet à Dakhla',
    resultsCount: (n) => `${n} lieu${n > 1 ? 'x' : ''}`,
    categories: [
      {
        key: 'hotels',
        label: 'Hôtels & Kitesurf',
        query: 'hotel',
        fallbackQuery: 'hotel Dakhla Morocco',
        pinBg: '#0ea5e9',
        pinBorder: '#bae6fd',
      },
      {
        key: 'auto',
        label: 'Location 4x4 & Auto',
        query: 'car rental',
        fallbackQuery: 'location voiture Dakhla Morocco',
        pinBg: '#8b5cf6',
        pinBorder: '#ddd6fe',
      },
      {
        key: 'commerces',
        label: 'Commerces & Cafés',
        query: 'restaurant',
        fallbackQuery: 'cafe restaurant Dakhla Morocco',
        pinBg: '#ec4899',
        pinBorder: '#fbcfe8',
      },
      {
        key: 'landmarks',
        label: 'Sites & Aéroport',
        query: 'airport',
        fallbackQuery: 'Dakhla Morocco',
        pinBg: '#10b981',
        pinBorder: '#a7f3d0',
      },
    ],
  },
  ar: {
    badge: 'خريطة تفاعلية مباشرة · الداخلة',
    titlePre: 'استكشف',
    titleAccent: 'مدينة الداخلة مباشرة',
    subtitle:
      'تصفح الخريطة الحقيقية بالأقمار الصناعية وشوارع الداخلة واكتشف الفنادق ومخيمات الكايت والمحلات المحلية مباشرة وبشكل مجاني بالكامل.',
    searchPlaceholder: 'ابحث عن مكان أو نشاط تجاري في الداخلة...',
    searchBtn: 'بحث',
    resetView: 'نظرة عامة',
    viewHybrid: 'ستالايت + شوارع',
    viewRoadmap: 'خريطة',
    viewSatellite: 'ستالايت',
    loadingText: 'جاري جلب الأماكن الحقيقية في الداخلة...',
    emptyText: 'لم يتم العثور على نتائج لهذا البحث في الداخلة.',
    errorText: 'تعذر تحميل قائمة الأماكن حالياً.',
    openInMaps: 'فتح في Google Maps',
    ctaPlace: 'رقمنة هذا القطاع',
    ctaFooter: 'ابدأ مشروعك في الداخلة',
    resultsCount: (n) => `${n} موقع`,
    categories: [
      {
        key: 'hotels',
        label: 'فنادق وكايت سورف',
        query: 'hotel',
        fallbackQuery: 'hotel Dakhla Morocco',
        pinBg: '#0ea5e9',
        pinBorder: '#bae6fd',
      },
      {
        key: 'auto',
        label: 'كراء السيارات 4x4',
        query: 'car rental',
        fallbackQuery: 'location voiture Dakhla Morocco',
        pinBg: '#8b5cf6',
        pinBorder: '#ddd6fe',
      },
      {
        key: 'commerces',
        label: 'محلات ومقاهي',
        query: 'restaurant',
        fallbackQuery: 'cafe restaurant Dakhla Morocco',
        pinBg: '#ec4899',
        pinBorder: '#fbcfe8',
      },
      {
        key: 'landmarks',
        label: 'معالم ومطار الداخلة',
        query: 'airport',
        fallbackQuery: 'Dakhla Morocco',
        pinBg: '#10b981',
        pinBorder: '#a7f3d0',
      },
    ],
  },
  en: {
    badge: 'Live Satellite Map · Dakhla',
    titlePre: 'Explore',
    titleAccent: 'Dakhla in Real Time',
    subtitle:
      'Pan across Dakhla in real satellite imagery and street maps to explore local hotels, car rentals, cafes, and landmarks — free with no API key required.',
    searchPlaceholder: 'Search a place or business in Dakhla...',
    searchBtn: 'Search',
    resetView: 'Reset View',
    viewHybrid: 'Satellite + Roads',
    viewRoadmap: 'Map',
    viewSatellite: 'Satellite',
    loadingText: 'Loading live places in Dakhla...',
    emptyText: 'No places found for that query in Dakhla.',
    errorText: 'Unable to load place results right now.',
    openInMaps: 'Open in Google Maps',
    ctaPlace: 'Grow in this zone',
    ctaFooter: 'Launch your project in Dakhla',
    resultsCount: (n) => `${n} place${n > 1 ? 's' : ''}`,
    categories: [
      {
        key: 'hotels',
        label: 'Hotels & Kite Camps',
        query: 'hotel',
        fallbackQuery: 'hotel Dakhla Morocco',
        pinBg: '#0ea5e9',
        pinBorder: '#bae6fd',
      },
      {
        key: 'auto',
        label: '4x4 & Car Rentals',
        query: 'car rental',
        fallbackQuery: 'location voiture Dakhla Morocco',
        pinBg: '#8b5cf6',
        pinBorder: '#ddd6fe',
      },
      {
        key: 'commerces',
        label: 'Shops & Cafes',
        query: 'restaurant',
        fallbackQuery: 'cafe restaurant Dakhla Morocco',
        pinBg: '#ec4899',
        pinBorder: '#fbcfe8',
      },
      {
        key: 'landmarks',
        label: 'Landmarks & Airport',
        query: 'airport',
        fallbackQuery: 'Dakhla Morocco',
        pinBg: '#10b981',
        pinBorder: '#a7f3d0',
      },
    ],
  },
};

function formatOsmType(raw?: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.replace(/_/g, ' ').trim();
  if (!cleaned || cleaned === 'yes') return null;
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function mapNominatimResults(items: NominatimResult[]): RealPlaceItem[] {
  const seen = new Set<string>();
  const out: RealPlaceItem[] = [];

  for (const item of items) {
    const lat = Number.parseFloat(item.lat);
    const lng = Number.parseFloat(item.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

    const id = `${item.osm_type ?? 'node'}-${item.osm_id ?? item.place_id}`;
    if (seen.has(id)) continue;
    seen.add(id);

    const parts = item.display_name
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);

    const name = item.name?.trim() || parts[0] || item.display_name;
    const addressParts = parts.filter((p) => p.toLowerCase() !== name.toLowerCase());
    const address = addressParts.slice(0, 3).join(', ') || item.display_name;

    out.push({
      id,
      name,
      address,
      lat,
      lng,
      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
      typeLabel: formatOsmType(item.type || item.category || item.class),
    });
  }

  return out;
}

function createPinIcon(pinBg: string, pinBorder: string, isSelected: boolean): L.DivIcon {
  const size = isSelected ? 34 : 26;
  const inner = isSelected ? 12 : 9;
  const ring = isSelected
    ? `<span style="position:absolute;inset:-6px;border-radius:9999px;border:2px solid ${pinBorder};opacity:0.75;"></span>`
    : '';
  const shadow = isSelected
    ? `0 0 22px ${pinBg}, 0 6px 14px rgba(0,0,0,0.55)`
    : `0 0 12px ${pinBg}aa, 0 3px 8px rgba(0,0,0,0.45)`;

  return L.divIcon({
    className: 'dd-leaflet-pin',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2 + 4)],
    html: `<div style="position:relative;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;border-radius:9999px;background:${pinBg};border:2.5px solid ${pinBorder};box-shadow:${shadow};transition:transform 0.2s ease;">${ring}<span style="width:${inner}px;height:${inner}px;border-radius:9999px;background:#ffffff;"></span></div>`,
  });
}

function buildPopupElement(
  place: RealPlaceItem,
  lang: Lang,
  openInMapsLabel: string,
  ctaPlaceLabel: string,
  onNavigateContact: (placeName: string) => void
): HTMLDivElement {
  const root = document.createElement('div');
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  root.className = 'min-w-[215px] max-w-[260px] text-slate-900 font-sans';

  if (place.typeLabel) {
    const badge = document.createElement('span');
    badge.textContent = place.typeLabel;
    badge.className =
      'inline-block px-2 py-0.5 mb-1.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-semibold uppercase tracking-wide';
    root.appendChild(badge);
  }

  const title = document.createElement('h4');
  title.textContent = place.name;
  title.className = 'text-sm font-bold text-slate-950 leading-snug mb-1';
  root.appendChild(title);

  const addr = document.createElement('p');
  addr.textContent = place.address;
  addr.className = 'text-[11px] text-slate-600 leading-relaxed mb-3';
  root.appendChild(addr);

  const actions = document.createElement('div');
  actions.className = 'flex flex-col gap-1.5';

  const mapsLink = document.createElement('a');
  mapsLink.href = place.googleMapsUrl;
  mapsLink.target = '_blank';
  mapsLink.rel = 'noopener noreferrer';
  mapsLink.textContent = `${openInMapsLabel} ↗`;
  mapsLink.className =
    'inline-flex items-center justify-center w-full px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-semibold transition-colors';
  actions.appendChild(mapsLink);

  const ctaBtn = document.createElement('button');
  ctaBtn.type = 'button';
  ctaBtn.textContent = ctaPlaceLabel;
  ctaBtn.className =
    'inline-flex items-center justify-center w-full px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold transition-colors cursor-pointer';
  ctaBtn.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    onNavigateContact(place.name);
  });
  actions.appendChild(ctaBtn);

  root.appendChild(actions);
  return root;
}

export const DakhlaRealMap: React.FC<{
  lang: Lang;
  onNavigate: (page: PageId, options?: { filter?: string; serviceName?: string }) => void;
}> = ({ lang, onNavigate }) => {
  const copy = MAP_COPY[lang];
  const isRtl = lang === 'ar';

  const [activeCategoryKey, setActiveCategoryKey] = useState<MapCategory['key']>('hotels');
  const [mapMode, setMapMode] = useState<MapStyleMode>('hybrid');
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState<string | null>(null);
  const [places, setPlaces] = useState<RealPlaceItem[]>([]);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseLayersRef = useRef<L.LayerGroup | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markerMapRef = useRef<Map<string, L.Marker>>(new Map());
  const cacheRef = useRef<Map<string, RealPlaceItem[]>>(new Map());

  const activeCategory =
    copy.categories.find((cat) => cat.key === activeCategoryKey) ?? copy.categories[0];

  const handleNavigateContact = useCallback(
    (placeName: string) => {
      onNavigate('contact', { serviceName: placeName });
    },
    [onNavigate]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: DAKHLA_CENTER,
      zoom: DAKHLA_DEFAULT_ZOOM,
      zoomControl: true,
      scrollWheelZoom: true,
      attributionControl: true,
    });

    const baseGroup = L.layerGroup().addTo(map);
    const markersGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    baseLayersRef.current = baseGroup;
    markersLayerRef.current = markersGroup;

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 320);

    const onWindowResize = () => map.invalidateSize();
    window.addEventListener('resize', onWindowResize);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onWindowResize);
      map.remove();
      mapRef.current = null;
      baseLayersRef.current = null;
      markersLayerRef.current = null;
      markerMapRef.current.clear();
    };
  }, []);

  // Switch tile layers when mapMode changes
  useEffect(() => {
    const group = baseLayersRef.current;
    if (!group) return;

    group.clearLayers();

    if (mapMode === 'roadmap') {
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(group);
    } else if (mapMode === 'satellite') {
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          maxZoom: 19,
          attribution: 'Tiles &copy; Esri',
        }
      ).addTo(group);
    } else {
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          maxZoom: 19,
          attribution: 'Tiles &copy; Esri',
        }
      ).addTo(group);
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        {
          maxZoom: 19,
          opacity: 0.9,
        }
      ).addTo(group);
    }
  }, [mapMode]);

  // Fetch real live places from OpenStreetMap Nominatim
  useEffect(() => {
    const controller = new AbortController();
    const isCustomSearch = activeQuery !== null && activeQuery.trim().length > 0;
    const rawTerm = isCustomSearch ? activeQuery.trim() : activeCategory.query;
    const fallbackTerm = isCustomSearch
      ? /dakhla|الداخلة/i.test(rawTerm)
        ? rawTerm
        : `${rawTerm} Dakhla Morocco`
      : activeCategory.fallbackQuery;
    const cacheKey = `${lang}:${rawTerm.toLowerCase()}`;

    const cached = cacheRef.current.get(cacheKey);
    if (cached) {
      setPlaces(cached);
      setSelectedPlaceId(cached[0]?.id ?? null);
      setErrorMsg(null);
      setLoading(false);
      return () => controller.abort();
    }

    const fetchPlaces = async () => {
      setLoading(true);
      setErrorMsg(null);

      try {
        const boundedUrl = new URL('https://nominatim.openstreetmap.org/search');
        boundedUrl.searchParams.set('format', 'jsonv2');
        boundedUrl.searchParams.set('addressdetails', '1');
        boundedUrl.searchParams.set('limit', '10');
        boundedUrl.searchParams.set('viewbox', DAKHLA_VIEWBOX);
        boundedUrl.searchParams.set('bounded', '1');
        boundedUrl.searchParams.set('accept-language', lang);
        boundedUrl.searchParams.set('q', rawTerm);

        const res1 = await fetch(boundedUrl.toString(), { signal: controller.signal });
        if (!res1.ok) throw new Error('Search request failed');
        let data = (await res1.json()) as NominatimResult[];
        let mapped = mapNominatimResults(data);

        // If bounded query returned nothing, retry with Dakhla appended
        if (mapped.length === 0) {
          const fallbackUrl = new URL('https://nominatim.openstreetmap.org/search');
          fallbackUrl.searchParams.set('format', 'jsonv2');
          fallbackUrl.searchParams.set('addressdetails', '1');
          fallbackUrl.searchParams.set('limit', '10');
          fallbackUrl.searchParams.set('accept-language', lang);
          fallbackUrl.searchParams.set('q', fallbackTerm);

          const res2 = await fetch(fallbackUrl.toString(), { signal: controller.signal });
          if (res2.ok) {
            data = (await res2.json()) as NominatimResult[];
            mapped = mapNominatimResults(data);
          }
        }

        if (controller.signal.aborted) return;

        cacheRef.current.set(cacheKey, mapped);
        setPlaces(mapped);
        setSelectedPlaceId(mapped[0]?.id ?? null);
      } catch (err) {
        if ((err as { name?: string })?.name === 'AbortError') return;
        setErrorMsg(copy.errorText);
        setPlaces([]);
        setSelectedPlaceId(null);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchPlaces();

    return () => controller.abort();
  }, [activeCategory, activeQuery, lang, copy.errorText]);

  // Render Leaflet markers and popups whenever places or selection change
  useEffect(() => {
    const group = markersLayerRef.current;
    const map = mapRef.current;
    if (!group || !map) return;

    group.clearLayers();
    markerMapRef.current.clear();

    places.forEach((place) => {
      const isSelected = place.id === selectedPlaceId;
      const marker = L.marker([place.lat, place.lng], {
        icon: createPinIcon(activeCategory.pinBg, activeCategory.pinBorder, isSelected),
        title: place.name,
        zIndexOffset: isSelected ? 500 : 100,
      });

      const popupEl = buildPopupElement(
        place,
        lang,
        copy.openInMaps,
        copy.ctaPlace,
        handleNavigateContact
      );

      marker.bindPopup(popupEl, { maxWidth: 280, closeButton: true });
      marker.on('click', () => {
        setSelectedPlaceId(place.id);
      });

      marker.addTo(group);
      markerMapRef.current.set(place.id, marker);
    });
  }, [
    places,
    selectedPlaceId,
    activeCategory.pinBg,
    activeCategory.pinBorder,
    lang,
    copy.openInMaps,
    copy.ctaPlace,
    handleNavigateContact,
  ]);

  // Fit bounds when new places list finishes loading
  useEffect(() => {
    const map = mapRef.current;
    if (!map || loading || places.length === 0) return;

    if (places.length === 1) {
      map.flyTo([places[0].lat, places[0].lng], 14, { duration: 0.7 });
      return;
    }

    const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng] as [number, number]));
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [46, 46], maxZoom: 14 });
    }
  }, [places, loading]);

  const handleSelectPlace = (place: RealPlaceItem) => {
    setSelectedPlaceId(place.id);
    const map = mapRef.current;
    if (!map) return;
    map.flyTo([place.lat, place.lng], Math.max(map.getZoom(), 15), { duration: 0.65 });
    const marker = markerMapRef.current.get(place.id);
    if (marker) {
      window.setTimeout(() => {
        marker.openPopup();
      }, 280);
    }
  };

  const handleCategoryClick = (key: MapCategory['key']) => {
    setActiveQuery(null);
    setSearchInput('');
    setActiveCategoryKey(key);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) {
      setActiveQuery(null);
      return;
    }
    setActiveQuery(trimmed);
  };

  const handleResetView = () => {
    mapRef.current?.flyTo(DAKHLA_CENTER, DAKHLA_DEFAULT_ZOOM, { duration: 0.7 });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <RevealSection className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-cyan-200 text-xs font-semibold mb-4">
          <Compass className="w-3.5 h-3.5 text-cyan-300" />
          <span>{copy.badge}</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
          {copy.titlePre}{' '}
          <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
            {copy.titleAccent}
          </span>
        </h2>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{copy.subtitle}</p>
      </RevealSection>

      <div className="dd-card-cosmic rounded-3xl p-4 sm:p-6 border border-white/15 shadow-2xl">
        {/* Controls Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {copy.categories.map((cat) => {
              const isActive = activeQuery === null && activeCategoryKey === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleCategoryClick(cat.key)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-white/15 text-white border-cyan-300/60 shadow-lg shadow-cyan-500/15'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: cat.pinBg }}
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search
                className={`w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                  isRtl ? 'right-3' : 'left-3'
                }`}
              />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className={`w-full rounded-xl bg-slate-950/70 border border-white/15 text-xs text-white placeholder:text-slate-400 py-2 focus:outline-none focus:border-cyan-400/70 ${
                  isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'
                }`}
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white text-xs font-semibold transition-all cursor-pointer shrink-0"
            >
              {copy.searchBtn}
            </button>
          </form>
        </div>

        {/* Map View Mode Switcher & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-950/60 border border-white/10">
            <Layers className="w-3.5 h-3.5 text-cyan-300 mx-1.5" />
            {(
              [
                { id: 'hybrid', label: copy.viewHybrid },
                { id: 'satellite', label: copy.viewSatellite },
                { id: 'roadmap', label: copy.viewRoadmap },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setMapMode(mode.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                  mapMode === mode.id
                    ? 'bg-cyan-500/25 text-cyan-100 border border-cyan-400/40'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-semibold text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-300" />
            <span>{copy.resetView}</span>
          </button>
        </div>

        {/* Main Grid: Map + Live Places Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Interactive Free Leaflet Map */}
          <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-white/15 bg-slate-950 min-h-[400px] sm:min-h-[470px]">
            <div
              ref={mapContainerRef}
              dir="ltr"
              className="w-full h-[400px] sm:h-[470px] z-0"
            />
          </div>

          {/* Sidebar Results */}
          <div className="lg:col-span-4 flex flex-col rounded-2xl bg-slate-950/60 border border-white/10 p-3 max-h-[470px]">
            <div className="flex items-center justify-between px-1 pb-2.5 mb-2 border-b border-white/10">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white truncate">
                <MapPin className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <span className="truncate">
                  {activeQuery ? activeQuery : activeCategory.label}
                </span>
              </div>
              {!loading && places.length > 0 && (
                <span className="text-[11px] text-slate-400 shrink-0">
                  {copy.resultsCount(places.length)}
                </span>
              )}
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {loading && (
                <div className="flex flex-col items-center justify-center py-14 text-slate-300 text-xs gap-2.5">
                  <Loader2 className="w-5 h-5 text-cyan-300 animate-spin" />
                  <span>{copy.loadingText}</span>
                </div>
              )}

              {!loading && errorMsg && (
                <div className="flex flex-col items-center justify-center py-12 px-3 text-center text-rose-300 text-xs gap-2">
                  <AlertCircle className="w-5 h-5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {!loading && !errorMsg && places.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 px-3 text-center text-slate-400 text-xs gap-2">
                  <MapPin className="w-5 h-5 text-slate-500" />
                  <span>{copy.emptyText}</span>
                </div>
              )}

              {!loading &&
                !errorMsg &&
                places.map((place) => {
                  const isSelected = place.id === selectedPlaceId;
                  return (
                    <div
                      key={place.id}
                      onClick={() => handleSelectPlace(place)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectPlace(place);
                        }
                      }}
                      className={`w-full text-start rounded-xl p-3 border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-br from-indigo-500/25 to-cyan-500/15 border-cyan-400/50 shadow-lg shadow-cyan-500/10'
                          : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full mt-1 shrink-0"
                          style={{ backgroundColor: activeCategory.pinBg }}
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs sm:text-[13px] font-bold text-white leading-snug line-clamp-1">
                            {place.name}
                          </h4>
                          {place.typeLabel && (
                            <span className="inline-block text-[10px] font-medium text-cyan-300/90 mt-0.5">
                              {place.typeLabel}
                            </span>
                          )}
                          <p className="text-[11px] text-slate-400 leading-relaxed mt-1 line-clamp-2">
                            {place.address}
                          </p>
                          <div className="flex items-center justify-between gap-2 mt-2">
                            <a
                              href={place.googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-[10px] font-semibold text-cyan-300 hover:text-cyan-200"
                            >
                              <span>{copy.openInMaps}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleNavigateContact(place.name);
                              }}
                              className="inline-flex items-center gap-1 text-[10px] font-semibold text-indigo-300 hover:text-white cursor-pointer"
                            >
                              <span>{copy.ctaPlace}</span>
                              <ArrowRight className={`w-3 h-3 ${isRtl ? 'rotate-180' : ''}`} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="pt-3 mt-2 border-t border-white/10">
              <MagneticMagicButton
                onClick={() => onNavigate('contact', { serviceName: 'Dakhla Digital' })}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white text-xs font-bold shadow-lg shadow-indigo-500/25"
              >
                <span>{copy.ctaFooter}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
              </MagneticMagicButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
