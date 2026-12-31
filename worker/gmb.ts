import { ensureSchema } from './db';
import { fetchWithTimeout } from './http';
import { sendStructuredTelegramAlert } from './notify';
import type { Env, GmbAdminStats, GmbSummary, PublicReviewItem } from './types';

const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const CACHE_MIN_FETCH_MS = Date.parse('2026-12-31T19:10:00.000Z');
let inFlightGmbLiveSync: Promise<void> | null = null;

// Verified Google Business Profile reviews from MALI INDIA (Place ChIJ5aRUpVA14I4RlZ4YNBNQub0).
// Used both to enrich live Places API reviews with Mali India's owner replies and to cover
// newly posted or rating-only GMB reviews until Google Places API indexes them.
const VERIFIED_GMB_SEED: PublicReviewItem[] = [
  {
    id: 'gmb-verified-ravindra',
    authorName: 'Ravindra vanshkar 9098',
    authorProfileUrl: 'https://www.google.com/maps/contrib/113517582150369171617/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Home Gardening, Organic Khaad & Live Plants',
    rating: 5,
    quote:
      'Good experience with Mali India in Indore. I booked their home gardening service and also ordered organic khaad and a few healthy live plants. Everything arrived in good condition, the team did neat garden maintenance, and the plant care guidance was very practical. Reliable option if you are looking for pure organic khaad, indoor or balcony plants, or a mali service in Indore.',
    ownerReply:
      "Thank you so much for this wonderful 5-star review, Ravindra ji! 🌱 We're delighted you had a great experience with our home gardening service and garden maintenance in Indore, along with your organic khaad and healthy live plants order. At Mali India, delivering healthy indoor & balcony plants safely alongside 100% pure organic khaad (vermicompost, neem khali & sarso khali) and practical, honest plant-care guidance is what we strive for every day. Always happy to keep your garden lush and thriving!",
    source: 'google',
    verified: true,
    pinnedTop: true,
    createdAt: '2026-12-29T07:12:00.000Z',
  },
  {
    id: 'gmb-verified-aman-khan',
    authorName: 'Aman Khan',
    authorPhotoUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjUtPcIsgf8Dn4Xey3QQv_C_q_fiLJwdGoqGfX3SZ4ILex4V-F_S=s50-c',
    authorProfileUrl: 'https://www.google.com/maps/contrib/113595788528727982773/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Organic Khaad, Live Plants & Home Gardening',
    rating: 5,
    quote: 'Best good nice osm jakhas',
    ownerReply:
      'Thank you so much, Aman bhai! 🙌 Reading "jakhas" made our whole team\'s day! We\'re super happy you loved our quality at Mali India (Indore). Whether you need healthy indoor & balcony live plants, 100% pure organic khaad (vermicompost, neem khali & sarso khali), or reliable home gardening service in Indore, we\'re always here to keep your garden thriving! 🌱',
    source: 'google',
    verified: true,
    createdAt: '2026-12-31T02:20:00.000Z',
  },
  {
    id: 'gmb-verified-sumit-badode',
    authorName: 'Sumit Badode',
    authorPhotoUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjWwxPBD4MTfyKG4v3CP22E3JceMe-u_IL9jmrCAV9bLIMqqm5E=s50-c',
    authorProfileUrl: 'https://www.google.com/maps/contrib/101315498157260404955/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Pure Organic Khaad & Live Plants',
    rating: 5,
    quote: 'Best product',
    ownerReply:
      "Thank you so much for the 5-star review, Sumit ji! 🌱 Glad you loved our product quality at Mali India. Every batch of our 100% pure, zero-filler organic khaad (cow-dung vermicompost, cold-pressed neem khali & sarso khali) and live plants is carefully checked and packed in Indore for Pan-India home gardens. Always happy to help your plants grow stronger!",
    source: 'google',
    verified: true,
    createdAt: '2026-12-30T20:10:00.000Z',
  },
  {
    id: 'gmb-verified-gaurav-sahu',
    authorName: 'Gaurav sahu Gaurav sahu',
    authorPhotoUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjWMQowZ4_CRK3rqtn2Cqzb6P259jKgroN30DP6rgfJfR3w4_ngU=s50-c',
    authorProfileUrl: 'https://www.google.com/maps/contrib/106577884464281567542/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Home Gardening & Organic Khaad',
    rating: 5,
    quote: 'Best 👍',
    ownerReply:
      "Many thanks for the 5-star love and thumbs up, Gaurav ji! 👍🌿 Truly appreciate your trust in Mali India (Indore). From doorstep home gardening and monthly mali care in Indore to pure organic fertilizers and healthy indoor & balcony plants across India, we're always delighted to keep your green corner flourishing!",
    source: 'google',
    verified: true,
    createdAt: '2026-12-30T19:50:00.000Z',
  },
  {
    id: 'gmb-verified-sohni-vyas',
    authorName: 'Dr. Sohni Vyas Roy',
    authorPhotoUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjVznb15F6ZfQ7KFB_V-yVH4Q3nUt15nPB3GVpyKCjHPN3UMbB6k=s50-c',
    authorProfileUrl: 'https://www.google.com/maps/contrib/108259623121484491125/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Home Gardening Services & Live Plants',
    rating: 5,
    quote: 'Very good services and plants 👍🙂',
    ownerReply:
      'Thank you so much, Dr. Sohni ji, for your generous 5-star review! 🙏🌿 We are delighted that both our home gardening services and live plants met your expectations. At Mali India (Indore), helping your indoor, balcony & terrace garden thrive with healthy plants, 100% pure organic khaad (vermicompost, neem oil & neem khali), and attentive plant care is always our priority. Grateful for your trust!',
    source: 'google',
    verified: true,
    createdAt: '2026-12-29T16:00:00.000Z',
  },
  {
    id: 'gmb-verified-tanya-saini',
    authorName: 'Tanya Saini',
    authorPhotoUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjVvjjWqtzR772rLA-1pUELofNpo9XfziXh4zU7M9VoxGdvwJVcB=s50-c',
    authorProfileUrl: 'https://www.google.com/maps/contrib/103668643414291816299/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Home Gardening & Plant Care',
    rating: 5,
    quote: 'Good experience',
    ownerReply:
      "Thank you so much for sharing your 5-star review, Tanya ji! 😊 We're really happy you had a good experience with Mali India. From honest plant-care guidance and ₹99 Live Video Plant Clinic sessions to pure organic khaad and healthy live plants delivered from Indore across India, we're always here whenever your home garden needs care! 🌱",
    source: 'google',
    verified: true,
    createdAt: '2026-12-29T09:50:00.000Z',
  },
  {
    id: 'gmb-verified-shivam-dhangar',
    authorName: 'Shivam Dhangar',
    authorPhotoUrl:
      'https://lh3.googleusercontent.com/a/ACg8ocLvm151qQ9UhlhdfehF4E7pBszl4S_aQpOfta2yfkl5apmWPwE=s50-c',
    authorProfileUrl: 'https://www.google.com/maps/contrib/100554020797959787715/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Verified Google Rating',
    rating: 5,
    quote: '',
    ratingOnly: true,
    ownerReply:
      'Thank you so much for the 5-star rating, Shivam ji! 🌱 Your support truly encourages our entire team at Mali India (Indore). Whenever you need home gardener (mali) visits in Indore, healthy indoor or outdoor live plants, 100% pure organic khaad, or quick advice via our ₹99 Live Video Plant Clinic, we are always glad to help!',
    source: 'google',
    verified: true,
    createdAt: '2026-12-29T12:45:00.000Z',
  },
  {
    id: 'gmb-verified-jitu',
    authorName: 'Jitu Jawar',
    authorProfileUrl: 'https://www.google.com/maps/contrib/108485645649599109082/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Home Garden Setup, Organic Khaad & Live Plants',
    rating: 5,
    quote:
      'Indore me maine Mali India se ghar ki gardening service karwayi thi aur saath me organic khaad aur kuch live plants bhi mangwaye the. Team time par aayi, gamla-mitti aur paudhon ki setting bahut safai se ki. Khaad ki quality bilkul shuddh lagi aur naye paudhe bhi kaafi healthy mile. Kaam ke baad care kaise karni hai ye bhi achhe se samjha diya. Home garden setup aur organic khaad ke liye kaafi achha experience raha.',
    ownerReply:
      'Bahut-bahut dhanyavaad, Jitu ji! 🌱 Yeh jaankar bahut khushi hui ki aapko Indore me hamari home gardening service, garden setup (gamla-mitti setting), aur 100% pure organic khaad (vermicompost, neem khali & sarso khali) ke saath healthy live plants sabhi pasand aaye. Mali India me hamari hamesha koshish rehti hai ki indoor & balcony plants sahi halat me pahunche aur kaam ke baad asaan plant-care guidance bhi mile. Aage kabhi bhi garden maintenance ya ₹99 Live Video Plant Clinic ki zaroorat ho, ham hamesha seva me haazir hain!',
    source: 'google',
    verified: true,
    createdAt: '2026-12-29T09:17:00.000Z',
  },
  {
    id: 'gmb-verified-ar',
    authorName: 'A R',
    authorProfileUrl: 'https://www.google.com/maps/contrib/116525260209743531039/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Weekly & Monthly Home Gardening',
    rating: 5,
    quote: 'great experience from mali india - you should have him every week',
    ownerReply:
      "Thank you so much for the wonderful 5-star review! 🌱 We're truly glad you had a great experience with Mali India's home gardening service in Indore. Keeping indoor, balcony & terrace gardens healthy with regular weekly or fortnightly mali visits, timely pruning, healthy live plants, and 100% pure organic khaad (vermicompost, neem khali & sarso khali) is what our team loves doing. Always happy to care for your garden!",
    source: 'google',
    verified: true,
    createdAt: '2026-12-29T08:05:00.000Z',
  },
  {
    id: 'gmb-verified-aaryansh',
    authorName: 'Aaryansh the champ',
    authorProfileUrl: 'https://www.google.com/maps/contrib/113823031526503169919/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Home Gardening Service',
    rating: 5,
    quote: 'Very good service',
    ownerReply:
      "Thank you so much for the 5-star review, Aaryansh ji! 🌱 We're truly glad you liked our home gardening service. At Mali India (Indore), helping your indoor & balcony plants thrive with reliable care, pure organic khaad (vermicompost, neem khali & sarso khali), healthy live plants, and our ₹99 Live Video Plant Clinic is what we care most about. Always happy to help your garden stay green!",
    source: 'google',
    verified: true,
    createdAt: '2026-12-26T15:00:00.000Z',
  },
  {
    id: 'gmb-verified-ankita',
    authorName: 'Ankita Kacholia',
    authorProfileUrl: 'https://www.google.com/maps/contrib/102725166529327321349/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Plant Care & Gardening Consultancy',
    rating: 5,
    quote:
      'very nice work and a pratik is very knowledgeable person about plants and their behaviour.. I will surely recommend his work',
    ownerReply:
      "Thank you so much, Ankita ji, for trusting Pratik and Mali India! 😊 Knowing you appreciated our plant-care knowledge and gardening work truly makes our day. Helping Indore homes understand their indoor & balcony plants and thrive with pure organic khaad (vermicompost, neem khali & sarso khali) is what we love most. Always happy to help your garden grow! 🌱",
    source: 'google',
    verified: true,
    createdAt: '2026-12-25T11:30:00.000Z',
  },
  {
    id: 'gmb-verified-shivani',
    authorName: 'Shivani Patwa',
    authorProfileUrl: 'https://www.google.com/maps/contrib/108330499504617778975/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Home Gardening Service',
    rating: 5,
    quote:
      'Excellent gardening service! Very professional, hardworking and punctual. The work was done with great care and attention to detail. Really happy with the service and would definitely recommend them to anyone looking for reliable gardening assistance. Keep up the great work!',
    ownerReply:
      "Thank you so much for this wonderful 5-star review, Shivani ji! 🌱 We're really glad you loved our punctual and careful home gardening service in Indore. At Mali India, keeping your garden healthy with honest plant care, pure organic khaad (vermicompost, neem khali & sarso khali), and fresh indoor & balcony plants is what we care most about. Always happy to help your plants thrive!",
    source: 'google',
    verified: true,
    createdAt: '2026-12-23T18:00:00.000Z',
  },
  {
    id: 'gmb-verified-shiaji',
    authorName: 'Shiaji',
    authorProfileUrl: 'https://www.google.com/maps/contrib/112409223390796013664/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Houseplants & Organic Khaad',
    rating: 5,
    quote:
      'इंदौर में घर के पौधों और शुद्ध खाद के लिए बहुत सही जगह है। क्वालिटी अच्छी मिली और बात करने का तरीका भी काफी बढ़िया है।',
    ownerReply:
      'बहुत-बहुत धन्यवाद, शियाजी! 🌿 यह जानकर खुशी हुई कि आपको इंदौर में घर के पौधों (indoor & balcony plants) और हमारी शुद्ध जैविक खाद (pure organic khaad) की क्वालिटी और हमारी बातचीत दोनों पसंद आई। Mali India में हम हमेशा बिना मिलावट की खाद, स्वस्थ लाइव पौधे और सही प्लांट केयर गाइडेंस देने की पूरी कोशिश करते हैं!',
    source: 'google',
    verified: true,
    createdAt: '2026-12-17T12:00:00.000Z',
  },
  {
    id: 'gmb-verified-sarabjeet',
    authorName: 'Sarabjeet Malhotra',
    authorProfileUrl: 'https://www.google.com/maps/contrib/105467746908485914400/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Indore Home Garden Care',
    rating: 5,
    quote: 'Best plantation services, they care my garden every month. 👍',
    ownerReply:
      'Thank you so much for your kind words, Sarabjeet ji! 🌱 Caring for your garden every month and keeping every plant healthy and thriving is something our team truly loves doing. Thank you for trusting Mali India for your home gardening and plantation needs in Indore — always happy to keep your garden lush and green!',
    source: 'google',
    verified: true,
    createdAt: '2026-12-13T15:00:00.000Z',
  },
  {
    id: 'gmb-verified-sumnima',
    authorName: 'Sumnima Mandloi',
    authorProfileUrl: 'https://www.google.com/maps/contrib/116101820178444428692/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Plant Care & Gardening Services',
    rating: 5,
    quote: 'Providing good information and services.',
    ownerReply:
      'Thank you so much for your kind feedback, Sumnima ji! 🌿 We are glad you found our plant care guidance and gardening services helpful. At Mali India, we always strive to share honest plant-care advice, pure organic khaad, and reliable home gardening support in Indore!',
    source: 'google',
    verified: true,
    createdAt: '2026-12-10T12:00:00.000Z',
  },
  {
    id: 'gmb-verified-shubham',
    authorName: 'shubham singh',
    authorProfileUrl: 'https://www.google.com/maps/contrib/101224144956612686081/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Verified Google Rating',
    rating: 5,
    quote: '',
    ratingOnly: true,
    ownerReply:
      "Thank you so much for the 5-star rating, Shubham ji! 🌱 We truly appreciate your support and trust in Mali India (Indore). Whether you need reliable home gardening service, indoor & balcony live plants, 100% pure organic khaad (vermicompost, neem khali & sarso khali), or quick plant-care guidance through our ₹99 Live Video Plant Clinic, we're always happy to help your garden stay lush and healthy!",
    source: 'google',
    verified: true,
    createdAt: '2026-12-29T10:15:00.000Z',
  },
  {
    id: 'gmb-verified-himanshu',
    authorName: 'Himanshu Wadhwa',
    authorProfileUrl: 'https://www.google.com/maps/contrib/115190903680844266828/reviews',
    city: 'Google Verified Review',
    serviceUsed: 'Verified Google Rating',
    rating: 5,
    quote: '',
    ratingOnly: true,
    ownerReply:
      "Thank you so much for the 5-star rating, Himanshu sir ji! 🌱 Truly appreciate your trust in Mali India. Whether you need reliable home gardening service in Indore, healthy indoor & outdoor live plants, 100% pure organic khaad (vermicompost, neem khali & sarso khali), or a ₹99 Live Video Plant Clinic checkup, we're always happy to help your garden thrive!",
    source: 'google',
    verified: true,
    createdAt: '2026-12-25T09:00:00.000Z',
  },
];

