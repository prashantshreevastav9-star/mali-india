export interface ApiResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
  code?: string;
  unavailable?: boolean;
  status: number;
}

async function requestApi<T>(
  path: string,
  options?: RequestInit
): Promise<ApiResult<T>> {
  try {
    const res = await fetch(path, { cache: 'no-store', ...options });
    const contentType = res.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        unavailable: true,
        status: res.status,
        error: 'Backend API unavailable on this host.',
      };
    }

    const payload = (await res.json()) as T & { ok?: boolean; error?: string; code?: string };
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        error: payload.error || `Request failed (${res.status})`,
        code: payload.code,
      };
    }

    return { ok: true, status: res.status, data: payload };
  } catch {
    return {
      ok: false,
      unavailable: true,
      status: 0,
      error: 'Unable to reach Mali India server right now.',
    };
  }
}

let cachedTokenPromise: Promise<{
  token: string;
  minDelayMs: number;
  fetchedAt: number;
} | null> | null = null;

/**
 * Fetches and caches a short-lived HMAC anti-bot token when a user opens a form.
 */
export function prefetchFormToken(forceRefresh = false): Promise<{
  token: string;
  minDelayMs: number;
  fetchedAt: number;
} | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!forceRefresh && cachedTokenPromise) return cachedTokenPromise;

  cachedTokenPromise = fetch('/api/form-token', { cache: 'no-store' })
    .then(async (res) => {
      if (!res.ok) return null;
      const json = (await res.json()) as {
        ok?: boolean;
        token?: string;
        minDelayMs?: number;
      };
      if (!json.ok || !json.token) return null;
      return {
        token: json.token,
        minDelayMs: typeof json.minDelayMs === 'number' ? json.minDelayMs : 0,
        fetchedAt: Date.now(),
      };
    })
    .catch(() => null);

  return cachedTokenPromise;
}

async function submitGuardedPost<T>(
  path: string,
  payload: Record<string, unknown>,
  keepalive = false
): Promise<ApiResult<T>> {
  const tokenInfo = await prefetchFormToken();
  if (!keepalive && tokenInfo && tokenInfo.minDelayMs > 0) {
    const elapsed = Date.now() - tokenInfo.fetchedAt;
    if (elapsed < tokenInfo.minDelayMs) {
      await new Promise((r) => setTimeout(r, tokenInfo.minDelayMs - elapsed + 30));
    }
  }

  const sendWith = (token?: string) =>
    requestApi<T>(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(token ? { ...payload, _formToken: token } : payload),
      keepalive,
    });

  const res = await sendWith(tokenInfo?.token);
  if (res.ok) {
    cachedTokenPromise = null;
    if (!keepalive) void prefetchFormToken(true);
    return res;
  }

  if (
    !keepalive &&
    (res.code === 'FORM_TOKEN_INVALID' ||
      res.code === 'FORM_TOKEN_USED' ||
      res.code === 'SUBMIT_TOO_FAST')
  ) {
    const fresh = await prefetchFormToken(true);
    if (fresh) {
      const elapsed = Date.now() - fresh.fetchedAt;
      const waitMs = Math.max(0, fresh.minDelayMs - elapsed + 50);
      if (waitMs > 0) await new Promise((r) => setTimeout(r, waitMs));
      const retryRes = await sendWith(fresh.token);
      if (retryRes.ok) {
        cachedTokenPromise = null;
        void prefetchFormToken(true);
      }
      return retryRes;
    }
  }

  return res;
}

if (typeof window !== 'undefined') {
  void prefetchFormToken();
}

export interface ServerOrderItem {
  productId: string;
  name: string;
  shortName: string;
  unit: string;
  price: number;
  quantity: number;
  indoreOnly: boolean;
}

