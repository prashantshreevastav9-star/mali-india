import React, { useEffect, useMemo, useState } from 'react';
import {
  CloudRain,
  Compass,
  Droplets,
  Leaf,
  Loader2,
  MapPin,
  RefreshCw,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { localizeProduct } from '../i18n/catalogHi';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import type { Product } from '../types';
import { formatINR } from '../utils/format';
import {
  buildWeatherAdvice,
  detectVisitorLocation,
  fetchWeatherForCoords,
  POPULAR_INDIAN_CITIES,
  readCachedWeather,
  reverseLookupCityName,
  searchCitiesOpenMeteo,
  type CityPreset,
  type LiveWeatherSnapshot,
} from '../utils/weather';
import { ProductPhoto } from './ProductPhoto';

interface LiveWeatherCareWidgetProps {
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBookCheckup?: (issue: string) => void;
}

const WIDGET_TEXT: Record<
  Language,
  {
    badge: string;
    title: string;
    gpsBtn: string;
    searchPlaceholder: string;
    feelsLike: string;
    humidity: string;
    rainProb: string;
    wind: string;
    waterLabel: string;
    sunLabel: string;
    compostLabel: string;
    recTitle: string;
    addBtn: string;
    askWeatherBtn: string;
    liveTag: string;
    gpsTag: string;
    cityTag: string;
    loading: string;
  }
> = {
  en: {
    badge: 'Live Local Climate Plant Advisor',
    title: 'Today’s Real-Time Plant Care for Your Location',
    gpsBtn: 'Use Exact GPS',
    searchPlaceholder: 'Search any city (Delhi, Pune, Jaipur...)',
    feelsLike: 'Feels',
    humidity: 'Humidity',
    rainProb: 'Rain Chance',
    wind: 'Wind',
    waterLabel: 'Today’s Watering Rule',
    sunLabel: 'Sunlight & Shelter',
    compostLabel: 'Organic Feeding & Pest Tip',
    recTitle: 'Best Matched for Today’s Climate',
    addBtn: 'Add',
    askWeatherBtn: 'Get Custom Plan (₹99)',
    liveTag: 'Auto-detected live',
    gpsTag: 'GPS locked',
    cityTag: 'Selected city',
    loading: 'Reading live local weather…',
  },
  hi: {
    badge: 'लाइव मौसम व स्थान आधारित पौधा सलाहकार',
    title: 'आपके शहर के आज के लाइव मौसम के अनुसार पौधों की देखभाल',
    gpsBtn: 'सटीक GPS चुनें',
    searchPlaceholder: 'शहर खोजें (इंदौर, दिल्ली, जयपुर, मुंबई...)',
    feelsLike: 'महसूस',
    humidity: 'नमी',
    rainProb: 'बारिश संभावना',
    wind: 'हवा',
    waterLabel: 'आज पानी देने का नियम',
    sunLabel: 'धूप व स्थान सावधानी',
    compostLabel: 'जैविक खाद व सुरक्षा टिप',
    recTitle: 'आज के मौसम के लिए उपयुक्त चयन',
    addBtn: 'जोड़ें',
    askWeatherBtn: 'कस्टम प्लान लें (₹99)',
    liveTag: 'लाइव लोकेशन अपडेटेड',
    gpsTag: 'GPS लोकेशन सक्रिय',
    cityTag: 'चुना गया शहर',
    loading: 'आपके शहर का लाइव मौसम लोड हो रहा है…',
  },
  hinglish: {
    badge: 'Live Location & Mausam Plant Guide',
    title: 'Aapke Shehar Ke Aaj Ke Live Mausam Ke Hisab Se Plant Care',
    gpsBtn: 'Exact GPS Use Karein',
    searchPlaceholder: 'Koi bhi shehar search karein (Indore, Delhi, Pune...)',
    feelsLike: 'Feels',
    humidity: 'Nami (RH)',
    rainProb: 'Barish Chance',
    wind: 'Hawa',
    waterLabel: 'Aaj Paani Dene Ka Niyam',
    sunLabel: 'Dhoop & Chhaon Care',
    compostLabel: 'Asli Khaad & Keede Prevention',
    recTitle: 'Aaj Ke Mausam Ke Liye Best Picks',
    addBtn: 'Add',
    askWeatherBtn: 'Live Advice Lein (₹99)',
    liveTag: 'Live location active',
    gpsTag: 'GPS exact locked',
    cityTag: 'City selected',
    loading: 'Aapki location ka live weather check ho raha hai…',
  },
};

export const LiveWeatherCareWidget: React.FC<LiveWeatherCareWidgetProps> = ({
  onQuickView,
  onAddToCart,
  onBookCheckup,
}) => {
  const { lang } = useLanguage();
  const t = WIDGET_TEXT[lang];

  const [weather, setWeather] = useState<LiveWeatherSnapshot | null>(() => readCachedWeather());
  const [loading, setLoading] = useState<boolean>(!readCachedWeather());
  const [gpsLoading, setGpsLoading] = useState(false);
  const [cityQuery, setCityQuery] = useState('');
  const [searchResults, setSearchResults] = useState<CityPreset[]>([]);
  const [searching, setSearching] = useState(false);

  const loadForLocation = async (loc: CityPreset, source: LiveWeatherSnapshot['source']) => {
    setLoading(true);
    try {
      const snap = await fetchWeatherForCoords(loc, source);
      setWeather(snap);
    } catch {
      // Fall back to cached or safe mild snapshot if offline
      if (!weather) {
        setWeather({
          city: loc.city,
          region: loc.region,
          country: loc.country,
          latitude: loc.latitude,
          longitude: loc.longitude,
          source: 'fallback',
          tempC: 24,
          feelsLikeC: 24,
          humidity: 52,
          windKmh: 9,
          precipMm: 0,
          weatherCode: 1,
          tempMaxC: 28,
          tempMinC: 16,
          rainProbPct: 5,
          updatedAtIso: new Date().toISOString(),
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const cached = readCachedWeather();
    if (cached) {
      setWeather(cached);
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      const detected = await detectVisitorLocation();
      if (cancelled) return;
      await loadForLocation(detected.location, detected.source);
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const cleaned = cityQuery.trim();
    if (cleaned.length < 2) {
      setSearchResults([]);
      return;
    }
    const timer = window.setTimeout(async () => {
      setSearching(true);
      try {
        const list = await searchCitiesOpenMeteo(cleaned);
        setSearchResults(list);
      } catch {
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 320);
    return () => window.clearTimeout(timer);
  }, [cityQuery]);

  const handleUseGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) return;
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const loc = await reverseLookupCityName(pos.coords.latitude, pos.coords.longitude);
          await loadForLocation(loc, 'gps');
        } finally {
          setGpsLoading(false);
        }
      },
      () => {
        setGpsLoading(false);
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const handleRefreshIp = async () => {
    setLoading(true);
    const detected = await detectVisitorLocation();
    await loadForLocation(detected.location, detected.source);
  };

  const advice = useMemo(() => {
    if (!weather) return null;
    return buildWeatherAdvice(weather, lang);
  }, [weather, lang]);

  const matchedProducts = useMemo(() => {
    if (!advice) return [];
    return advice.recommendedIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [advice]);

  const sourceLabel =
    weather?.source === 'gps'
      ? t.gpsTag
      : weather?.source === 'city'
        ? t.cityTag
        : t.liveTag;

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#DCD6C8] bg-[#FFFDF8] p-5 sm:p-8 shadow-xs">
          {/* Top Header & Location Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#DCD6C8] pb-5 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0C472D]/25 bg-[#EDEAE0]/80 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0C472D]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#DF9D26]" />
                <span>{t.badge}</span>
              </div>
              <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl font-medium text-[#0C472D]">
                {t.title}
              </h2>
            </div>

            {/* City Search + GPS Button */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#4A5951]"
                  strokeWidth={1.6}
                />
                <input
                  type="text"
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-full border border-[#DCD6C8] bg-[#F7F5EE] py-2 pr-8 pl-8 text-xs text-[#1C2621] placeholder:text-[#4A5951]/70 focus:border-[#0C472D] focus:outline-none"
                />
                {searching && (
                  <Loader2 className="absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 animate-spin text-[#0C472D]" />
                )}

                {searchResults.length > 0 && (
                  <div className="absolute right-0 left-0 z-20 mt-1.5 overflow-hidden rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] shadow-lg">
                    {searchResults.map((c) => (
                      <button
                        key={`${c.city}-${c.latitude}`}
                        type="button"
                        onClick={() => {
                          setCityQuery('');
                          setSearchResults([]);
                          loadForLocation(c, 'city');
                        }}
                        className="flex w-full items-center justify-between px-3.5 py-2 text-left text-xs text-[#1C2621] hover:bg-[#EDEAE0]/70"
                      >
                        <span className="font-medium text-[#0C472D]">{c.city}</span>
                        <span className="truncate pl-2 text-[10.5px] text-[#4A5951]">
                          {[c.region, c.country].filter(Boolean).join(', ')}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleUseGps}
                disabled={gpsLoading}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#0C472D]/35 bg-[#EDEAE0]/60 px-3.5 py-2 text-xs font-semibold text-[#0C472D] transition-colors hover:bg-[#0C472D] hover:text-[#F7F5EE] disabled:opacity-60"
              >
                {gpsLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Compass className="h-3.5 w-3.5 text-[#A84A2D]" strokeWidth={1.6} />
                )}
                <span>{t.gpsBtn}</span>
              </button>
            </div>
          </div>

          {/* Quick Indian City Selector Pills */}
          <div className="mt-3.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {POPULAR_INDIAN_CITIES.slice(0, 7).map((preset) => {
              const isSelected =
                weather?.city.toLowerCase() === preset.city.toLowerCase();
              return (
                <button
                  key={preset.city}
                  type="button"
                  onClick={() => loadForLocation(preset, 'city')}
                  className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                    isSelected
                      ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                      : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D]'
                  }`}
                >
                  {preset.city}
                </button>
              );
            })}
          </div>

          {/* Main Live Telemetry + Advisory Split */}
          {loading && !weather ? (
            <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] py-12 text-xs font-medium text-[#4A5951]">
              <Loader2 className="h-4 w-4 animate-spin text-[#0C472D]" />
              <span>{t.loading}</span>
            </div>
          ) : (
            weather &&
            advice && (
              <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
                {/* Left Telemetry Column */}
                <div className="lg:col-span-4 rounded-2xl border border-[#0C472D]/15 bg-[#0C472D] p-5 text-[#F7F5EE] flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#DF9D26]">
                          <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                          <span>{sourceLabel}</span>
                        </div>
                        <h3 className="mt-1 font-serif text-2xl font-semibold leading-tight text-[#F7F5EE]">
                          {weather.city}
                        </h3>
                        <p className="text-[11.5px] text-[#EDEAE0]/80">
                          {[weather.region, weather.country].filter(Boolean).join(', ')}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleRefreshIp}
                        aria-label="Refresh local weather"
                        className="rounded-full border border-[#F7F5EE]/20 bg-[#F7F5EE]/10 p-2 text-[#EDEAE0] hover:bg-[#F7F5EE]/20"
                      >
                        <RefreshCw
                          className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
                          strokeWidth={1.6}
                        />
                      </button>
                    </div>

                    <div className="mt-4 flex items-baseline gap-3">
                      <span className="font-serif text-5xl font-semibold tracking-tight">
                        {weather.tempC}°C
                      </span>
                      <div className="text-xs text-[#EDEAE0]/85">
                        <p className="font-semibold text-[#DF9D26]">{advice.skyLabel}</p>
                        <p>
                          {t.feelsLike} {weather.feelsLikeC}°C • {weather.tempMinC}°/{weather.tempMaxC}°
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#F7F5EE]/15 pt-3 text-center">
                      <div className="rounded-xl bg-[#F7F5EE]/8 px-2 py-2">
                        <Droplets className="mx-auto h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                        <p className="mt-1 text-xs font-semibold">{weather.humidity}%</p>
                        <p className="text-[9.5px] text-[#EDEAE0]/75">{t.humidity}</p>
                      </div>
                      <div className="rounded-xl bg-[#F7F5EE]/8 px-2 py-2">
                        <CloudRain className="mx-auto h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                        <p className="mt-1 text-xs font-semibold">{weather.rainProbPct}%</p>
                        <p className="text-[9.5px] text-[#EDEAE0]/75">{t.rainProb}</p>
                      </div>
                      <div className="rounded-xl bg-[#F7F5EE]/8 px-2 py-2">
                        <Wind className="mx-auto h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                        <p className="mt-1 text-xs font-semibold">{weather.windKmh} km/h</p>
                        <p className="text-[9.5px] text-[#EDEAE0]/75">{t.wind}</p>
                      </div>
                    </div>
                  </div>

                  {onBookCheckup && (
                    <button
                      type="button"
                      onClick={() =>
                        onBookCheckup(
                          `Local weather help (${weather.city}: ${weather.tempC}°C, ${weather.humidity}% RH — ${advice.seasonBadge})`
                        )
                      }
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#DF9D26] px-4 py-2.5 text-xs font-semibold text-[#1C2621] transition-colors hover:bg-[#e5aa3e]"
                    >
                      <Thermometer className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>{t.askWeatherBtn}</span>
                    </button>
                  )}
                </div>

                {/* Right Actionable Botanical Advisory + Recommended Plants */}
                <div className="lg:col-span-8 flex flex-col justify-between gap-4">
                  <div className="rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-4 sm:p-5">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A84A2D]/30 bg-[#EDEAE0] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                      <Sparkles className="h-3 w-3" strokeWidth={1.6} />
                      <span>{advice.seasonBadge}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#0C472D]">
                      {advice.headline}
                    </h3>

                    <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] p-3">
                        <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#0C472D]">
                          <Droplets className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                          {t.waterLabel}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4A5951]">
                          {advice.wateringRule}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] p-3">
                        <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                          <Sun className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                          {t.sunLabel}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4A5951]">
                          {advice.sunlightRule}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] p-3">
                        <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#0C472D]">
                          <Leaf className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                          {t.compostLabel}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4A5951]">
                          {advice.organicCareTip}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Matched Weather Products */}
                  <div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A5951]">
                      {t.recTitle} ({weather.city})
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {matchedProducts.map((item) => {
                        const view = localizeProduct(item, lang);
                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-2.5 transition-colors hover:border-[#0C472D]/50"
                          >
                            <button
                              type="button"
                              onClick={() => onQuickView(item)}
                              className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                            >
                              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#DCD6C8] bg-[#EDEAE0]">
                                <ProductPhoto
                                  productId={item.id}
                                  alt={view.displayName}
                                  fallbackIllustration={item.illustration}
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="truncate font-serif text-sm font-semibold text-[#0C472D]">
                                  {view.displayName}
                                </p>
                                <p className="text-xs font-semibold text-[#A84A2D]">
                                  {formatINR(item.price)}
                                </p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => onAddToCart(item)}
                              aria-label={`${t.addBtn} ${view.displayName}`}
                              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0C472D] px-2.5 py-1.5 text-[11px] font-medium text-[#F7F5EE] hover:bg-[#083521]"
                            >
                              <ShoppingBag className="h-3 w-3 text-[#DF9D26]" strokeWidth={1.6} />
                              <span>{t.addBtn}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
