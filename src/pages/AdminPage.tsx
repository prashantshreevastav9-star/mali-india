import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Database,
  Lock,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Star,
  Trash2,
} from 'lucide-react';
import { formatINR } from '../utils/format';
import {
  adminLoginApi,
  deleteAdminReviewApi,
  fetchAdminOverviewApi,
  moderateAdminReviewApi,
  updateAdminRecordApi,
  type AdminBookingRow,
  type AdminEnquiryRow,
  type AdminOrderRow,
  type AdminOverviewResponse,
  type AdminReviewRow,
} from '../utils/api';

const TOKEN_STORAGE_KEY = 'mali_india_admin_token_v1';

const ORDER_STATUSES = ['pending', 'confirmed', 'packed', 'dispatched', 'delivered', 'cancelled'];
const BOOKING_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];
const ENQUIRY_STATUSES = ['new', 'contacted', 'scheduled', 'active', 'closed'];

type AdminTab = 'orders' | 'bookings' | 'enquiries' | 'reviews';

function loadSavedToken(): string {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export const AdminPage: React.FC = () => {
  const [token, setToken] = useState<string>(loadSavedToken);
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [data, setData] = useState<AdminOverviewResponse | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [orderDrafts, setOrderDrafts] = useState<Record<string, { status: string; notes: string }>>({});
  const [bookingDrafts, setBookingDrafts] = useState<
    Record<string, { status: string; notes: string }>
  >({});
  const [enquiryDrafts, setEnquiryDrafts] = useState<
    Record<string, { status: string; notes: string }>
  >({});

  const showNotice = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const handleLogout = useCallback(() => {
    setToken('');
    setData(null);
    try {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // ignore storage error
    }
  }, []);

  const loadOverview = useCallback(
    async (authToken: string) => {
      if (!authToken) return;
      setLoadingData(true);
      setDataError(null);
      const res = await fetchAdminOverviewApi(authToken);
      setLoadingData(false);

      if (res.ok && res.data) {
        setData(res.data);
        const oMap: Record<string, { status: string; notes: string }> = {};
        res.data.orders.forEach((o) => {
          oMap[o.id] = { status: o.status, notes: o.admin_notes || '' };
        });
        setOrderDrafts(oMap);

        const bMap: Record<string, { status: string; notes: string }> = {};
        res.data.bookings.forEach((b) => {
          bMap[b.id] = { status: b.status, notes: b.admin_notes || '' };
        });
        setBookingDrafts(bMap);

        const eMap: Record<string, { status: string; notes: string }> = {};
        res.data.enquiries.forEach((eq) => {
          eMap[eq.id] = { status: eq.status, notes: eq.admin_notes || '' };
        });
        setEnquiryDrafts(eMap);
        return;
      }

      if (res.status === 401) {
        handleLogout();
        setLoginError(res.error || 'Session expired. Please sign in again.');
        return;
      }

      setDataError(res.error || 'Could not load admin dashboard.');
    },
    [handleLogout]
  );

  useEffect(() => {
    if (token) {
      void loadOverview(token);
    }
  }, [token, loadOverview]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim() || loginLoading) return;
    setLoginLoading(true);
    setLoginError(null);
    const res = await adminLoginApi(password.trim());
    setLoginLoading(false);

    if (res.ok && res.data) {
      setToken(res.data.token);
      setPassword('');
      try {
        window.localStorage.setItem(TOKEN_STORAGE_KEY, res.data.token);
      } catch {
        // ignore storage error
      }
      return;
    }

    setLoginError(res.error || 'Login failed.');
  };

  const saveRecord = async (
    resource: 'orders' | 'bookings' | 'indore-enquiries',
    id: string,
    draft: { status: string; notes: string }
  ) => {
    setSavingId(id);
    const res = await updateAdminRecordApi(token, resource, id, {
      status: draft.status,
      adminNotes: draft.notes,
    });
    setSavingId(null);
    if (res.ok) {
      showNotice(`Saved ${id} (${draft.status})`);
      void loadOverview(token);
    } else {
      showNotice(res.error || 'Update failed.');
    }
  };

  const handleReviewModerate = async (review: AdminReviewRow, approved: boolean) => {
    setSavingId(review.id);
    const res = await moderateAdminReviewApi(token, review.id, approved);
    setSavingId(null);
    if (res.ok) {
      showNotice(approved ? `Published review by ${review.author_name}` : 'Review hidden');
      void loadOverview(token);
    } else {
      showNotice(res.error || 'Could not update review.');
    }
  };

  const handleReviewDelete = async (id: string) => {
    setSavingId(id);
    const res = await deleteAdminReviewApi(token, id);
    setSavingId(null);
    if (res.ok) {
      showNotice(`Deleted review ${id}`);
      void loadOverview(token);
    }
  };

  if (!token) {
    return (
      <div className="py-10 sm:py-16">
        <div className="mx-auto max-w-md px-4">
          <div className="courtyard-card rounded-3xl p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0C472D]">
              <Lock className="h-3.5 w-3.5 text-[#DF9D26]" />
              <span>Owner Console</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-medium text-[#0C472D]">
              Mali India Admin
            </h1>
            <p className="mt-1.5 text-xs text-[#4A5951]">
              Sign in with your <code className="text-[#0C472D]">ADMIN_PASSWORD</code> configured in
              Cloudflare Worker Settings.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-pass" className="block text-xs font-medium text-[#1C2621]">
                  Admin Password
                </label>
                <input
                  id="admin-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin secret password"
                  className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                />
              </div>

              {loginError && (
                <div className="flex items-start gap-2 rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3.5 py-2.5 text-xs text-[#8E1B24]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full rounded-full bg-[#0C472D] px-6 py-3 text-sm font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
              >
                {loginLoading ? 'Verifying...' : 'Open Dashboard'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-3xl font-medium text-[#0C472D]">
              Mali India Owner Panel
            </h1>
            <p className="text-xs text-[#4A5951]">
              Manage Pan-India Orders, ₹99 Video Slots, Indore Visits & Customer Reviews
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadOverview(token)}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2 text-xs font-semibold text-[#0C472D]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#8E1B24]/30 bg-[#FFFDF8] px-3.5 py-2 text-xs font-semibold text-[#8E1B24]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {toast && (
          <div className="rounded-xl border border-[#0C472D]/30 bg-[#0C472D] px-4 py-2.5 text-xs font-semibold text-[#F7F5EE]">
            ✓ {toast}
          </div>
        )}

        {dataError && (
          <div className="rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-4 py-3 text-xs font-medium text-[#8E1B24]">
            {dataError}
          </div>
        )}

        {data && (
          <>
            {/* Live Integration Status Strip */}
            <div className="flex flex-wrap gap-2 rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-3.5 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                  data.integrations.databaseConnected
                    ? 'bg-[#0C472D]/10 text-[#0C472D]'
                    : 'bg-[#DF9D26]/20 text-[#8E1B24]'
                }`}
              >
                <Database className="h-3.5 w-3.5" />
                {data.integrations.databaseConnected
                  ? 'D1 Database: Connected'
                  : 'D1 Database: Pending DB ID in wrangler.jsonc'}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                  data.integrations.telegramConfigured
                    ? 'bg-[#0C472D]/10 text-[#0C472D]'
                    : 'bg-[#EDEAE0] text-[#4A5951]'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {data.integrations.telegramConfigured
                  ? 'Telegram Alerts: Active'
                  : 'Telegram Alerts: Optional (Set Secrets)'}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                  data.integrations.gmbConfigured
                    ? 'bg-[#0C472D]/10 text-[#0C472D]'
                    : 'bg-[#EDEAE0] text-[#4A5951]'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {data.integrations.gmbConfigured
                  ? 'Google GMB Reviews: Syncing'
                  : 'Google GMB Sync: Pending Place ID'}
              </span>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="courtyard-card rounded-2xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">Orders</p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
                  {data.stats.totalOrders}{' '}
                  <span className="text-xs font-sans font-normal text-[#A84A2D]">
                    ({data.stats.pendingOrders} pending)
                  </span>
                </p>
              </div>
              <div className="courtyard-card rounded-2xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">Order Value</p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
                  {formatINR(data.stats.totalRevenueInr)}
                </p>
              </div>
              <div className="courtyard-card rounded-2xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">
                  ₹99 Consults
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
                  {data.stats.totalBookings}{' '}
                  <span className="text-xs font-sans font-normal text-[#A84A2D]">
                    ({data.stats.pendingBookings} pending)
                  </span>
                </p>
              </div>
              <div className="courtyard-card rounded-2xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">
                  Indore & Reviews
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
                  {data.stats.totalEnquiries} leads • {data.stats.pendingReviews} rev. pending
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['orders', `Orders (${data.orders.length})`],
                  ['bookings', `₹99 Video Calls (${data.bookings.length})`],
                  ['enquiries', `Indore Leads (${data.enquiries.length})`],
                  ['reviews', `Reviews (${data.reviews.length})`],
                ] as const
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setActiveTab(tabKey)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    activeTab === tabKey
                      ? 'bg-[#0C472D] text-[#F7F5EE]'
                      : 'border border-[#DCD6C8] bg-[#FFFDF8] text-[#1C2621]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Tab Panels */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {data.orders.length === 0 ? (
                  <p className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-6 text-center text-xs text-[#4A5951]">
                    No orders recorded yet.
                  </p>
                ) : (
                  data.orders.map((order: AdminOrderRow) => {
                    const draft = orderDrafts[order.id] ?? {
                      status: order.status,
                      notes: order.admin_notes || '',
                    };
                    return (
                      <div
                        key={order.id}
                        className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-4 sm:p-5 space-y-3 text-xs"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#DCD6C8] pb-3">
                          <div>
                            <p className="font-serif text-lg font-semibold text-[#0C472D]">
                              {order.id} • {formatINR(order.total)}
                            </p>
                            <p className="text-[#4A5951]">
                              {order.customer_name} •{' '}
                              <a href={`tel:+91${order.phone}`} className="underline text-[#0C472D]">
                                {order.phone}
                              </a>{' '}
                              •{' '}
                              <a
                                href={`https://wa.me/91${order.phone}?text=${encodeURIComponent(
                                  `Namaste ${order.customer_name}, update on your Mali India Order ${order.id}:`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#0C472D] underline"
                              >
                                <MessageCircle className="h-3 w-3" /> WhatsApp
                              </a>
                            </p>
                            <p className="mt-1 text-[#1C2621]">
                              {order.address}, {order.city}, {order.state_name} — {order.pincode}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="rounded-full bg-[#EDEAE0] px-2.5 py-0.5 font-semibold text-[#0C472D]">
                              {order.payment_mode}
                              {order.upi_app ? ` (${order.upi_app})` : ''}
                            </span>
                            {order.upi_utr && (
                              <p className="mt-1 font-mono text-[11px] text-[#A84A2D]">
                                UTR: {order.upi_utr}
                              </p>
                            )}
                            <p className="mt-1 text-[11px] text-[#4A5951]">
                              {new Date(order.created_at).toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>

                        <ul className="space-y-1 text-[#4A5951]">
                          {order.items.map((it) => (
                            <li key={it.productId} className="flex justify-between">
                              <span>
                                {it.shortName} × {it.quantity}
                              </span>
                              <span>{formatINR(it.price * it.quantity)}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-12">
                          <select
                            aria-label="Order Status"
                            value={draft.status}
                            onChange={(e) =>
                              setOrderDrafts((prev) => ({
                                ...prev,
                                [order.id]: { ...draft, status: e.target.value },
                              }))
                            }
                            className="sm:col-span-3 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs font-semibold text-[#0C472D]"
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st.toUpperCase()}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={draft.notes}
                            onChange={(e) =>
                              setOrderDrafts((prev) => ({
                                ...prev,
                                [order.id]: { ...draft, notes: e.target.value },
                              }))
                            }
                            placeholder="Courier / AWB Tracking Note (visible to customer on #/track)"
                            className="sm:col-span-7 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                          />
                          <button
                            type="button"
                            disabled={savingId === order.id}
                            onClick={() => void saveRecord('orders', order.id, draft)}
                            className="sm:col-span-2 rounded-full bg-[#0C472D] px-4 py-2 font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
                          >
                            {savingId === order.id ? 'Saving...' : 'Save'}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-4">
                {data.bookings.length === 0 ? (
                  <p className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-6 text-center text-xs text-[#4A5951]">
                    No ₹99 bookings recorded yet.
                  </p>
                ) : (
                  data.bookings.map((b: AdminBookingRow) => {
                    const draft = bookingDrafts[b.id] ?? {
                      status: b.status,
                      notes: b.admin_notes || '',
                    };
                    return (
                      <div
                        key={b.id}
                        className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-4 sm:p-5 space-y-3 text-xs"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="font-serif text-lg font-semibold text-[#0C472D]">
                              {b.id} • {b.date_label} ({b.time_slot})
                            </p>
                            <p className="text-[#4A5951]">
                              {b.name} ({b.city}) •{' '}
                              <a href={`tel:+91${b.phone}`} className="underline text-[#0C472D]">
                                <Phone className="mr-0.5 inline h-3 w-3" />
                                {b.phone}
                              </a>{' '}
                              •{' '}
                              <a
                                href={`https://wa.me/91${b.phone}?text=${encodeURIComponent(
                                  `Namaste ${b.name}! Regarding your Mali India ₹99 Video Checkup (${b.id}) on ${b.date_label} (${b.time_slot}):`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#0C472D] underline"
                              >
                                WhatsApp
                              </a>
                            </p>
                            <p className="mt-1 text-[#1C2621]">
                              Categories: {b.categories.join(', ')}
                            </p>
                            {b.issue_notes && (
                              <p className="mt-1 text-[#4A5951]">Issue: {b.issue_notes}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <span className="rounded-full bg-[#DF9D26]/20 px-2.5 py-0.5 font-semibold text-[#1C2621]">
                              ₹{b.fee_inr} {b.upi_app ? `• ${b.upi_app}` : ''}
                            </span>
                            {b.upi_utr && (
                              <p className="mt-1 font-mono text-[11px] text-[#A84A2D]">
                                UTR: {b.upi_utr}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                          <select
                            aria-label="Booking Status"
                            value={draft.status}
                            onChange={(e) =>
                              setBookingDrafts((prev) => ({
                                ...prev,
                                [b.id]: { ...draft, status: e.target.value },
                              }))
                            }
                            className="sm:col-span-3 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs font-semibold text-[#0C472D]"
                          >
                            {BOOKING_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st.toUpperCase()}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={draft.notes}
                            onChange={(e) =>
                              setBookingDrafts((prev) => ({
                                ...prev,
                                [b.id]: { ...draft, notes: e.target.value },
                              }))
                            }
                            placeholder="Call link / doctor notes"
                            className="sm:col-span-7 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                          />
                          <button
                            type="button"
                            disabled={savingId === b.id}
                            onClick={() => void saveRecord('bookings', b.id, draft)}
                            className="sm:col-span-2 rounded-full bg-[#0C472D] px-4 py-2 font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
                          >
                            {savingId === b.id ? 'Saving...' : 'Save'}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'enquiries' && (
              <div className="space-y-4">
                {data.enquiries.length === 0 ? (
                  <p className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-6 text-center text-xs text-[#4A5951]">
                    No Indore Home Mali enquiries yet.
                  </p>
                ) : (
                  data.enquiries.map((eq: AdminEnquiryRow) => {
                    const draft = enquiryDrafts[eq.id] ?? {
                      status: eq.status,
                      notes: eq.admin_notes || '',
                    };
                    return (
                      <div
                        key={eq.id}
                        className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-4 sm:p-5 space-y-3 text-xs"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="font-serif text-lg font-semibold text-[#0C472D]">
                              {eq.id} • {eq.area} ({eq.garden_size})
                            </p>
                            <p className="text-[#4A5951]">
                              {eq.name} •{' '}
                              <a href={`tel:+91${eq.phone}`} className="underline text-[#0C472D]">
                                {eq.phone}
                              </a>{' '}
                              •{' '}
                              <a
                                href={`https://wa.me/91${eq.phone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#0C472D] underline"
                              >
                                WhatsApp
                              </a>
                            </p>
                            {eq.notes && <p className="mt-1 text-[#1C2621]">Notes: {eq.notes}</p>}
                          </div>
                          <span className="text-[11px] text-[#4A5951]">
                            {new Date(eq.created_at).toLocaleString('en-IN')}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                          <select
                            aria-label="Enquiry Status"
                            value={draft.status}
                            onChange={(e) =>
                              setEnquiryDrafts((prev) => ({
                                ...prev,
                                [eq.id]: { ...draft, status: e.target.value },
                              }))
                            }
                            className="sm:col-span-3 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs font-semibold text-[#0C472D]"
                          >
                            {ENQUIRY_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st.toUpperCase()}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={draft.notes}
                            onChange={(e) =>
                              setEnquiryDrafts((prev) => ({
                                ...prev,
                                [eq.id]: { ...draft, notes: e.target.value },
                              }))
                            }
                            placeholder="Visit schedule / assigned gardener"
                            className="sm:col-span-7 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                          />
                          <button
                            type="button"
                            disabled={savingId === eq.id}
                            onClick={() => void saveRecord('indore-enquiries', eq.id, draft)}
                            className="sm:col-span-2 rounded-full bg-[#0C472D] px-4 py-2 font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
                          >
                            {savingId === eq.id ? 'Saving...' : 'Save'}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {data.reviews.length === 0 ? (
                  <p className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-6 text-center text-xs text-[#4A5951]">
                    No customer reviews submitted on website yet.
                  </p>
                ) : (
                  data.reviews.map((rev: AdminReviewRow) => {
                    const isPublished = Number(rev.approved) === 1;
                    return (
                      <div
                        key={rev.id}
                        className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-4 sm:p-5 space-y-2.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-lg font-semibold text-[#0C472D]">
                              {rev.author_name} ({rev.city})
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-[#DF9D26] font-semibold">
                              <Star className="h-3.5 w-3.5 fill-[#DF9D26]" />
                              {rev.rating}
                            </span>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-semibold ${
                              isPublished
                                ? 'bg-[#0C472D] text-[#F7F5EE]'
                                : 'bg-[#DF9D26]/25 text-[#1C2621]'
                            }`}
                          >
                            {isPublished ? 'LIVE ON SITE' : 'PENDING APPROVAL'}
                          </span>
                        </div>
                        <p className="text-[#1C2621]">“{rev.quote}”</p>
                        <p className="text-[11px] text-[#4A5951]">
                          Service: {rev.service_used}
                          {rev.order_or_booking_ref ? ` • Ref: ${rev.order_or_booking_ref}` : ''}
                          {rev.phone ? ` • Phone: ${rev.phone}` : ''}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            disabled={savingId === rev.id}
                            onClick={() => void handleReviewModerate(rev, !isPublished)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#0C472D] px-4 py-1.5 font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
                          >
                            <Check className="h-3.5 w-3.5 text-[#DF9D26]" />
                            <span>{isPublished ? 'Hide' : 'Approve & Publish Live'}</span>
                          </button>
                          <button
                            type="button"
                            disabled={savingId === rev.id}
                            onClick={() => void handleReviewDelete(rev.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#8E1B24]/30 px-3.5 py-1.5 font-semibold text-[#8E1B24] hover:bg-[#8E1B24]/10 disabled:opacity-60"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