function mergeVerifiedGmbReviews(apiReviews: PublicReviewItem[]): PublicReviewItem[] {
  const seedByAuthor = new Map<string, PublicReviewItem>(
    VERIFIED_GMB_SEED.map((item) => [item.authorName.trim().toLowerCase(), item])
  );
  const seen = new Set<string>();
  const merged: PublicReviewItem[] = [];

  for (const item of apiReviews) {
    const key = item.authorName.trim().toLowerCase();
    seen.add(key);
    const seedMatch = seedByAuthor.get(key);
    merged.push({
      ...item,
      ratingOnly: item.ratingOnly ?? !item.quote.trim(),
      pinnedTop: item.pinnedTop || seedMatch?.pinnedTop,
      ownerReply: item.ownerReply || seedMatch?.ownerReply,
    });
  }

  for (const seed of VERIFIED_GMB_SEED) {
    const key = seed.authorName.trim().toLowerCase();
    if (!seen.has(key)) {
      merged.push(seed);
    }
  }

  // Keep featured/pinned reviews first, then written reviews before rating-only items (newest first)
  return merged.sort((a, b) => {
    const pinnedDiff = Number(Boolean(b.pinnedTop)) - Number(Boolean(a.pinnedTop));
    if (pinnedDiff !== 0) return pinnedDiff;
    const ratingDiff = Number(Boolean(a.ratingOnly)) - Number(Boolean(b.ratingOnly));
    if (ratingDiff !== 0) return ratingDiff;
    return Date.parse(b.createdAt || '') - Date.parse(a.createdAt || '');
  });
}

