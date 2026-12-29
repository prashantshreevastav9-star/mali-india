const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state_name TEXT NOT NULL,
    pincode TEXT NOT NULL,
    payment_mode TEXT NOT NULL,
    upi_app TEXT,
    upi_utr TEXT,
    items_json TEXT NOT NULL,
    subtotal INTEGER NOT NULL,
    shipping INTEGER NOT NULL,
    total INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    admin_notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders(phone)`,
  `CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    phone TEXT NOT NULL,
    categories_json TEXT NOT NULL,
    booking_date TEXT NOT NULL,
    date_label TEXT NOT NULL,
    time_slot TEXT NOT NULL,
    issue_notes TEXT NOT NULL DEFAULT '',
    upi_app TEXT,
    upi_utr TEXT,
    fee_inr INTEGER NOT NULL DEFAULT 99,
    status TEXT NOT NULL DEFAULT 'pending',
    admin_notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_date_slot ON bookings(booking_date, time_slot, status)`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS indore_enquiries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    area TEXT NOT NULL,
    garden_size TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'new',
    admin_notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_indore_created_at ON indore_enquiries(created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    author_name TEXT NOT NULL,
    city TEXT NOT NULL,
    service_used TEXT NOT NULL,
    rating INTEGER NOT NULL DEFAULT 5,
    quote TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    order_or_booking_ref TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT 'website',
    approved INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_reviews_approved ON reviews(approved, created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS gmb_cache (
    id TEXT PRIMARY KEY,
    place_name TEXT NOT NULL DEFAULT '',
    rating REAL,
    total_ratings INTEGER NOT NULL DEFAULT 0,
    reviews_json TEXT NOT NULL DEFAULT '[]',
    google_maps_uri TEXT NOT NULL DEFAULT '',
    fetched_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS gmb_settings (
    id TEXT PRIMARY KEY,
    place_id TEXT NOT NULL DEFAULT '',
    api_key TEXT NOT NULL DEFAULT '',
    env_key_digest TEXT NOT NULL DEFAULT '',
    last_error TEXT NOT NULL DEFAULT '',
    updated_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS payment_settings (
    id TEXT PRIMARY KEY,
    upi_id TEXT NOT NULL DEFAULT '7610232411-4@ybl',
    payee_name TEXT NOT NULL DEFAULT 'PRASHANT SHRIVASTAVA',
    qr_image_url TEXT NOT NULL DEFAULT './images/mali-india-upi-qr.jpg',
    show_qr INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS social_stats (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL DEFAULT 'mali_india777',
    followers_count INTEGER NOT NULL DEFAULT 72700,
    views_90d INTEGER NOT NULL DEFAULT 0,
    manual_followers INTEGER,
    manual_views_90d INTEGER,
    ig_user_id TEXT NOT NULL DEFAULT '',
    ig_access_token TEXT NOT NULL DEFAULT '',
    env_token_digest TEXT NOT NULL DEFAULT '',
    token_refreshed_at TEXT,
    token_expires_at TEXT,
    source TEXT NOT NULL DEFAULT 'fallback',
    last_error TEXT NOT NULL DEFAULT '',
    fetched_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS rate_limits (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL DEFAULT 1,
    window_start INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS admin_audit_logs (
    id TEXT PRIMARY KEY,
    action TEXT NOT NULL,
    target_type TEXT NOT NULL DEFAULT '',
    target_id TEXT NOT NULL DEFAULT '',
    summary TEXT NOT NULL DEFAULT '',
    client_ip TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_admin_audit_created_at ON admin_audit_logs(created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS founder_expenses (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    amount_inr INTEGER NOT NULL,
    expense_date TEXT NOT NULL,
    vendor TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_founder_expenses_date ON founder_expenses(expense_date DESC, created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS founder_tasks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    area TEXT NOT NULL,
    priority TEXT NOT NULL DEFAULT 'medium',
    status TEXT NOT NULL DEFAULT 'todo',
    due_date TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_founder_tasks_status ON founder_tasks(status, created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS growth_logs (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    log_date TEXT NOT NULL,
    title TEXT NOT NULL,
    channel TEXT NOT NULL DEFAULT '',
    views INTEGER NOT NULL DEFAULT 0,
    clicks_or_shares INTEGER NOT NULL DEFAULT 0,
    saves INTEGER NOT NULL DEFAULT 0,
    follows INTEGER NOT NULL DEFAULT 0,
    skip_rate REAL NOT NULL DEFAULT 0,
    avg_watch_sec REAL NOT NULL DEFAULT 0,
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_growth_logs_date ON growth_logs(log_date DESC, created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS catalog_notes (
    sku_id TEXT PRIMARY KEY,
    stock_qty INTEGER,
    wholesale_cost_inr INTEGER,
    notes TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL
  )`,
];

let schemaPromise: Promise<void> | null = null;

/**
 * Ensures all Mali India D1 tables and indexes exist without requiring manual CLI migrations.
 * Retries automatically if an earlier attempt failed.
 */
