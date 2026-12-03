import type { Language } from '../i18n/LanguageContext';

export interface CityPreset {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
}

export const POPULAR_INDIAN_CITIES: CityPreset[] = [
  { city: 'Indore', region: 'Madhya Pradesh', country: 'India', latitude: 22.7196, longitude: 75.8577 },
  { city: 'New Delhi', region: 'Delhi NCR', country: 'India', latitude: 28.6139, longitude: 77.209 },
  { city: 'Mumbai', region: 'Maharashtra', country: 'India', latitude: 19.076, longitude: 72.8777 },
  { city: 'Bengaluru', region: 'Karnataka', country: 'India', latitude: 12.9716, longitude: 77.5946 },
  { city: 'Pune', region: 'Maharashtra', country: 'India', latitude: 18.5204, longitude: 73.8567 },
  { city: 'Jaipur', region: 'Rajasthan', country: 'India', latitude: 26.9124, longitude: 75.7873 },
  { city: 'Ahmedabad', region: 'Gujarat', country: 'India', latitude: 23.0225, longitude: 72.5714 },
  { city: 'Hyderabad', region: 'Telangana', country: 'India', latitude: 17.385, longitude: 78.4867 },
  { city: 'Lucknow', region: 'Uttar Pradesh', country: 'India', latitude: 26.8467, longitude: 80.9462 },
  { city: 'Kolkata', region: 'West Bengal', country: 'India', latitude: 22.5726, longitude: 88.3639 },
  { city: 'Bhopal', region: 'Madhya Pradesh', country: 'India', latitude: 23.2599, longitude: 77.4126 },
  { city: 'Chennai', region: 'Tamil Nadu', country: 'India', latitude: 13.0827, longitude: 80.2707 },
];

export interface LiveWeatherSnapshot {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
  source: 'ip' | 'gps' | 'city' | 'fallback';
  tempC: number;
  feelsLikeC: number;
  humidity: number;
  windKmh: number;
  precipMm: number;
  weatherCode: number;
  tempMaxC: number;
  tempMinC: number;
  rainProbPct: number;
  updatedAtIso: string;
}

export type WeatherAdvisoryMode =
  | 'heatwave'
  | 'warm-dry'
  | 'rain-humid'
  | 'winter-chill'
  | 'cool-pleasant'
  | 'sunny-balanced';

export interface WeatherPlantAdvice {
  mode: WeatherAdvisoryMode;
  skyLabel: string;
  seasonBadge: string;
  headline: string;
  wateringRule: string;
  sunlightRule: string;
  organicCareTip: string;
  recommendedIds: [string, string, string];
}

const WEATHER_CACHE_KEY = 'mali_india_live_weather_v2';
const CACHE_TTL_MS = 15 * 60 * 1000;

export function readCachedWeather(): LiveWeatherSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(WEATHER_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LiveWeatherSnapshot;
    if (!parsed.updatedAtIso || typeof parsed.tempC !== 'number') return null;
    const age = Date.now() - new Date(parsed.updatedAtIso).getTime();
    if (age > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeCachedWeather(data: LiveWeatherSnapshot): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage limits
  }
}

export async function fetchWeatherForCoords(
  location: CityPreset,
  source: LiveWeatherSnapshot['source']
): Promise<LiveWeatherSnapshot> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude.toFixed(4)}` +
    `&longitude=${location.longitude.toFixed(4)}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m` +
    `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('Weather API unavailable');
  const json = await res.json();

  const cur = json.current ?? {};
  const daily = json.daily ?? {};

  const snapshot: LiveWeatherSnapshot = {
    city: location.city,
    region: location.region,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude,
    source,
    tempC: Math.round(Number(cur.temperature_2m ?? 26)),
    feelsLikeC: Math.round(Number(cur.apparent_temperature ?? cur.temperature_2m ?? 26)),
    humidity: Math.round(Number(cur.relative_humidity_2m ?? 50)),
    windKmh: Math.round(Number(cur.wind_speed_10m ?? 8)),
    precipMm: Number(cur.precipitation ?? 0),
    weatherCode: Number(cur.weather_code ?? 0),
    tempMaxC: Math.round(Number(daily.temperature_2m_max?.[0] ?? (cur.temperature_2m ?? 28) + 4)),
    tempMinC: Math.round(Number(daily.temperature_2m_min?.[0] ?? (cur.temperature_2m ?? 20) - 4)),
    rainProbPct: Math.round(Number(daily.precipitation_probability_max?.[0] ?? 5)),
    updatedAtIso: new Date().toISOString(),
  };

  writeCachedWeather(snapshot);
  return snapshot;
}