interface GooglePlacesResponse {
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: Array<{
    name?: string;
    rating?: number;
    text?: { text?: string };
    originalText?: { text?: string };
    relativePublishTimeDescription?: string;
    authorAttribution?: {
      displayName?: string;
      photoUri?: string;
      uri?: string;
    };
    publishTime?: string;
  }>;
  error?: { message?: string; status?: string };
}

interface GmbSettingsRow {
  id: string;
  place_id: string;
  api_key: string;
  env_key_digest: string;
  last_error: string;
  updated_at: string | null;
}

interface GmbCacheRow {
  place_name: string;
  rating: number | null;
  total_ratings: number;
  reviews_json: string;
  google_maps_uri: string;
  fetched_at: string;
}

async function shortDigest(input: string): Promise<string> {
  if (!input) return '';
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return Array.from(new Uint8Array(hash))
    .slice(0, 8)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function resolveReviewUrl(env: Env, placeId: string, mapsUri?: string | null): string | null {
  const custom = env.GMB_REVIEW_URL?.trim();
  if (custom) return custom;
  if (placeId) {
    return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
  }
  return mapsUri?.trim() || null;
}

async function ensureGmbSettingsRow(db: D1Database): Promise<GmbSettingsRow> {
  await ensureSchema(db);
  await db
    .prepare(`INSERT OR IGNORE INTO gmb_settings (id) VALUES ('singleton')`)
    .run();

  const row = await db
    .prepare(`SELECT * FROM gmb_settings WHERE id = 'singleton' LIMIT 1`)
    .first<GmbSettingsRow>();

  return (
    row ?? {
      id: 'singleton',
      place_id: '',
      api_key: '',
      env_key_digest: '',
      last_error: '',
      updated_at: null,
    }
  );
}

async function readGmbCacheRow(db: D1Database): Promise<GmbCacheRow | null> {
  try {
    return await db
      .prepare(
        `SELECT place_name, rating, total_ratings, reviews_json, google_maps_uri, fetched_at
         FROM gmb_cache WHERE id = 'singleton'`
      )
      .first<GmbCacheRow>();
  } catch {
    return null;
  }
}

function parseCachedReviews(rawJson: string): PublicReviewItem[] {
  try {
    const parsed = JSON.parse(rawJson) as PublicReviewItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function fetchLiveFromPlacesApi(
  apiKey: string,
  placeId: string
): Promise<
  | {
      ok: true;
      placeName: string;
      rating: number | null;
      totalRatings: number;
      mapsUri: string;
      reviews: PublicReviewItem[];
    }
  | { ok: false; error: string }
> {
  try {
    const res = await fetchWithTimeout(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews',
        },
      },
      8000
    );

    const payload = (await res.json().catch(() => ({}))) as GooglePlacesResponse;
    if (!res.ok || payload.error) {
      return {
        ok: false,
        error:
          payload.error?.message ||
          `Google Places API returned HTTP ${res.status}. Enable Billing & Places API (New) in Google Cloud.`,
      };
    }

    const reviews: PublicReviewItem[] = (payload.reviews ?? [])
      .map((r, idx): PublicReviewItem | null => {
        const quote = (r.originalText?.text || r.text?.text || '').trim();
        const authorName = r.authorAttribution?.displayName?.trim() || '';
        if (!quote && !authorName) return null;
        const relativeTime = r.relativePublishTimeDescription?.trim() || undefined;
        return {
          id: r.name || `gmb-${idx}`,
          authorName: authorName || 'Google Customer',
          authorPhotoUrl: r.authorAttribution?.photoUri?.trim() || undefined,
          authorProfileUrl: r.authorAttribution?.uri?.trim() || undefined,
          relativeTime,
          city: 'Google Verified Review',
          serviceUsed: relativeTime || 'Verified on Google',
          rating: Math.max(1, Math.min(5, Math.round(r.rating ?? 5))),
          quote,
          ratingOnly: !quote,
          source: 'google' as const,
          verified: true,
          createdAt: r.publishTime || new Date().toISOString(),
        };
      })
      .filter((item): item is PublicReviewItem => item !== null);

    const placeName = payload.displayName?.text?.trim() || 'MALI INDIA';
    const rating = typeof payload.rating === 'number' ? payload.rating : null;
    const totalRatings =
      typeof payload.userRatingCount === 'number' ? payload.userRatingCount : reviews.length;
    const mapsUri = payload.googleMapsUri?.trim() || '';

    return {
      ok: true,
      placeName,
      rating,
      totalRatings,
      mapsUri,
      reviews,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to reach Google Places API.',
    };
  }
}

export async function getGmbDetails(
  env: Env,
  forceRefresh = false
): Promise<{ publicSummary: GmbSummary; adminSummary: GmbAdminStats }> {
  const envApiKey = env.GOOGLE_PLACES_API_KEY?.trim() || '';
  const envPlaceId = env.GMB_PLACE_ID?.trim() || '';

  if (!env.DB) {
    const activePlaceId = envPlaceId;
    const configured = Boolean(envApiKey && activePlaceId);
    if (configured) {
      const live = await fetchLiveFromPlacesApi(envApiKey, activePlaceId);
      if (live.ok) {
        const mergedReviews = mergeVerifiedGmbReviews(live.reviews);
        const publicSummary: GmbSummary = {
          configured: true,
          placeName: live.placeName,
          rating: live.rating ?? 5,
          totalRatings: Math.max(live.totalRatings, mergedReviews.length),
          reviewUrl: resolveReviewUrl(env, activePlaceId, live.mapsUri),
          mapsUri: live.mapsUri || null,
          reviews: mergedReviews,
        };
        return {
          publicSummary,
          adminSummary: {
            ...publicSummary,
            placeId: activePlaceId,
            hasDbKey: false,
            hasEnvKey: true,
            fetchedAt: new Date().toISOString(),
            lastError: '',
          },
        };
      }
      const errSummary: GmbSummary = {
        configured: true,
        placeName: 'MALI INDIA',
        rating: 5,
        totalRatings: VERIFIED_GMB_SEED.length,
        reviewUrl: resolveReviewUrl(env, activePlaceId, null),
        mapsUri: null,
        reviews: VERIFIED_GMB_SEED,
      };
      return {
        publicSummary: errSummary,
        adminSummary: {
          ...errSummary,
          placeId: activePlaceId,
          hasDbKey: false,
          hasEnvKey: true,
          fetchedAt: null,
          lastError: live.error,
        },
      };
    }

    const fallback: GmbSummary = {
      configured: false,
      placeName: null,
      rating: null,
      totalRatings: 0,
      reviewUrl: resolveReviewUrl(env, activePlaceId, null),
      mapsUri: null,
      reviews: [],
    };
    return {
      publicSummary: fallback,
      adminSummary: {
        ...fallback,
        placeId: activePlaceId,
        hasDbKey: false,
        hasEnvKey: false,
        fetchedAt: null,
        lastError: '',
      },
    };
  }

  let settings = await ensureGmbSettingsRow(env.DB);
  const envDigest = await shortDigest(envApiKey);

  // Sync newly updated Cloudflare GOOGLE_PLACES_API_KEY secret cleanly into settings
  let activeApiKey = settings.api_key?.trim() || '';
  if (envApiKey && envDigest !== settings.env_key_digest) {
    activeApiKey = envApiKey;
    await env.DB.prepare(
      `UPDATE gmb_settings SET api_key = ?, env_key_digest = ?, last_error = '' WHERE id = 'singleton'`
    )
      .bind(envApiKey, envDigest)
      .run();
    settings = await ensureGmbSettingsRow(env.DB);
  } else if (!activeApiKey && envApiKey) {
    activeApiKey = envApiKey;
  }

  const activePlaceId = settings.place_id?.trim() || envPlaceId;
  const configured = Boolean(activeApiKey && activePlaceId);

  let cached = await readGmbCacheRow(env.DB);
  const fetchedMs = cached?.fetched_at ? Date.parse(cached.fetched_at) : NaN;
  const cacheAgeMs = Number.isFinite(fetchedMs) ? Date.now() - fetchedMs : Infinity;
  const cacheFresh =
    Number.isFinite(fetchedMs) &&
    fetchedMs >= CACHE_MIN_FETCH_MS &&
    cacheAgeMs >= 0 &&
    cacheAgeMs < CACHE_TTL_MS;

  if (configured && (forceRefresh || !cacheFresh)) {
    // Coalesce concurrent cold-cache refreshes so traffic spikes never stampede Places API
    const d1 = env.DB;
    if (!inFlightGmbLiveSync || forceRefresh) {
      inFlightGmbLiveSync = (async () => {
        const live = await fetchLiveFromPlacesApi(activeApiKey, activePlaceId);
        const nowIso = new Date().toISOString();

        if (live.ok) {
          await d1.prepare(
            `INSERT INTO gmb_cache (id, place_name, rating, total_ratings, reviews_json, google_maps_uri, fetched_at)
             VALUES ('singleton', ?, ?, ?, ?, ?, ?)
             ON CONFLICT(id) DO UPDATE SET
               place_name = excluded.place_name,
               rating = excluded.rating,
               total_ratings = excluded.total_ratings,
               reviews_json = excluded.reviews_json,
               google_maps_uri = excluded.google_maps_uri,
               fetched_at = excluded.fetched_at`
          )
            .bind(
              live.placeName,
              live.rating,
              live.totalRatings,
              JSON.stringify(live.reviews),
              live.mapsUri,
              nowIso
            )
            .run();

          await d1.prepare(
            `UPDATE gmb_settings SET last_error = '', updated_at = ? WHERE id = 'singleton'`
          )
            .bind(nowIso)
            .run();
        } else {
          await d1.prepare(
            `UPDATE gmb_settings SET last_error = ?, updated_at = ? WHERE id = 'singleton'`
          )
            .bind(live.error, nowIso)
            .run();
        }
      })().finally(() => {
        inFlightGmbLiveSync = null;
      });
    }

    await inFlightGmbLiveSync;
    cached = await readGmbCacheRow(d1);
    settings = await ensureGmbSettingsRow(d1);
  }

  const cachedReviews = cached ? parseCachedReviews(cached.reviews_json) : [];
  const mergedReviews = mergeVerifiedGmbReviews(configured ? cachedReviews : []);
  const mapsUri = cached?.google_maps_uri?.trim() || null;
  const publicSummary: GmbSummary = {
    configured,
    placeName: cached?.place_name?.trim() || 'MALI INDIA',
    rating: cached?.rating ?? (mergedReviews.length ? 5 : null),
    totalRatings: Math.max(cached?.total_ratings ?? 0, mergedReviews.length),
    reviewUrl: resolveReviewUrl(env, activePlaceId, mapsUri),
    mapsUri,
    reviews: mergedReviews,
  };

  return {
    publicSummary,
    adminSummary: {
      ...publicSummary,
      placeId: activePlaceId,
      hasDbKey: Boolean(settings.api_key?.trim()),
      hasEnvKey: Boolean(envApiKey),
      fetchedAt: cached?.fetched_at || null,
      lastError: settings.last_error || '',
    },
  };
}

export async function getGmbSummary(env: Env): Promise<GmbSummary> {
  const { publicSummary } = await getGmbDetails(env, false);
  return publicSummary;
}

export async function syncGmbAndNotify(env: Env): Promise<void> {
  const knownAuthors = new Set(
    VERIFIED_GMB_SEED.map((item) => item.authorName.trim().toLowerCase())
  );
  let prevTotalRatings = knownAuthors.size;

  if (env.DB) {
    try {
      await ensureSchema(env.DB);
      const prevCache = await readGmbCacheRow(env.DB);
      if (prevCache) {
        prevTotalRatings = Math.max(prevTotalRatings, prevCache.total_ratings ?? 0);
        for (const r of parseCachedReviews(prevCache.reviews_json)) {
          if (r.authorName?.trim()) knownAuthors.add(r.authorName.trim().toLowerCase());
        }
      }
    } catch (err) {
      console.error('GMB pre-sync cache read failed:', err);
    }
  }

  const { adminSummary } = await getGmbDetails(env, true);
  if (adminSummary.lastError) {
    console.warn('Scheduled GMB sync error:', adminSummary.lastError);
    return;
  }

  const newReviews = adminSummary.reviews.filter(
    (r) => r.authorName?.trim() && !knownAuthors.has(r.authorName.trim().toLowerCase())
  );

  if (newReviews.length > 0 || adminSummary.totalRatings > prevTotalRatings) {
    const newest = newReviews[0];
    await sendStructuredTelegramAlert(env, {
      title: '⭐ New Google Review Synced on Mali India',
      sections: [
        {
          heading: 'Google Business Profile Update',
          fields: [
            { label: 'Total Reviews', value: String(adminSummary.totalRatings) },
            { label: 'Rating', value: `${adminSummary.rating ?? 5} / 5` },
            ...(newest
              ? [
                  { label: 'Reviewer', value: `${newest.authorName} (${newest.rating}★)` },
                  {
                    label: 'Review',
                    value: newest.quote ? newest.quote.slice(0, 300) : 'Rating-only review',
                  },
                ]
              : []),
          ],
        },
      ],
      footer: 'Synced live to maliindia.com. Reply on business.google.com/reviews',
    });
  }
}

export async function updateGmbConfig(
  env: Env,
  input: {
    googlePlacesApiKey?: string;
    placeId?: string;
    clearKey?: boolean;
    syncNow?: boolean;
  }
): Promise<GmbAdminStats> {
  if (!env.DB) {
    throw new Error('D1 database is required to save Google Places settings.');
  }

  const settings = await ensureGmbSettingsRow(env.DB);
  const nextPlaceId = input.placeId !== undefined ? input.placeId.trim() : settings.place_id;
  const nextKey = input.clearKey
    ? ''
    : input.googlePlacesApiKey !== undefined && input.googlePlacesApiKey.trim()
      ? input.googlePlacesApiKey.trim()
      : settings.api_key;

  const keyChanged = nextKey !== settings.api_key || nextPlaceId !== settings.place_id;
  const nowIso = new Date().toISOString();

  await env.DB.prepare(
    `UPDATE gmb_settings
     SET place_id = ?, api_key = ?,
         last_error = CASE WHEN ? THEN '' ELSE last_error END,
         updated_at = ?
     WHERE id = 'singleton'`
  )
    .bind(nextPlaceId, nextKey, keyChanged ? 1 : 0, nowIso)
    .run();

  if (input.clearKey) {
    await env.DB.prepare(`DELETE FROM gmb_cache WHERE id = 'singleton'`).run();
  }

  const { adminSummary } = await getGmbDetails(env, Boolean(input.syncNow || (keyChanged && nextKey)));
  return adminSummary;
}
