import { ensureSchema } from './db';
import { fetchWithTimeout } from './http';
import type { Env, SocialStatsAdmin, SocialStatsPublic } from './types';

const DEFAULT_USERNAME = 'mali_india777';
const DEFAULT_FOLLOWERS = 72700;
const CACHE_TTL_MS = 30 * 60 * 1000;
const REFRESH_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000;
let inFlightIgLiveSync: Promise<void> | null = null;

interface SocialStatsRow {
  id: string;
  username: string;
  followers_count: number;
  views_90d: number;
  manual_followers: number | null;
  manual_views_90d: number | null;
  ig_user_id: string;
  ig_access_token: string;
  env_token_digest: string;
  token_refreshed_at: string | null;
  token_expires_at: string | null;
  source: string;
  last_error: string;
  fetched_at: string | null;
}

async function shortDigest(input: string): Promise<string> {
  if (!input) return '';
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .slice(0, 8)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function ensureSocialRow(db: D1Database): Promise<SocialStatsRow> {
  await ensureSchema(db);
  await db
    .prepare(
      `INSERT OR IGNORE INTO social_stats (id, username, followers_count, views_90d, source)
       VALUES ('instagram', ?, ?, 0, 'fallback')`
    )
    .bind(DEFAULT_USERNAME, DEFAULT_FOLLOWERS)
    .run();

  const row = await db
    .prepare(`SELECT * FROM social_stats WHERE id = 'instagram' LIMIT 1`)
    .first<SocialStatsRow>();

  return (
    row ?? {
      id: 'instagram',
      username: DEFAULT_USERNAME,
      followers_count: DEFAULT_FOLLOWERS,
      views_90d: 0,
      manual_followers: null,
      manual_views_90d: null,
      ig_user_id: '',
      ig_access_token: '',
      env_token_digest: '',
      token_refreshed_at: null,
      token_expires_at: null,
      source: 'fallback',
      last_error: '',
      fetched_at: null,
    }
  );
}

interface InsightsApiResponse {
  data?: Array<{
    name?: string;
    total_value?: { value?: number };
    values?: Array<{ value?: number }>;
  }>;
  error?: { message?: string };
}

function extractViewsValue(payload: InsightsApiResponse): number | null {
  const first = payload.data?.[0];
  if (!first) return null;
  if (typeof first.total_value?.value === 'number' && Number.isFinite(first.total_value.value)) {
    return Math.max(0, Math.round(first.total_value.value));
  }
  if (Array.isArray(first.values)) {
    const sum = first.values.reduce((acc, item) => acc + Number(item?.value || 0), 0);
    return Math.max(0, Math.round(sum));
  }
  return null;
}

interface DiscoveredAccount {
  id: string;
  username?: string;
  followersCount?: number;
}

function pickPreferredAccount(candidates: DiscoveredAccount[]): DiscoveredAccount | undefined {
  return candidates.find((c) => c.username?.toLowerCase() === DEFAULT_USERNAME) ?? candidates[0];
}

async function resolveFacebookGraphTarget(
  token: string,
  configuredUserId: string
): Promise<{ ok: true; account: DiscoveredAccount } | { ok: false; error: string }> {
  if (configuredUserId) {
    return { ok: true, account: { id: configuredUserId } };
  }

  // 1. Unified Login Business Integration System User tokens expose assigned_instagram_accounts
  try {
    const assignedRes = await fetchWithTimeout(
      `https://graph.facebook.com/v21.0/me/assigned_instagram_accounts?fields=id,username,followers_count&access_token=${encodeURIComponent(
        token
      )}`,
      {},
      8000
    );
    if (assignedRes.ok) {
      const assignedJson = (await assignedRes.json()) as {
        data?: Array<{ id?: string; username?: string; followers_count?: number }>;
      };
      const preferred = pickPreferredAccount(
        (assignedJson.data ?? [])
          .filter((item): item is { id: string; username?: string; followers_count?: number } =>
            Boolean(item?.id)
          )
          .map((item) => ({
            id: item.id,
            username: item.username,
            followersCount: item.followers_count,
          }))
      );
      if (preferred) {
        return { ok: true, account: preferred };
      }
    }
  } catch {
    // Fall through to Page-linked lookup
  }

  // 2. Classic Page-linked EAA tokens expose IG accounts via /me/accounts
  try {
    const accountsRes = await fetchWithTimeout(
      `https://graph.facebook.com/v21.0/me/accounts?fields=id,name,instagram_business_account%7Bid,username,followers_count%7D&access_token=${encodeURIComponent(
        token
      )}`,
      {},
      8000
    );
    if (accountsRes.ok) {
      const accountsJson = (await accountsRes.json()) as {
        data?: Array<{
          instagram_business_account?: {
            id?: string;
            username?: string;
            followers_count?: number;
          };
        }>;
      };
      const preferred = pickPreferredAccount(
        (accountsJson.data ?? [])
          .map((p) => p?.instagram_business_account)
          .filter((ig): ig is { id: string; username?: string; followers_count?: number } =>
            Boolean(ig?.id)
          )
          .map((ig) => ({
            id: ig.id,
            username: ig.username,
            followersCount: ig.followers_count,
          }))
      );
      if (preferred) {
        return { ok: true, account: preferred };
      }
    }
  } catch {
    // Return explicit guidance below
  }

  return {
    ok: false,
    error:
      'Could not auto-detect an Instagram account for this Meta token. Ensure the IG account is shared with the app or enter its Instagram User ID.',
  };
}

async function fetchLiveFromMeta(
  token: string,
  configuredUserId: string
): Promise<{
  ok: true;
  username: string;
  igUserId: string;
  followersCount: number;
  views90d: number | null;
} | { ok: false; error: string }> {
  const isInstagramLoginToken = token.startsWith('IG');
  const host = isInstagramLoginToken
    ? 'https://graph.instagram.com/v21.0'
    : 'https://graph.facebook.com/v21.0';

  try {
    let resolvedId = configuredUserId || (isInstagramLoginToken ? 'me' : '');
    let profileUsername: string | undefined;
    let profileFollowers: number | undefined;

    if (!isInstagramLoginToken) {
      const target = await resolveFacebookGraphTarget(token, configuredUserId);
      if (!target.ok) {
        return target;
      }
      resolvedId = target.account.id;
      profileUsername = target.account.username;
      profileFollowers = target.account.followersCount;
    }

    if (profileFollowers === undefined || !profileUsername || resolvedId === 'me') {
      const profileUrl = `${host}/${encodeURIComponent(
        resolvedId
      )}?fields=id,username,followers_count&access_token=${encodeURIComponent(token)}`;
      const profileRes = await fetchWithTimeout(profileUrl, {}, 8000);
      const profileJson = (await profileRes.json()) as {
        id?: string;
        username?: string;
        followers_count?: number;
        error?: { message?: string };
      };

      if (!profileRes.ok || profileJson.error) {
        return {
          ok: false,
          error: profileJson.error?.message || `Instagram profile API returned ${profileRes.status}`,
        };
      }

      resolvedId = profileJson.id || resolvedId;
      profileFollowers = profileJson.followers_count;
      profileUsername = profileJson.username;
    }

    const followersCount =
      typeof profileFollowers === 'number' && profileFollowers >= 0
        ? Math.round(profileFollowers)
        : 0;
    const username = profileUsername?.trim() || DEFAULT_USERNAME;

    // Fetch last 90 days in four <=23-day chunks (safely inside Meta's 30-day window & PST/UTC boundary rules)
    const nowSec = Math.floor(Date.now() / 1000);
    const daySec = 86400;
    const windows: Array<{ since: number; until: number; retrySince?: number }> = [
      { since: nowSec - 90 * daySec, until: nowSec - 67 * daySec - 1, retrySince: nowSec - 89 * daySec },
      { since: nowSec - 67 * daySec, until: nowSec - 44 * daySec - 1 },
      { since: nowSec - 44 * daySec, until: nowSec - 22 * daySec - 1 },
      { since: nowSec - 22 * daySec, until: nowSec },
    ];

    const fetchWindowViews = async (since: number, until: number): Promise<number | null> => {
      const insightsUrl = `${host}/${encodeURIComponent(
        resolvedId
      )}/insights?metric=views&metric_type=total_value&period=day&since=${since}&until=${until}&access_token=${encodeURIComponent(
        token
      )}`;
      const r = await fetchWithTimeout(insightsUrl, {}, 8000);
      if (!r.ok) return null;
      const j = (await r.json()) as InsightsApiResponse;
      return extractViewsValue(j);
    };

    const windowValues = await Promise.all(
      windows.map(async (w) => {
        try {
          const val = await fetchWindowViews(w.since, w.until);
          if (val !== null) return val;
          if (w.retrySince !== undefined && w.retrySince < w.until) {
            return await fetchWindowViews(w.retrySince, w.until);
          }
          return null;
        } catch {
          return null;
        }
      })
    );

    const validNumbers = windowValues.filter((v): v is number => v !== null);
    const views90d =
      validNumbers.length > 0 ? validNumbers.reduce((acc, v) => acc + v, 0) : null;

    return {
      ok: true,
      username,
      igUserId: resolvedId,
      followersCount,
      views90d,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Failed reaching Instagram Graph API',
    };
  }
}

async function maybeRefreshIgToken(
  token: string,
  lastRefreshedAt: string | null
): Promise<{ token: string; expiresAt: string | null; refreshedAt: string | null } | null> {
  if (!token.startsWith('IG')) return null;
  if (lastRefreshedAt) {
    const age = Date.now() - Date.parse(lastRefreshedAt);
    if (Number.isFinite(age) && age < REFRESH_INTERVAL_MS) return null;
  }

  try {
    const res = await fetchWithTimeout(
      `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(
        token
      )}`,
      {},
      8000
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { access_token?: string; expires_in?: number };
    if (!json.access_token) return null;
    const nowIso = new Date().toISOString();
    const expiresAt =
      typeof json.expires_in === 'number'
        ? new Date(Date.now() + json.expires_in * 1000).toISOString()
        : null;
    return { token: json.access_token, refreshedAt: nowIso, expiresAt };
  } catch {
    return null;
  }
}

function formatPublic(row: SocialStatsRow | null, apiConfigured: boolean): SocialStatsPublic {
  if (!row) {
    return {
      username: DEFAULT_USERNAME,
      followersCount: DEFAULT_FOLLOWERS,
      views90d: 0,
      source: 'fallback',
      apiConfigured,
      fetchedAt: null,
    };
  }

  // If live Instagram API succeeded and no explicit manual override is set, use API values
  const hasManual =
    (typeof row.manual_followers === 'number' && row.manual_followers > 0) ||
    (typeof row.manual_views_90d === 'number' && row.manual_views_90d > 0);

  if (row.source === 'instagram_api' && row.followers_count > 0 && !hasManual) {
    return {
      username: row.username || DEFAULT_USERNAME,
      followersCount: row.followers_count,
      views90d: Math.max(0, row.views_90d || 0),
      source: 'instagram_api',
      apiConfigured,
      fetchedAt: row.fetched_at,
    };
  }

  if (hasManual) {
    return {
      username: row.username || DEFAULT_USERNAME,
      followersCount:
        typeof row.manual_followers === 'number' && row.manual_followers > 0
          ? row.manual_followers
          : row.followers_count || DEFAULT_FOLLOWERS,
      views90d:
        typeof row.manual_views_90d === 'number' && row.manual_views_90d > 0
          ? row.manual_views_90d
          : Math.max(0, row.views_90d || 0),
      source: 'manual',
      apiConfigured,
      fetchedAt: row.fetched_at,
    };
  }

  return {
    username: row.username || DEFAULT_USERNAME,
    followersCount: row.followers_count || DEFAULT_FOLLOWERS,
    views90d: Math.max(0, row.views_90d || 0),
    source: row.source === 'instagram_api' ? 'instagram_api' : 'fallback',
    apiConfigured,
    fetchedAt: row.fetched_at,
  };
}

export async function getSocialStats(
  env: Env,
  forceRefresh = false
): Promise<{ publicStats: SocialStatsPublic; adminStats: SocialStatsAdmin }> {
  const envToken = env.INSTAGRAM_ACCESS_TOKEN?.trim() || '';
  const envUserId = env.INSTAGRAM_USER_ID?.trim() || '';

  if (!env.DB) {
    const hasEnv = Boolean(envToken);
    if (hasEnv) {
      const live = await fetchLiveFromMeta(envToken, envUserId);
      if (live.ok) {
        const publicStats: SocialStatsPublic = {
          username: live.username,
          followersCount: live.followersCount || DEFAULT_FOLLOWERS,
          views90d: live.views90d ?? 0,
          source: 'instagram_api',
          apiConfigured: true,
          fetchedAt: new Date().toISOString(),
        };
        return {
          publicStats,
          adminStats: {
            ...publicStats,
            manualFollowers: null,
            manualViews90d: null,
            igUserId: live.igUserId,
            hasDbToken: false,
            hasEnvToken: true,
            tokenExpiresAt: null,
            lastError: '',
          },
        };
      }
    }

    const fallback = formatPublic(null, hasEnv);
    return {
      publicStats: fallback,
      adminStats: {
        ...fallback,
        manualFollowers: null,
        manualViews90d: null,
        igUserId: envUserId,
        hasDbToken: false,
        hasEnvToken: hasEnv,
        tokenExpiresAt: null,
        lastError: '',
      },
    };
  }

  let row = await ensureSocialRow(env.DB);
  const envDigest = await shortDigest(envToken);

  // If user updated INSTAGRAM_ACCESS_TOKEN in Cloudflare Secrets, replace stale stored DB token
  let activeToken = row.ig_access_token?.trim() || '';
  if (envToken && envDigest !== row.env_token_digest) {
    activeToken = envToken;
    await env.DB.prepare(
      `UPDATE social_stats SET ig_access_token = ?, env_token_digest = ?, token_refreshed_at = NULL WHERE id = 'instagram'`
    )
      .bind(envToken, envDigest)
      .run();
    row = await ensureSocialRow(env.DB);
  } else if (!activeToken && envToken) {
    activeToken = envToken;
  }

  const activeUserId = row.ig_user_id?.trim() || envUserId;
  const apiConfigured = Boolean(activeToken);

  const cacheAgeMs = row.fetched_at ? Date.now() - Date.parse(row.fetched_at) : Infinity;
  const cacheFresh = Number.isFinite(cacheAgeMs) && cacheAgeMs >= 0 && cacheAgeMs < CACHE_TTL_MS;

  if (apiConfigured && (forceRefresh || !cacheFresh)) {
    const d1 = env.DB;
    const tokenSnapshot = activeToken;
    const refreshedAtSnapshot = row.token_refreshed_at;
    const fallbackFollowers = row.followers_count;
    const fallbackViews = row.views_90d;

    if (!inFlightIgLiveSync || forceRefresh) {
      inFlightIgLiveSync = (async () => {
        let syncToken = tokenSnapshot;
        const refreshed = await maybeRefreshIgToken(syncToken, refreshedAtSnapshot);
        if (refreshed) {
          syncToken = refreshed.token;
          await d1.prepare(
            `UPDATE social_stats SET ig_access_token = ?, token_refreshed_at = ?, token_expires_at = ? WHERE id = 'instagram'`
          )
            .bind(refreshed.token, refreshed.refreshedAt, refreshed.expiresAt)
            .run();
        }

        const live = await fetchLiveFromMeta(syncToken, activeUserId);
        const nowIso = new Date().toISOString();

        if (live.ok) {
          await d1.prepare(
            `UPDATE social_stats
             SET username = ?, ig_user_id = ?, followers_count = ?, views_90d = ?,
                 source = 'instagram_api', last_error = '', fetched_at = ?
             WHERE id = 'instagram'`
          )
            .bind(
              live.username,
              live.igUserId,
              live.followersCount || fallbackFollowers || DEFAULT_FOLLOWERS,
              live.views90d ?? fallbackViews ?? 0,
              nowIso
            )
            .run();
        } else {
          await d1.prepare(
            `UPDATE social_stats SET last_error = ?, fetched_at = ? WHERE id = 'instagram'`
          )
            .bind(live.error, nowIso)
            .run();
        }
      })().finally(() => {
        inFlightIgLiveSync = null;
      });
    }

    await inFlightIgLiveSync;
    row = await ensureSocialRow(d1);
  }

  const publicStats = formatPublic(row, apiConfigured);
  return {
    publicStats,
    adminStats: {
      ...publicStats,
      manualFollowers: row.manual_followers,
      manualViews90d: row.manual_views_90d,
      igUserId: row.ig_user_id?.trim() || activeUserId,
      hasDbToken: Boolean(row.ig_access_token?.trim()),
      hasEnvToken: Boolean(envToken),
      tokenExpiresAt: row.token_expires_at,
      lastError: row.last_error || '',
    },
  };
}

export async function updateSocialConfig(
  env: Env,
  input: {
    igUserId?: string;
    igAccessToken?: string;
    clearToken?: boolean;
    manualFollowers?: number | null;
    manualViews90d?: number | null;
    syncNow?: boolean;
  }
): Promise<SocialStatsAdmin> {
  if (!env.DB) {
    throw new Error('D1 database is required to save Instagram settings.');
  }
  const row = await ensureSocialRow(env.DB);

  const nextUserId =
    input.igUserId !== undefined ? input.igUserId.trim() : row.ig_user_id;
  const nextToken = input.clearToken
    ? ''
    : input.igAccessToken !== undefined && input.igAccessToken.trim()
      ? input.igAccessToken.trim()
      : row.ig_access_token;

  const nextManualFollowers =
    input.manualFollowers === undefined
      ? row.manual_followers
      : input.manualFollowers !== null && input.manualFollowers > 0
        ? Math.round(input.manualFollowers)
        : null;

  const nextManualViews =
    input.manualViews90d === undefined
      ? row.manual_views_90d
      : input.manualViews90d !== null && input.manualViews90d > 0
        ? Math.round(input.manualViews90d)
        : null;

  await env.DB.prepare(
    `UPDATE social_stats
     SET ig_user_id = ?, ig_access_token = ?, manual_followers = ?, manual_views_90d = ?,
         token_refreshed_at = CASE WHEN ? != '' AND ? != ig_access_token THEN NULL ELSE token_refreshed_at END,
         last_error = CASE WHEN ? != '' AND ? != ig_access_token THEN '' ELSE last_error END
     WHERE id = 'instagram'`
  )
    .bind(
      nextUserId,
      nextToken,
      nextManualFollowers,
      nextManualViews,
      nextToken,
      nextToken,
      nextToken,
      nextToken
    )
    .run();

  const result = await getSocialStats(env, Boolean(input.syncNow || (nextToken && nextToken !== row.ig_access_token)));
  return result.adminStats;
}