export async function ensureSchema(db: D1Database): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = db
      .batch(SCHEMA_STATEMENTS.map((sql) => db.prepare(sql)))
      .then(async () => {
        // Atomic partial unique indexes close race conditions on duplicate UPI UTR submissions
        await db
          .prepare(
            `CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_unique_utr
             ON orders(UPPER(REPLACE(upi_utr, ' ', '')))
             WHERE upi_utr IS NOT NULL AND TRIM(upi_utr) != ''`
          )
          .run()
          .catch(() => {});
        await db
          .prepare(
            `CREATE UNIQUE INDEX IF NOT EXISTS idx_bookings_unique_utr
             ON bookings(UPPER(REPLACE(upi_utr, ' ', '')))
             WHERE upi_utr IS NOT NULL AND TRIM(upi_utr) != ''`
          )
          .run()
          .catch(() => {});
      })
      .catch((err) => {
        schemaPromise = null;
        throw err;
      });
  }
  return schemaPromise;
}

export function generateServerRef(prefix: string): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let suffix = '';
  for (let i = 0; i < bytes.length; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `${prefix}-${suffix}`;
}

function getClientIp(request: Request): string {
  const raw =
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';
  return raw.slice(0, 64);
}

/**
 * Lightweight D1-backed sliding/fixed window rate limiter.
 * Fails open on transient DB errors so real customers are never blocked.
 */
export async function checkRateLimit(
  db: D1Database | undefined,
  bucket: string,
  request: Request,
  limit: number,
  windowMs: number
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  if (!db) return { allowed: true, retryAfterSec: 0 };
  try {
    await ensureSchema(db);
    const key = `${bucket}:${getClientIp(request)}`;
    const now = Date.now();

    const row = await db
      .prepare(
        `INSERT INTO rate_limits (key, count, window_start)
         VALUES (?, 1, ?)
         ON CONFLICT(key) DO UPDATE SET
           count = CASE WHEN (? - window_start) >= ? THEN 1 ELSE count + 1 END,
           window_start = CASE WHEN (? - window_start) >= ? THEN ? ELSE window_start END
         RETURNING count, window_start`
      )
      .bind(key, now, now, windowMs, now, windowMs, now)
      .first<{ count: number; window_start: number }>();

    if (Math.random() < 0.05) {
      const pruneBefore = now - 24 * 60 * 60 * 1000;
      await db
        .prepare(`DELETE FROM rate_limits WHERE window_start < ?`)
        .bind(pruneBefore)
        .run()
        .catch(() => {});
    }

    if (!row) return { allowed: true, retryAfterSec: 0 };
    if (Number(row.count) > limit) {
      const elapsed = Math.max(0, now - Number(row.window_start));
      const retryAfterSec = Math.max(1, Math.ceil((windowMs - elapsed) / 1000));
      return { allowed: false, retryAfterSec };
    }
    return { allowed: true, retryAfterSec: 0 };
  } catch {
    return { allowed: true, retryAfterSec: 0 };
  }
}

export async function clearRateLimit(
  db: D1Database | undefined,
  bucket: string,
  request: Request
): Promise<void> {
  if (!db) return;
  try {
    await db
      .prepare(`DELETE FROM rate_limits WHERE key = ?`)
      .bind(`${bucket}:${getClientIp(request)}`)
      .run();
  } catch {
    // ignore cleanup failures
  }
}

function maskIpForAudit(rawIp: string): string {
  if (!rawIp || rawIp === 'unknown') return 'unknown';
  if (rawIp.includes('.')) {
    const parts = rawIp.split('.');
    return parts.length === 4 ? `${parts[0]}.${parts[1]}.${parts[2]}.x` : rawIp.slice(0, 24);
  }
  if (rawIp.includes(':')) {
    return `${rawIp.split(':').slice(0, 3).join(':')}:…`;
  }
  return rawIp.slice(0, 24);
}

/**
 * Appends an immutable admin audit trail record in D1 without exposing secrets or breaking ops.
 */
export async function recordAdminAuditLog(
  db: D1Database | undefined,
  request: Request,
  entry: {
    action: string;
    targetType?: string;
    targetId?: string;
    summary: string;
  }
): Promise<void> {
  if (!db) return;
  try {
    await ensureSchema(db);
    await db
      .prepare(
        `INSERT INTO admin_audit_logs (id, action, target_type, target_id, summary, client_ip, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        generateServerRef('MI-AUD'),
        entry.action.slice(0, 60),
        (entry.targetType ?? '').slice(0, 40),
        (entry.targetId ?? '').slice(0, 80),
        entry.summary.slice(0, 240),
        maskIpForAudit(getClientIp(request)),
        new Date().toISOString()
      )
      .run();
  } catch {
    // Fail open so telemetry never blocks business actions
  }
}

/**
 * Scheduled D1 housekeeping: prunes expired rate-limit/nonce rows (>24h) and aged audit entries (>90d).
 */
export async function cleanupExpiredD1State(db: D1Database | undefined): Promise<void> {
  if (!db) return;
  try {
    await ensureSchema(db);
    const rateCutoff = Date.now() - 24 * 60 * 60 * 1000;
    const auditCutoff = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString();
    await db.batch([
      db.prepare(`DELETE FROM rate_limits WHERE window_start < ?`).bind(rateCutoff),
      db.prepare(`DELETE FROM admin_audit_logs WHERE created_at < ?`).bind(auditCutoff),
    ]);
  } catch {
    // Ignore transient cleanup failures
  }
}