export async function detectVisitorLocation(): Promise<{
  location: CityPreset;
  source: LiveWeatherSnapshot['source'];
}> {
  try {
    const res = await fetch('https://get.geojs.io/v1/ip/geo.json');
    if (res.ok) {
      const data = await res.json();
      const lat = Number(data.latitude);
      const lon = Number(data.longitude);
      if (Number.isFinite(lat) && Number.isFinite(lon)) {
        return {
          location: {
            city: data.city || 'Indore',
            region: data.region || 'Madhya Pradesh',
            country: data.country || 'India',
            latitude: lat,
            longitude: lon,
          },
          source: 'ip',
        };
      }
    }
  } catch {
    // Graceful fallback to Indore
  }
  return {
    location: POPULAR_INDIAN_CITIES[0],
    source: 'fallback',
  };
}

export async function searchCitiesOpenMeteo(query: string): Promise<CityPreset[]> {
  const cleaned = query.trim();
  if (cleaned.length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    cleaned
  )}&count=6&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const json = await res.json();
  const results = Array.isArray(json.results) ? json.results : [];
  return results.map(
    (r: {
      name?: string;
      admin1?: string;
      country?: string;
      latitude: number;
      longitude: number;
    }) => ({
      city: r.name ?? cleaned,
      region: r.admin1 ?? '',
      country: r.country ?? '',
      latitude: r.latitude,
      longitude: r.longitude,
    })
  );
}

