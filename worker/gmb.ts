import { ensureSchema } from './db';
import type { Env, GmbSummary, PublicReviewItem } from './types';

const CACHE_TTL_MS = 12 * 60 * 60 * 1000;

interface GooglePlacesResponse {
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: Array<{
    name?: string;
    rating?: number;
    text?: { text?: string };
    authorAttribution?: { displayName?: string };
    publishTime?: string;
  }>;
}

function resolveReviewUrl(env: Env, mapsUri?: string | null): string | null {
  const custom = env.GMB_REVIEW_URL?.trim();
  if (custom) return custom;
  const placeId = env.GMB_PLACE_ID?.trim();
  if (placeId) {
    return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
  }
  return mapsUri?.trim() || null;
}

export async function getGmbSummary(env: Env): Promise<GmbSummary> {
  const apiKey = env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = env.GMB_PLACE_ID?.trim();
  const configured = Boolean(apiKey && placeId);

  if (!configured || !apiKey || !placeId) {
    return {
      configured: false,
      placeName: null,
      rating: null,
      totalRatings: 0,
      reviewUrl: resolveReviewUrl(env, null),
      reviews: [],
    };
  }

  // Try D1 12-hour cache first so page traffic stays inside Google Places free tier
  if (env.DB) {
    try {
      await ensureSchema(env.DB);
      const cached = await env.DB.prepare(
        `SELECT place_name, rating, total_ratings, reviews_json, google_maps_uri, fetched_at
         FROM gmb_cache WHERE id = 'singleton'`
      ).first<{
        place_name: string;
        rating: number | null;
        total_ratings: number;
        reviews_json: string;
        google_maps_uri: string;
        fetched_at: string;
      }>();

      if (cached) {
        const ageMs = Date.now() - Date.parse(cached.fetched_at);
        if (Number.isFinite(ageMs) && ageMs >= 0 && ageMs < CACHE_TTL_MS) {
          const parsedReviews = JSON.parse(cached.reviews_json) as PublicReviewItem[];
          return {
            configured: true,
            placeName: cached.place_name || 'Mali India',
            rating: cached.rating,
            totalRatings: cached.total_ratings,
            reviewUrl: resolveReviewUrl(env, cached.google_maps_uri),
            reviews: Array.isArray(parsedReviews) ? parsedReviews : [],
          };
        }
      }
    } catch {
      // Cache read failure falls through to live API fetch
    }
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews',
        },
      }
    );

    if (!res.ok) {
      return {
        configured: true,
        placeName: null,
        rating: null,
        totalRatings: 0,
        reviewUrl: resolveReviewUrl(env, null),
        reviews: [],
      };
    }

    const payload = (await res.json()) as GooglePlacesResponse;
    const reviews: PublicReviewItem[] = (payload.reviews ?? [])
      .filter((r) => Boolean(r.text?.text?.trim()))
      .map((r, idx) => ({
        id: r.name || `gmb-${idx}`,
        authorName: r.authorAttribution?.displayName?.trim() || 'Google Customer',
        city: 'Google Verified',
        serviceUsed: 'Google Business Profile',
        rating: Math.max(1, Math.min(5, Math.round(r.rating ?? 5))),
        quote: r.text!.text!.trim(),
        source: 'google' as const,
        verified: true,
        createdAt: r.publishTime || new Date().toISOString(),
      }));

    const placeName = payload.displayName?.text?.trim() || 'Mali India';
    const rating = typeof payload.rating === 'number' ? payload.rating : null;
    const totalRatings = typeof payload.userRatingCount === 'number' ? payload.userRatingCount : reviews.length;
    const mapsUri = payload.googleMapsUri?.trim() || '';

    if (env.DB) {
      await env.DB.prepare(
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
        .bind(placeName, rating, totalRatings, JSON.stringify(reviews), mapsUri, new Date().toISOString())
        .run()
        .catch(() => {});
    }

    return {
      configured: true,
      placeName,
      rating,
      totalRatings,
      reviewUrl: resolveReviewUrl(env, mapsUri),
      reviews,
    };
  } catch {
    return {
      configured: true,
      placeName: null,
      rating: null,
      totalRatings: 0,
      reviewUrl: resolveReviewUrl(env, null),
      reviews: [],
    };
  }
}
