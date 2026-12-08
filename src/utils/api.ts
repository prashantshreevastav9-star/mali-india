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
  items: Array<{ productId: string; quantity: number }>;
}): Promise<ApiResult<CreateOrderResponse>> {
  return requestApi<CreateOrderResponse>('/api/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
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
  },
  keepalive = false
): Promise<ApiResult<CreateBookingResponse>> {
  return requestApi<CreateBookingResponse>('/api/bookings', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive,
  });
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
}): Promise<ApiResult<CreateIndoreEnquiryResponse>> {
  return requestApi<CreateIndoreEnquiryResponse>('/api/indore-enquiries', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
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
}): Promise<ApiResult<{ ok: true; reviewId: string; message: string }>> {
  return requestApi('/api/reviews', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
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

export interface PaymentConfig {
  upiId: string;
  payeeName: string;
  qrImageUrl: string;
  showQr: boolean;
  updatedAt?: string | null;
}

export const DEFAULT_PAYMENT_CONFIG: PaymentConfig = {
  upiId: '7610232411-4@ybl',
  payeeName: 'PRASHANT SHRIVASTAVA',
  qrImageUrl: './images/mali-india-upi-qr.jpg',
  showQr: true,
  updatedAt: null,
};

export function fetchPaymentConfigApi(): Promise<
  ApiResult<{ ok: true; payment: PaymentConfig }>
> {
  return requestApi('/api/payment-config');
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
  paymentConfig?: PaymentConfig;
  stats: {
    totalOrders: number;
    pendingOrders: number;
    confirmedOrdersCount?: number;
    confirmedRevenueInr?: number;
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
  }
): Promise<ApiResult<{ ok: true; paymentConfig: PaymentConfig }>> {
  return requestApi('/api/admin/payment-settings', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}