export interface CreateOrderResponse {
  ok: true;
  serverSaved: boolean;
  alreadyPlaced?: boolean;
  order: {
    orderId: string;
    customerName: string;
    phone: string;
    address: string;
    city: string;
    pincode: string;
    paymentMethod: string;
    upiApp?: string;
    upiUtr?: string;
    items: ServerOrderItem[];
    subtotal: number;
    shipping: number;
    baseShipping?: number;
    total: number;
    status: string;
    createdAt: string;
  };
}

export function createOrderApi(payload: {
  customerName: string;
  phone: string;
  address: string;
  city: string;
  stateName: string;
  pincode: string;
  paymentMode: string;
  upiApp?: string;
  upiUtr?: string;
  _hp?: string;
  items: Array<{ productId: string; quantity: number }>;
}): Promise<ApiResult<CreateOrderResponse>> {
  return submitGuardedPost<CreateOrderResponse>('/api/orders', payload);
}

export interface TrackOrderResponse {
  ok: true;
  order: {
    orderId: string;
    customerName: string;
    city: string;
    pincode: string;
    paymentMode: string;
    upiApp: string | null;
    items: ServerOrderItem[];
    subtotal: number;
    shipping: number;
    baseShipping?: number;
    total: number;
    status: string;
    trackingNote: string;
    createdAt: string;
    updatedAt: string;
  };
}

export function trackOrderApi(
  ref: string,
  phone: string
): Promise<ApiResult<TrackOrderResponse>> {
  const qs = new URLSearchParams({ ref: ref.trim(), phone: phone.trim() });
  return requestApi<TrackOrderResponse>(`/api/orders/track?${qs.toString()}`);
}

export function fetchBookedSlotsApi(
  date: string
): Promise<ApiResult<{ ok: true; date: string; bookedSlots: string[]; databaseConnected: boolean }>> {
  const qs = new URLSearchParams({ date });
  return requestApi(`/api/bookings/slots?${qs.toString()}`);
}

export interface CreateBookingResponse {
  ok: true;
  serverSaved: boolean;
  alreadyBooked?: boolean;
  booking: {
    bookingId: string;
    bookingDate: string;
    dateLabel: string;
    timeSlot: string;
    feeInr: number;
    status: string;
    createdAt: string;
  };
}

export function createBookingApi(
  payload: {
    name: string;
    city: string;
    phone: string;
    categories: string[];
    bookingDate: string;
    dateLabel: string;
    timeSlot: string;
    issueNotes: string;
    upiApp?: string;
    upiUtr?: string;
    _hp?: string;
  },
  keepalive = false
): Promise<ApiResult<CreateBookingResponse>> {
  return submitGuardedPost<CreateBookingResponse>('/api/bookings', payload, keepalive);
}

export interface CreateIndoreEnquiryResponse {
  ok: true;
  serverSaved: boolean;
  enquiry: {
    enquiryId: string;
    name: string;
    area: string;
    gardenSize: string;
    status: string;
    createdAt: string;
  };
}

export function createIndoreEnquiryApi(payload: {
  name: string;
  phone: string;
  area: string;
  gardenSize: string;
  notes: string;
  _hp?: string;
}): Promise<ApiResult<CreateIndoreEnquiryResponse>> {
  return submitGuardedPost<CreateIndoreEnquiryResponse>('/api/indore-enquiries', payload);
}

export interface PublicReview {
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
  createdAt: string;
}

export interface PublicReviewsResponse {
  ok: true;
  databaseConnected: boolean;
  gmb: {
    configured: boolean;
    placeName: string | null;
    rating: number | null;
    totalRatings: number;
    reviewUrl: string | null;
    mapsUri?: string | null;
  };
  reviews: PublicReview[];
}

export function fetchPublicReviewsApi(): Promise<ApiResult<PublicReviewsResponse>> {
  return requestApi<PublicReviewsResponse>('/api/reviews');
}

export function submitReviewApi(payload: {
  authorName: string;
  city: string;
  serviceUsed: string;
  rating: number;
  quote: string;
  phone?: string;
  orderOrBookingRef?: string;
  _hp?: string;
}): Promise<ApiResult<{ ok: true; reviewId: string; message: string }>> {
  return submitGuardedPost('/api/reviews', payload);
}

