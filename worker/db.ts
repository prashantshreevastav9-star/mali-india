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
      .then(() => undefined)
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
