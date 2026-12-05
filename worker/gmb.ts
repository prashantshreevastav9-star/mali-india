import { ensureSchema } from './db';
import type { Env, GmbAdminStats, GmbSummary, PublicReviewItem } from './types';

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
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews',
        },
      }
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
        if (!quote) return null;
        const relativeTime = r.relativePublishTimeDescription?.trim() || undefined;
        return {
          id: r.name || `gmb-${idx}`,
          authorName: r.authorAttribution?.displayName?.trim() || 'Google Customer',
          authorPhotoUrl: r.authorAttribution?.photoUri?.trim() || undefined,
          authorProfileUrl: r.authorAttribution?.uri?.trim() || undefined,
          relativeTime,
          city: 'Google Verified Review',
          serviceUsed: relativeTime || 'Verified on Google',
          rating: Math.max(1, Math.min(5, Math.round(r.rating ?? 5))),
          quote,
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
        const publicSummary: GmbSummary = {
          configured: true,
          placeName: live.placeName,
          rating: live.rating,
          totalRatings: live.totalRatings,
          reviewUrl: resolveReviewUrl(env, activePlaceId, live.mapsUri),
          mapsUri: live.mapsUri || null,
          reviews: live.reviews,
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
        placeName: null,
        rating: null,
        totalRatings: 0,
        reviewUrl: resolveReviewUrl(env, activePlaceId, null),
        mapsUri: null,
        reviews: [],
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
  const cacheAgeMs = cached?.fetched_at ? Date.now() - Date.parse(cached.fetched_at) : Infinity;
  const cacheFresh = Number.isFinite(cacheAgeMs) && cacheAgeMs >= 0 && cacheAgeMs < CACHE_TTL_MS;

  if (configured && (forceRefresh || !cacheFresh)) {
    const live = await fetchLiveFromPlacesApi(activeApiKey, activePlaceId);
    const nowIso = new Date().toISOString();

    if (live.ok) {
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
        .bind(
          live.placeName,
          live.rating,
          live.totalRatings,
          JSON.stringify(live.reviews),
          live.mapsUri,
          nowIso
        )
        .run();

      await env.DB.prepare(
        `UPDATE gmb_settings SET last_error = '', updated_at = ? WHERE id = 'singleton'`
      )
        .bind(nowIso)
        .run();

      cached = await readGmbCacheRow(env.DB);
      settings = await ensureGmbSettingsRow(env.DB);
    } else {
      await env.DB.prepare(
        `UPDATE gmb_settings SET last_error = ?, updated_at = ? WHERE id = 'singleton'`
      )
        .bind(live.error, nowIso)
        .run();
      settings = await ensureGmbSettingsRow(env.DB);
    }
  }

  const cachedReviews = cached ? parseCachedReviews(cached.reviews_json) : [];
  const mapsUri = cached?.google_maps_uri?.trim() || null;
  const publicSummary: GmbSummary = {
    configured,
    placeName: cached?.place_name?.trim() || null,
    rating: cached?.rating ?? null,
    totalRatings: cached?.total_ratings ?? 0,
    reviewUrl: resolveReviewUrl(env, activePlaceId, mapsUri),
    mapsUri,
    reviews: configured ? cachedReviews : [],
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