export interface PublicSocialStats {
  username: string;
  followersCount: number;
  views90d: number;
  source: 'instagram_api' | 'manual' | 'fallback';
  apiConfigured: boolean;
  fetchedAt: string | null;
}

export interface AdminSocialStats extends PublicSocialStats {
  manualFollowers: number | null;
  manualViews90d: number | null;
  igUserId: string;
  hasDbToken: boolean;
  hasEnvToken: boolean;
  tokenExpiresAt: string | null;
  lastError: string;
}

export function fetchSocialStatsApi(): Promise<
  ApiResult<{ ok: true; social: PublicSocialStats }>
> {
  return requestApi('/api/social-stats');
}

export type PaymentProvider = 'manual' | 'paytm_business' | 'phonepe_pg';

export interface PaymentConfig {
  provider?: PaymentProvider;
  autoVerifyEnabled?: boolean;
  upiId: string;
  payeeName: string;
  qrImageUrl: string;
  showQr: boolean;
  updatedAt?: string | null;
}

export interface AdminPaymentConfig extends PaymentConfig {
  provider: PaymentProvider;
  autoVerifyEnabled: boolean;
  paytmMid: string;
  phonepeClientId: string;
  phonepeClientVersion: string;
  phonepeEnvironment: 'sandbox' | 'production';
  hasPhonepeSecret: boolean;
}

export const DEFAULT_PAYMENT_CONFIG: PaymentConfig = {
  provider: 'manual',
  autoVerifyEnabled: false,
  upiId: '7610232411-4@ybl',
  payeeName: 'PRASHANT SHRIVASTAVA',
  qrImageUrl: '/images/mali-india-upi-qr.jpg',
  showQr: true,
  updatedAt: null,
};

export function fetchPaymentConfigApi(): Promise<
  ApiResult<{ ok: true; payment: PaymentConfig }>
> {
  return requestApi('/api/payment-config');
}

export interface PaymentStatusResponse {
  ok: true;
  kind: 'order' | 'booking';
  ref: string;
  status: string;
  amountInr: number;
  upiUtr: string | null;
  provider: PaymentProvider;
  autoVerifyEnabled: boolean;
  createdAt: string;
  expiresAt: string | null;
}

export function fetchPaymentStatusApi(
  kind: 'order' | 'booking',
  ref: string,
  phone: string
): Promise<ApiResult<PaymentStatusResponse>> {
  const qs = new URLSearchParams({ kind, ref: ref.trim(), phone: phone.trim() });
  return requestApi<PaymentStatusResponse>(`/api/payments/status?${qs.toString()}`);
}

export function submitPaymentUtrApi(payload: {
  kind: 'order' | 'booking';
  ref: string;
  phone: string;
  utr: string;
}): Promise<
  ApiResult<{
    ok: true;
    kind: 'order' | 'booking';
    ref: string;
    upiUtr: string;
    status: string;
    autoVerified: boolean;
  }>
> {
  return submitGuardedPost('/api/payments/submit-utr', payload);
}

// --- Admin APIs ---