export async function reverseLookupCityName(
  latitude: number,
  longitude: number
): Promise<CityPreset> {
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude.toFixed(
      4
    )}&longitude=${longitude.toFixed(4)}&localityLanguage=en`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      const city = data.city || data.locality || 'Your GPS Area';
      const region = data.principalSubdivision || '';
      const country = data.countryName || 'India';
      return { city, region, country, latitude, longitude };
    }
  } catch {
    // Ignore reverse lookup failure
  }
  return {
    city: 'Your GPS Location',
    region: '',
    country: '',
    latitude,
    longitude,
  };
}

export function describeWeatherCode(code: number, lang: Language): string {
  const isClear = code <= 1;
  const isPartly = code === 2 || code === 3;
  const isFog = code === 45 || code === 48;
  const isRain = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  const isStorm = code >= 95;

  if (lang === 'hi') {
    if (isStorm) return 'गरज-चमक व बारिश';
    if (isRain) return 'बारिश / फुहारें';
    if (isFog) return 'सुबह कोहरा / धुंध';
    if (isPartly) return 'हल्के बादल';
    if (isClear) return 'साफ मौसम / धूप';
    return 'सुहावना मौसम';
  }
  if (lang === 'hinglish') {
    if (isStorm) return 'Tez Barish & Bijli';
    if (isRain) return 'Barish / Rimjhim';
    if (isFog) return 'Subah Kohra / Mist';
    if (isPartly) return 'Halke Badal';
    if (isClear) return 'Saaf Dhoop';
    return 'Suhavna Mausam';
  }
  if (isStorm) return 'Thunderstorm & Rain';
  if (isRain) return 'Rain / Light Showers';
  if (isFog) return 'Morning Fog / Mist';
  if (isPartly) return 'Partly Cloudy';
  if (isClear) return 'Clear & Sunny';
  return 'Mild Breezy Sky';
}

export function buildWeatherAdvice(
  w: LiveWeatherSnapshot,
  lang: Language
): WeatherPlantAdvice {
  const skyLabel = describeWeatherCode(w.weatherCode, lang);
  const isRainyCode =
    (w.weatherCode >= 51 && w.weatherCode <= 67) ||
    (w.weatherCode >= 80 && w.weatherCode <= 99);

  let mode: WeatherAdvisoryMode = 'sunny-balanced';
  if (w.tempC >= 35) {
    mode = 'heatwave';
  } else if (w.precipMm > 0.2 || w.rainProbPct >= 55 || w.humidity >= 76 || isRainyCode) {
    mode = 'rain-humid';
  } else if (w.tempC <= 16) {
    mode = 'winter-chill';
  } else if (w.tempC >= 29 && w.humidity < 45) {
    mode = 'warm-dry';
  } else if (w.tempC <= 23) {
    mode = 'cool-pleasant';
  }

  const city = w.city;

  if (mode === 'heatwave') {
    if (lang === 'hi') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'गर्मी व लू अलर्ट',
        headline: `${city} में तेज गर्मी (${w.tempC}°C) — पौधों को छाया और ठंडक दें`,
        wateringRule: 'सुबह 6–8 बजे जड़ों में गहरा पानी दें और शाम 6 बजे पत्तियों पर हल्का स्प्रे करें; दोपहर में कभी पानी न डालें।',
        sunlightRule: 'तुलसी, मोगरा और गुलाब को दोपहर 12–4 बजे की सीधी लू से बचाने हेतु 50% ग्रीन नेट या बरामदे में रखें।',
        organicCareTip: 'तेज धूप में सूखने से बचाने हेतु गमले की ऊपरी मिट्टी पर कोकोपीट/सूखे पत्तों की 1 इंच मल्चिंग करें और गोबर वर्मीकम्पोस्ट शाम को ही दें।',
        recommendedIds: ['vermicompost-neem-blend', 'aloe-vera-ghritkumari', 'bougainvillea-rani-pink'],
      };
    }
    if (lang === 'hinglish') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'Garmi & Loo Alert',
        headline: `${city} me tez garmi (${w.tempC}°C) — paudhon ko thandak aur shade chahiye`,
        wateringRule: 'Subah 6–8 AM mitti me deep watering karein aur shaam 6 PM ke baad light misting — dopahar ki dhoop me bilkul paani na daalein.',
        sunlightRule: 'Tulsi, Gulab aur Mogra ko 12–4 PM ki tez loo se bachane ke liye green shade-net ya balcony edge par shift karein.',
        organicCareTip: 'Top soil par 1 inch sukhe patte / coco-peat mulch bichhayein aur Verimcompost sirf shaam ke thande time hi dein.',
        recommendedIds: ['vermicompost-neem-blend', 'aloe-vera-ghritkumari', 'bougainvillea-rani-pink'],
      };
    }
    return {
      mode,
      skyLabel,
      seasonBadge: 'Heat & High-Sun Alert',
      headline: `Strong heat in ${city} (${w.tempC}°C) — shield roots from midday stress`,
      wateringRule:
        'Water deeply between 6:00–8:00 AM and mist foliage lightly after 6:00 PM. Avoid watering scorched soil at noon.',
      sunlightRule:
        'Shift Holy Basil, Roses, and Jasmine away from harsh 12–4 PM western glare under partial balcony shade.',
      organicCareTip:
        'Cover topsoil with 1 inch of coconut coir or dry leaf mulch to cut evaporation and feed organic vermicompost only in the evening.',
      recommendedIds: ['vermicompost-neem-blend', 'aloe-vera-ghritkumari', 'bougainvillea-rani-pink'],
    };
  }

  if (mode === 'rain-humid') {
    if (lang === 'hi') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'नमी व बारिश सुरक्षा',
        headline: `${city} में उच्च नमी (${w.humidity}%) / बारिश — ओवरवाटरिंग और फंगस से बचाएं`,
        wateringRule: 'आज अतिरिक्त पानी रोकें! गमले की ऊपरी 2 इंच मिट्टी सूखी लगने पर ही पानी दें और ट्रे का जमा पानी तुरंत खाली करें।',
        sunlightRule: 'सभी गमलों को थोड़ा खुला हवादार रखें ताकि गीली पत्तियों के बीच सफेद मिलीबग और रूट रॉट न फैले।',
        organicCareTip: 'शाम के समय प्रति 1 लीटर पानी में 3 मिली शुद्ध कोल्ड-प्रेस्ड नीम ऑयल स्प्रे करें और मिट्टी में मुट्ठी नीम खली मिलाएं।',
        recommendedIds: ['cold-pressed-neem-oil', 'vermicompost-neem-blend', 'blue-aparajita'],
      };
    }
    if (lang === 'hinglish') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'High Humidity / Rain Watch',
        headline: `${city} me high humidity (${w.humidity}%) hai — aaj root rot aur fungus se bachav zaroori hai`,
        wateringRule: 'Aaj paani tabhi dein jab upar ki 2 inch mitti sookhi lage! Gamle ki bottom plate ka jama paani turant hata dein.',
        sunlightRule: 'Paudhon ke beech thodi hawa chalne ki jagah rakhein taaki geeli pattiyon par safed mealybug ya fungus na phel sake.',
        organicCareTip: 'Shaam 6 baje ke baad 3 ml pure Cold-Pressed Neem Oil (1 L paani me) spray karein aur jadon me thodi Neem Khali dein.',
        recommendedIds: ['cold-pressed-neem-oil', 'vermicompost-neem-blend', 'blue-aparajita'],
      };
    }
    return {
      mode,
      skyLabel,
      seasonBadge: 'Humidity & Fungal Watch',
      headline: `High humidity in ${city} (${w.humidity}%) — guard pots against root rot & pests`,
      wateringRule:
        'Skip routine watering today unless the top 2 inches feel dry. Empty stagnant water from pot drip trays immediately.',
      sunlightRule:
        'Space containers slightly apart for healthy airflow so damp stems do not invite white mealybugs or powdery mildew.',
      organicCareTip:
        'Mist 3 ml cold-pressed neem oil per litre after sunset once every 10–14 days and keep neem cake mixed into topsoil.',
      recommendedIds: ['cold-pressed-neem-oil', 'vermicompost-neem-blend', 'blue-aparajita'],
    };
  }

  if (mode === 'winter-chill') {
    if (lang === 'hi') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'सर्दी व ओस सुरक्षा',
        headline: `${city} में ठंड (${w.tempC}°C) — तुलसी व इनडोर पौधों के लिए विंटर केयर`,
        wateringRule: 'पानी देने की मात्रा 40–50% कम करें और सिर्फ सुबह 9–11 बजे गुनगुनी धूप आने पर ही ताजा (गैर-ठंडा) पानी दें।',
        sunlightRule: 'तुलसी और अडेनियम को रात की ठंडी ओस/कोहरे से बचाने हेतु सूर्यास्त के बाद हल्के सूती कपड़े से ढकें या अंदर खिसकाएं।',
        organicCareTip: 'सर्दियों में भारी खाद रोकें; हल्की गुड़ाई करके 10–15 दिन में थोड़ा वर्मीकम्पोस्ट दें और पत्तियों की धूल पोंछते रहें।',
        recommendedIds: ['rama-tulsi', 'lucky-bamboo-glass-bowl', 'petunia-winter-mix'],
      };
    }
    if (lang === 'hinglish') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'Winter & Kohra Care',
        headline: `${city} me thand badhi hai (${w.tempC}°C) — Tulsi aur indoor plants ko thande paani se bachayein`,
        wateringRule: 'Sardi me paani aadha (40–50% kam) kar dein aur sirf subah 9–11 AM dhoop aane par room-temp paani dein.',
        sunlightRule: 'Tulsi ji par raat ko patla cotton malmal kapda daalein aur Lucky Bamboo ko thandi khidki ki hawa se door rakhein.',
        organicCareTip: 'Pattiyon ki dhool gile kapde se pohnchein taaki kam dhoop bhi mil sake, aur mahine me sirf ek baar halka vermicompost dein.',
        recommendedIds: ['rama-tulsi', 'lucky-bamboo-glass-bowl', 'petunia-winter-mix'],
      };
    }
    return {
      mode,
      skyLabel,
      seasonBadge: 'Winter & Chill Protection',
      headline: `Crisp chill in ${city} (${w.tempC}°C) — protect Holy Basil and reduce watering`,
      wateringRule:
        'Cut watering frequency by 40–50% and water only during gentle 9:00–11:00 AM sunshine using room-temperature water.',
      sunlightRule:
        'Move indoor specimens away from cold window drafts at night and drape breathable muslin lightly over Holy Basil after dusk.',
      organicCareTip:
        'Wipe leaf dust with a soft damp cloth so gentle winter sunlight absorbs cleanly; feed lighter compost portions every 30 days.',
      recommendedIds: ['rama-tulsi', 'lucky-bamboo-glass-bowl', 'petunia-winter-mix'],
    };
  }

  if (mode === 'warm-dry') {
    if (lang === 'hi') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'शुष्क मौसम व फूल बूस्ट',
        headline: `${city} में शुष्क व साफ मौसम (${w.tempC}°C, ${w.humidity}% नमी) — नमी बनाए रखें`,
        wateringRule: 'सुबह पानी देने के साथ इनडोर पौधों (पीस लिली, फर्न, लकी बैंबू) के पास पानी भरे कंकड़ वाली ट्रे रखें।',
        sunlightRule: 'गुलाब, गुड़हल और मोगरा को सुबह की 4–5 घंटे की धूप दें—यह मौसम नई कलियों के लिए बेहतरीन है।',
        organicCareTip: 'अधिक कलियां पाने के लिए हर 15 दिन में 2 चम्मच ऑर्गेनिक रोज़ व गुड़हल बूस्टर (केला छिलका व सरसों खली) डालें।',
        recommendedIds: ['rose-gudhal-booster', 'motia-mogra', 'peace-lily-spathiphyllum'],
      };
    }
    if (lang === 'hinglish') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'Dry Air & Bloom Season',
        headline: `${city} me dry hawa hai (${w.tempC}°C, ${w.humidity}% RH) — indoor nami aur flowering booster ka best time`,
        wateringRule: 'Subah mitti check karke paani dein aur indoor plants (Lucky Bamboo, Peace Lily) ke paas kankad wali paani ki tray rakhein.',
        sunlightRule: 'Gulab, Gudhal aur Mogra ko subah ki 4–5 ghante dhoop dein — is mausam me kaliyan tezi se aati hain.',
        organicCareTip: 'Har 15 din me gudai karke 2 chammach Organic Rose & Gudhal Booster dein — bina chemical ke bhar-bhar ke phool khilenge!',
        recommendedIds: ['rose-gudhal-booster', 'motia-mogra', 'peace-lily-spathiphyllum'],
      };
    }
    return {
      mode,
      skyLabel,
      seasonBadge: 'Dry Breeze & Bloom Boost',
      headline: `Warm dry air in ${city} (${w.tempC}°C, ${w.humidity}% RH) — boost soil hydration & flower buds`,
      wateringRule:
        'Check top 1.5 inches every morning and group indoor foliage like Peace Lily & Bamboo above a clean pebble water tray.',
      sunlightRule:
        'Give Jasmine, Roses, and Hibiscus 4–5 hours of bright morning sunlight—clear dry light drives active flowering.',
      organicCareTip:
        'Work 2 tablespoons of natural Banana-Peel & Mustard-Cake Flowering Booster into pot rims every 15 days for abundant buds.',
      recommendedIds: ['rose-gudhal-booster', 'motia-mogra', 'peace-lily-spathiphyllum'],
    };
  }

  if (mode === 'cool-pleasant') {
    if (lang === 'hi') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'सुहावना ग्रोथ मौसम',
        headline: `${city} में संतुलित सुहावना मौसम (${w.tempC}°C) — नई कटिंग, बीज व रिपॉटिंग का श्रेष्ठ समय`,
        wateringRule: 'सुबह 8–10 बजे संतुलित पानी दें; जड़ों के पास हवा जाने के लिए सप्ताह में 1 बार हल्की गुड़ाई करें।',
        sunlightRule: 'बालकनी माइक्रोग्रीन्स (मेथी, मूली, राई) और रसोई हर्ब्स को उजली खिड़की पर रखें—7 दिन में ताजी फसल तैयार होगी।',
        organicCareTip: 'गमलों की जड़ें मजबूत करने के लिए वर्मीकम्पोस्ट + नीम खली की टॉप-ड्रेसिंग करने का यह आदर्श समय है।',
        recommendedIds: ['microgreens-starter-kit', 'meethi-neem-kadi-patta', 'desi-pink-gulab'],
      };
    }
    if (lang === 'hinglish') {
      return {
        mode,
        skyLabel,
        seasonBadge: 'Ideal Planting Mausam',
        headline: `${city} me badhiya balanced mausam (${w.tempC}°C) — naye paudhe, seeds aur repotting ka best time`,
        wateringRule: 'Subah 8–10 AM balanced paani dein aur hafte me ek baar halka gudai karein taaki jadon ko hawa mile.',
        sunlightRule: 'Balcony Microgreens (Methi, Rai, Mooli) aur Kadi Patta ko bright dhoop wali jagah par rakhein — 7 din me fresh harvest!',
        organicCareTip: 'Nayi pattiyan nikalne ke liye aaj 100g pure Vermicompost & Neem Khali blend mitti ke upar milaana best rahega.',
        recommendedIds: ['microgreens-starter-kit', 'meethi-neem-kadi-patta', 'desi-pink-gulab'],
      };
    }
    return {
      mode,
      skyLabel,
      seasonBadge: 'Optimal Planting Window',
      headline: `Pleasant conditions in ${city} (${w.tempC}°C) — ideal week for repotting, seeds & lush growth`,
      wateringRule:
        'Water evenly around 8:00–10:00 AM and loosen top pot soil lightly once weekly so roots breathe easily.',
      sunlightRule:
        'Place Kitchen Herbs, Microgreens trays, and Roses in bright morning exposure—mild warmth accelerates crisp new shoots.',
      organicCareTip:
        'Ideal day to top-dress balcony pots with Pure Vermicompost & Neem Cake or sow heirloom microgreens for 7-day harvest.',
      recommendedIds: ['microgreens-starter-kit', 'meethi-neem-kadi-patta', 'desi-pink-gulab'],
    };
  }

  // sunny-balanced (24-34C balanced)
  if (lang === 'hi') {
    return {
      mode,
      skyLabel,
      seasonBadge: 'ताज़ा व संतुलित धूप',
      headline: `${city} में संतुलित मौसम (${w.tempC}°C, ${w.humidity}% नमी) — दैनिक पौधा दिनचर्या`,
      wateringRule: 'गमलों के सूखने पर ही सुबह नियमित पानी दें; हर पौधे के लिए एक जैसा पानी का नियम न अपनाएं।',
      sunlightRule: 'फूल व रसोई के पौधे सुबह की 4–6 घंटे की धूप में रखें; इनडोर पौधे उजली परोक्ष रोशनी में चमकते रहेंगे।',
      organicCareTip: 'हर 20 दिन में 2 मुट्ठी शुद्ध वर्मीकम्पोस्ट + नीम खली दें और बिना रसायन के 15-दिन की नीम सुरक्षा बनाए रखें।',
      recommendedIds: ['rama-tulsi', 'vermicompost-neem-blend', 'meethi-neem-kadi-patta'],
    };
  }
  if (lang === 'hinglish') {
    return {
      mode,
      skyLabel,
      seasonBadge: 'Balanced Garden Day',
      headline: `${city} me fresh balanced mausam (${w.tempC}°C, ${w.humidity}% RH) — healthy routine ka sahi din`,
      wateringRule: 'Top 1.5 inch mitti touch karke check karein, sookhi ho tabhi subah paani dein — andaze se roz geela na karein.',
      sunlightRule: 'Phoolon aur kitchen herbs ko subah 4–6 ghante dhoop dein; Money Plant / Snake Plant ko bright indoor light me rakhein.',
      organicCareTip: 'Har 20 din me 1–2 mutthi Asli Vermicompost + Neem Khali top-dress karein aur mahine me do baar shaam ko Neem spray karein.',
      recommendedIds: ['rama-tulsi', 'vermicompost-neem-blend', 'meethi-neem-kadi-patta'],
    };
  }
  return {
    mode,
    skyLabel,
    seasonBadge: 'Balanced Growing Day',
    headline: `Healthy mild daylight in ${city} (${w.tempC}°C, ${w.humidity}% RH) — ideal garden routine`,
    wateringRule:
      'Test the top 1.5 inches with your fingertip before watering—hydrate thoroughly in morning daylight only when soil starts drying.',
    sunlightRule:
      'Keep flowering containers & culinary herbs in 4–6 hours of gentle morning sun; rotate indoor pots weekly for upright growth.',
    organicCareTip:
      'Top-dress active containers every 20 days with pure earthworm vermicompost + neem cake and schedule sunset neem sprays.',
    recommendedIds: ['rama-tulsi', 'vermicompost-neem-blend', 'meethi-neem-kadi-patta'],
  };
}
