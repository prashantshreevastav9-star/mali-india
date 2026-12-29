export interface Env {
  ASSETS: Fetcher;
  DB?: D1Database;
  ADMIN_PASSWORD?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  GOOGLE_PLACES_API_KEY?: string;
  GMB_PLACE_ID?: string;
  GMB_REVIEW_URL?: string;
  INSTAGRAM_ACCESS_TOKEN?: string;
  INSTAGRAM_USER_ID?: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'packed'
  | 'dispatched'
  | 'delivered'
  | 'cancelled';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export type EnquiryStatus = 'new' | 'contacted' | 'scheduled' | 'active' | 'closed';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  shortName: string;
  unit: string;
  price: number;
  quantity: number;
  indoreOnly: boolean;
}

export interface OrderRecord {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  city: string;
  state_name: string;
  pincode: string;
  payment_mode: string;
  upi_app: string | null;
  upi_utr: string | null;
  items_json: string;
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface BookingRecord {
  id: string;
  name: string;
  city: string;
  phone: string;
  categories_json: string;
  booking_date: string;
  date_label: string;
  time_slot: string;
  issue_notes: string;
  upi_app: string | null;
  upi_utr: string | null;
  fee_inr: number;
  status: BookingStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface IndoreEnquiryRecord {
  id: string;
  name: string;
  phone: string;
  area: string;
  garden_size: string;
  notes: string;
  status: EnquiryStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface ReviewRecord {
  id: string;
  author_name: string;
  city: string;
  service_used: string;
  rating: number;
  quote: string;
  phone: string;
  order_or_booking_ref: string;
  source: 'website' | 'google';
  approved: number;
  created_at: string;
}

export interface PublicReviewItem {
  id: string;
  authorName: string;
  authorPhotoUrl?: string;
  authorProfileUrl?: string;
  relativeTime?: string;
  city: string;
  serviceUsed: string;
  rating: number;
  quote: string;
  ratingOnly?: boolean;
  ownerReply?: string;
  source: 'website' | 'google';
  verified: boolean;
  pinnedTop?: boolean;
  createdAt: string;
}

export interface GmbSummary {
  configured: boolean;
  placeName: string | null;
  rating: number | null;
  totalRatings: number;
  reviewUrl: string | null;
  mapsUri: string | null;
  reviews: PublicReviewItem[];
}

export interface GmbAdminStats extends GmbSummary {
  placeId: string;
  hasDbKey: boolean;
  hasEnvKey: boolean;
  fetchedAt: string | null;
  lastError: string;
}

export type PaymentProvider = 'manual' | 'paytm_business' | 'phonepe_pg';

export interface PaymentConfig {
  provider: PaymentProvider;
  autoVerifyEnabled: boolean;
  upiId: string;
  payeeName: string;
  qrImageUrl: string;
  showQr: boolean;
  updatedAt: string | null;
}

export interface AdminPaymentConfig extends PaymentConfig {
  paytmMid: string;
  phonepeClientId: string;
  phonepeClientVersion: string;
  phonepeEnvironment: 'sandbox' | 'production';
  hasPhonepeSecret: boolean;
}

export interface SocialStatsPublic {
  username: string;
  followersCount: number;
  views90d: number;
  source: 'instagram_api' | 'manual' | 'fallback';
  apiConfigured: boolean;
  fetchedAt: string | null;
}

export interface SocialStatsAdmin extends SocialStatsPublic {
  manualFollowers: number | null;
  manualViews90d: number | null;
  igUserId: string;
  hasDbToken: boolean;
  hasEnvToken: boolean;
  tokenExpiresAt: string | null;
  lastError: string;
}

export interface AdminAuditLogRecord {
  id: string;
  action: string;
  target_type: string;
  target_id: string;
  summary: string;
  client_ip: string;
  created_at: string;
}

export interface FounderExpenseRecord {
  id: string;
  category: string;
  title: string;
  amount_inr: number;
  expense_date: string;
  vendor: string;
  notes: string;
  created_at: string;
}

export interface FounderTaskRecord {
  id: string;
  title: string;
  area: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'doing' | 'done';
  due_date: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface GrowthLogRecord {
  id: string;
  kind: 'reel' | 'google';
  log_date: string;
  title: string;
  channel: string;
  views: number;
  clicks_or_shares: number;
  saves: number;
  follows: number;
  skip_rate: number;
  avg_watch_sec: number;
  notes: string;
  created_at: string;
}

export interface CatalogNoteRecord {
  sku_id: string;
  stock_qty: number | null;
  wholesale_cost_inr: number | null;
  notes: string;
  updated_at: string;
}