export interface AdminOrderRow {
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
  items: ServerOrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface AdminBookingRow {
  id: string;
  name: string;
  city: string;
  phone: string;
  categories: string[];
  booking_date: string;
  date_label: string;
  time_slot: string;
  issue_notes: string;
  upi_app: string | null;
  upi_utr: string | null;
  fee_inr: number;
  status: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface AdminEnquiryRow {
  id: string;
  name: string;
  phone: string;
  area: string;
  garden_size: string;
  notes: string;
  status: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface AdminReviewRow {
  id: string;
  author_name: string;
  city: string;
  service_used: string;
  rating: number;
  quote: string;
  phone: string;
  order_or_booking_ref: string;
  source: string;
  approved: number;
  created_at: string;
}

export interface GmbAdminStats {
  configured: boolean;
  placeName: string | null;
  rating: number | null;
  totalRatings: number;
  reviewUrl: string | null;
  mapsUri: string | null;
  reviews: PublicReview[];
  placeId: string;
  hasDbKey: boolean;
  hasEnvKey: boolean;
  fetchedAt: string | null;
  lastError: string;
}

export interface AdminOverviewResponse {
  ok: true;
  integrations: {
    databaseConnected: boolean;
    telegramConfigured: boolean;
    gmbConfigured: boolean;
    gmbKeyConfigured?: boolean;
    gmbReviewUrl?: string | null;
    gmbPlaceId?: string | null;
    instagramApiConfigured?: boolean;
  };
  socialStats?: AdminSocialStats;
  gmbStats?: GmbAdminStats;
  paymentConfig?: AdminPaymentConfig;
  stats: {
    totalOrders: number;
    pendingOrders: number;
    confirmedOrdersCount?: number;
    confirmedRevenueInr?: number;
    confirmedConsultRevenueInr?: number;
    totalLoggedExpensesInr?: number;
    pendingValueInr?: number;
    totalRevenueInr: number;
    totalBookings: number;
    pendingBookings: number;
    totalEnquiries: number;
    pendingReviews: number;
    loadedLimit?: number;
  };
  orders: AdminOrderRow[];
  bookings: AdminBookingRow[];
  enquiries: AdminEnquiryRow[];
  reviews: AdminReviewRow[];
  auditLogs?: AdminAuditLogRow[];
  expenses?: FounderExpenseRow[];
  tasks?: FounderTaskRow[];
  growthLogs?: GrowthLogRow[];
  catalogNotes?: CatalogNoteRow[];
}

export interface FounderExpenseRow {
  id: string;
  category: string;
  title: string;
  amount_inr: number;
  expense_date: string;
  vendor: string;
  notes: string;
  created_at: string;
}

export interface FounderTaskRow {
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

export interface GrowthLogRow {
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

export interface CatalogNoteRow {
  sku_id: string;
  stock_qty: number | null;
  wholesale_cost_inr: number | null;
  notes: string;
  updated_at: string;
}

export interface AdminAuditLogRow {
  id: string;
  action: string;
  target_type: string;
  target_id: string;
  summary: string;
  client_ip: string;
  created_at: string;
}

export function adminLoginApi(
  password: string
): Promise<ApiResult<{ ok: true; token: string; expiresAt: string }>> {
  return requestApi('/api/admin/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ password }),
  });
}

export function fetchAdminOverviewApi(
  token: string,
  limit?: number | 'all'
): Promise<ApiResult<AdminOverviewResponse>> {
  const qs = limit !== undefined ? `?limit=${encodeURIComponent(String(limit))}` : '';
  return requestApi(`/api/admin/overview${qs}`, {
    headers: { authorization: `Bearer ${token}` },
  });
}

export function updateAdminRecordApi(
  token: string,
  resource: 'orders' | 'bookings' | 'indore-enquiries',
  id: string,
  payload: { status: string; adminNotes?: string }
): Promise<ApiResult<{ ok: true; id: string; status: string }>> {
  return requestApi(`/api/admin/${resource}/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}

export function deleteAdminRecordApi(
  token: string,
  resource: 'orders' | 'bookings' | 'indore-enquiries',
  id: string
): Promise<ApiResult<{ ok: true; id: string; deleted: boolean }>> {
  return requestApi(`/api/admin/${resource}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { authorization: `Bearer ${token}` },
  });
}

export function moderateAdminReviewApi(
  token: string,
  id: string,
  approved: boolean
): Promise<ApiResult<{ ok: true; id: string; approved: boolean }>> {
  return requestApi(`/api/admin/reviews/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ approved }),
  });
}

export function deleteAdminReviewApi(
  token: string,
  id: string
): Promise<ApiResult<{ ok: true; id: string; deleted: boolean }>> {
  return requestApi(`/api/admin/reviews/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { authorization: `Bearer ${token}` },
  });
}

export function updateAdminSocialStatsApi(
  token: string,
  payload: {
    igUserId?: string;
    igAccessToken?: string;
    clearToken?: boolean;
    manualFollowers?: number | null;
    manualViews90d?: number | null;
    syncNow?: boolean;
  }
): Promise<ApiResult<{ ok: true; socialStats: AdminSocialStats }>> {
  return requestApi('/api/admin/social-stats', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}

export function updateAdminGmbSettingsApi(
  token: string,
  payload: {
    googlePlacesApiKey?: string;
    placeId?: string;
    clearKey?: boolean;
    syncNow?: boolean;
  }
): Promise<ApiResult<{ ok: true; gmbStats: GmbAdminStats }>> {
  return requestApi('/api/admin/gmb-settings', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}

export function updateAdminPaymentSettingsApi(
  token: string,
  payload: {
    upiId?: string;
    payeeName?: string;
    qrImageUrl?: string;
    showQr?: boolean;
    provider?: PaymentProvider;
    paytmMid?: string;
    phonepeClientId?: string;
    phonepeClientSecret?: string;
    phonepeClientVersion?: string;
    phonepeEnvironment?: 'sandbox' | 'production';
    clearProviderSecrets?: boolean;
  }
): Promise<ApiResult<{ ok: true; paymentConfig: AdminPaymentConfig }>> {
  return requestApi('/api/admin/payment-settings', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}

export function createAdminExpenseApi(
  token: string,
  payload: {
    category: string;
    title: string;
    amountInr: number;
    expenseDate: string;
    vendor?: string;
    notes?: string;
  }
): Promise<ApiResult<{ ok: true; expense: FounderExpenseRow }>> {
  return requestApi('/api/admin/expenses', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function deleteAdminExpenseApi(
  token: string,
  id: string
): Promise<ApiResult<{ ok: true; id: string }>> {
  return requestApi(`/api/admin/expenses/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { authorization: `Bearer ${token}` },
  });
}

export function createAdminTaskApi(
  token: string,
  payload: {
    title: string;
    area: string;
    priority: 'high' | 'medium' | 'low';
    dueDate?: string;
    notes?: string;
  }
): Promise<ApiResult<{ ok: true; task: FounderTaskRow }>> {
  return requestApi('/api/admin/tasks', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function updateAdminTaskApi(
  token: string,
  id: string,
  payload: { status?: 'todo' | 'doing' | 'done'; priority?: 'high' | 'medium' | 'low'; notes?: string }
): Promise<ApiResult<{ ok: true; id: string }>> {
  return requestApi(`/api/admin/tasks/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function deleteAdminTaskApi(
  token: string,
  id: string
): Promise<ApiResult<{ ok: true; id: string }>> {
  return requestApi(`/api/admin/tasks/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { authorization: `Bearer ${token}` },
  });
}

export function createAdminGrowthLogApi(
  token: string,
  payload: {
    kind: 'reel' | 'google';
    logDate: string;
    title: string;
    channel?: string;
    views: number;
    clicksOrShares: number;
    saves: number;
    follows: number;
    skipRate: number;
    avgWatchSec: number;
    notes?: string;
  }
): Promise<ApiResult<{ ok: true; log: GrowthLogRow }>> {
  return requestApi('/api/admin/growth-logs', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export function deleteAdminGrowthLogApi(
  token: string,
  id: string
): Promise<ApiResult<{ ok: true; id: string }>> {
  return requestApi(`/api/admin/growth-logs/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { authorization: `Bearer ${token}` },
  });
}

export function upsertAdminCatalogNoteApi(
  token: string,
  payload: {
    skuId: string;
    stockQty: number | null;
    wholesaleCostInr: number | null;
    notes: string;
  }
): Promise<ApiResult<{ ok: true; note: CatalogNoteRow }>> {
  return requestApi('/api/admin/catalog-notes', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}
