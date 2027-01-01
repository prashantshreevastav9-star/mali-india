import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Database,
  Download,
  ExternalLink,
  Lock,
  LogOut,
  MessageCircle,
  Phone,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { AdminCatalogPanel } from '../components/admin/AdminCatalogPanel';
import {
  AdminCommandOverview,
  type DashboardJumpTab,
} from '../components/admin/AdminCommandOverview';
import { AdminCrmPanel } from '../components/admin/AdminCrmPanel';
import { AdminGrowthPanel, AdminTasksPanel } from '../components/admin/AdminGrowthTasksPanel';
import { AdminProfitPanel } from '../components/admin/AdminProfitPanel';
import { PRODUCTS } from '../data/products';
import { getIstDateIso } from '../utils/dates';
import { formatCompactCount, formatINR, formatViewsCount } from '../utils/format';
import {
  adminLoginApi,
  deleteAdminRecordApi,
  deleteAdminReviewApi,
  fetchAdminOverviewApi,
  moderateAdminReviewApi,
  updateAdminGmbSettingsApi,
  updateAdminPaymentSettingsApi,
  updateAdminRecordApi,
  updateAdminSocialStatsApi,
  type AdminBookingRow,
  type AdminEnquiryRow,
  type AdminOrderRow,
  type AdminOverviewResponse,
  type AdminReviewRow,
  type PaymentProvider,
} from '../utils/api';

const TOKEN_STORAGE_KEY = 'mali_india_admin_token_v1';

const ORDER_STATUSES = ['pending', 'confirmed', 'packed', 'dispatched', 'delivered', 'cancelled'];
const BOOKING_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];
const ENQUIRY_STATUSES = ['new', 'contacted', 'scheduled', 'active', 'closed'];

type AdminTab = DashboardJumpTab;

function loadSavedToken(): string {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function statusPillClasses(status: string): string {
  switch (status) {
    case 'confirmed':
    case 'packed':
    case 'scheduled':
    case 'contacted':
      return 'bg-[#DF9D26]/25 text-[#1C2621] border-[#DF9D26]/50';
    case 'dispatched':
    case 'delivered':
    case 'completed':
    case 'active':
      return 'bg-[#0C472D] text-[#F7F5EE] border-[#0C472D]';
    case 'cancelled':
    case 'closed':
      return 'bg-[#8E1B24]/15 text-[#8E1B24] border-[#8E1B24]/30';
    default:
      return 'bg-[#EDEAE0] text-[#A84A2D] border-[#A84A2D]/35';
  }
}

function sanitizeCsvCell(raw: unknown): string {
  const str = String(raw ?? '').replace(/\r?\n/g, ' ');
  const safe = /^[=+\-@\t]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

function downloadOrdersCsv(orders: AdminOrderRow[]): void {
  const headers = [
    'Order ID',
    'Created At (IST)',
    'Status',
    'Customer Name',
    'Phone',
    'Address',
    'City',
    'State',
    'Pincode',
    'Items',
    'Subtotal (INR)',
    'Shipping (INR)',
    'Total (INR)',
    'Payment Mode',
    'UPI App',
    'UPI UTR',
    'Admin Notes',
  ];

  const rows = orders.map((o) => {
    const itemsText = o.items.map((it) => `${it.shortName} x${it.quantity}`).join(' | ');
    const istTime = new Date(o.created_at).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
    });
    return [
      o.id,
      istTime,
      o.status.toUpperCase(),
      o.customer_name,
      o.phone,
      o.address,
      o.city,
      o.state_name,
      o.pincode,
      itemsText,
      o.subtotal,
      o.shipping,
      o.total,
      o.payment_mode,
      o.upi_app ?? '',
      o.upi_utr ?? '',
      o.admin_notes ?? '',
    ]
      .map(sanitizeCsvCell)
      .join(',');
  });

  const csvContent = '\uFEFF' + [headers.map(sanitizeCsvCell).join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `mali-india-orders-${getIstDateIso(0)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

interface RecordControlsProps {
  id: string;
  draft: { status: string; notes: string };
  statuses: string[];
  notesPlaceholder: string;
  saving: boolean;
  savedFlash: boolean;
  confirmDelete: boolean;
  onChangeDraft: (next: { status: string; notes: string }) => void;
  onSave: () => void;
  onRequestDelete: () => void;
}

const RecordControls: React.FC<RecordControlsProps> = ({
  draft,
  statuses,
  notesPlaceholder,
  saving,
  savedFlash,
  confirmDelete,
  onChangeDraft,
  onSave,
  onRequestDelete,
}) => (
  <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-12">
    <select
      aria-label="Status"
      value={draft.status}
      onChange={(e) => onChangeDraft({ ...draft, status: e.target.value })}
      className="sm:col-span-3 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs font-semibold text-[#0C472D]"
    >
      {statuses.map((st) => (
        <option key={st} value={st}>
          {st.toUpperCase()}
        </option>
      ))}
    </select>
    <input
      type="text"
      value={draft.notes}
      onChange={(e) => onChangeDraft({ ...draft, notes: e.target.value })}
      placeholder={notesPlaceholder}
      className="sm:col-span-5 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
    />
    <button
      type="button"
      disabled={saving}
      onClick={onSave}
      className={`sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 font-semibold transition-colors disabled:opacity-60 ${
        savedFlash
          ? 'bg-[#DF9D26] text-[#1C2621]'
          : 'bg-[#0C472D] text-[#F7F5EE] hover:bg-[#083521]'
      }`}
    >
      {savedFlash ? (
        <>
          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Saved!</span>
        </>
      ) : saving ? (
        <span>Saving...</span>
      ) : (
        <span>Save</span>
      )}
    </button>
    <button
      type="button"
      disabled={saving}
      onClick={onRequestDelete}
      className={`sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-full border px-3 py-2 font-semibold transition-colors disabled:opacity-60 ${
        confirmDelete
          ? 'border-[#8E1B24] bg-[#8E1B24] text-white'
          : 'border-[#8E1B24]/30 text-[#8E1B24] hover:bg-[#8E1B24]/10'
      }`}
    >
      <Trash2 className="h-3.5 w-3.5" />
      <span>{confirmDelete ? 'Confirm?' : 'Delete'}</span>
    </button>
  </div>
);

export const AdminPage: React.FC = () => {
  const [token, setToken] = useState<string>(loadSavedToken);
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [data, setData] = useState<AdminOverviewResponse | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyPending, setOnlyPending] = useState(false);
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [loadedLimit, setLoadedLimit] = useState<number | 'all'>(250);
  const [slipOrders, setSlipOrders] = useState<AdminOrderRow[] | null>(null);

  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedFlashId, setSavedFlashId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [orderDrafts, setOrderDrafts] = useState<Record<string, { status: string; notes: string }>>({});
  const [bookingDrafts, setBookingDrafts] = useState<
    Record<string, { status: string; notes: string }>
  >({});
  const [enquiryDrafts, setEnquiryDrafts] = useState<
    Record<string, { status: string; notes: string }>
  >({});

  // Instagram & Social configuration state
  const [igTokenInput, setIgTokenInput] = useState('');
  const [igUserIdInput, setIgUserIdInput] = useState('');
  const [manualFollowersInput, setManualFollowersInput] = useState('');
  const [manualViewsInput, setManualViewsInput] = useState('');
  const [socialSaving, setSocialSaving] = useState(false);

  // Google Business Profile (GMB) configuration state
  const [gmbKeyInput, setGmbKeyInput] = useState('');
  const [gmbPlaceIdInput, setGmbPlaceIdInput] = useState('');
  const [gmbSaving, setGmbSaving] = useState(false);

  // Direct PhonePe / UPI Payment & Auto-Verify Gateway state
  const [payProvider, setPayProvider] = useState<PaymentProvider>('manual');
  const [upiIdInput, setUpiIdInput] = useState('7610232411-4@ybl');
  const [payeeNameInput, setPayeeNameInput] = useState('PRASHANT SHRIVASTAVA');
  const [qrUrlInput, setQrUrlInput] = useState('/images/mali-india-upi-qr.jpg');
  const [showQrInput, setShowQrInput] = useState(true);
  const [paytmMidInput, setPaytmMidInput] = useState('');
  const [phonepeClientIdInput, setPhonepeClientIdInput] = useState('');
  const [phonepeSecretInput, setPhonepeSecretInput] = useState('');
  const [phonepeVersionInput, setPhonepeVersionInput] = useState('1');
  const [phonepeEnvInput, setPhonepeEnvInput] = useState<'sandbox' | 'production'>('production');
  const [paymentSaving, setPaymentSaving] = useState(false);

  const showNotice = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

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
    async (authToken: string, limitOverride?: number | 'all') => {
      if (!authToken) return;
      const effectiveLimit = limitOverride ?? loadedLimit;
      setLoadingData(true);
      setDataError(null);
      const res = await fetchAdminOverviewApi(authToken, effectiveLimit);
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

        if (res.data.socialStats) {
          setIgUserIdInput(res.data.socialStats.igUserId || '');
          setManualFollowersInput(
            res.data.socialStats.manualFollowers ? String(res.data.socialStats.manualFollowers) : ''
          );
          setManualViewsInput(
            res.data.socialStats.manualViews90d ? String(res.data.socialStats.manualViews90d) : ''
          );
          window.dispatchEvent(
            new CustomEvent('mali-social-stats-updated', { detail: res.data.socialStats })
          );
        }
        setGmbPlaceIdInput(res.data.gmbStats?.placeId || res.data.integrations.gmbPlaceId || '');
        if (res.data.paymentConfig) {
          setPayProvider(res.data.paymentConfig.provider || 'manual');
          setUpiIdInput(res.data.paymentConfig.upiId || '7610232411-4@ybl');
          setPayeeNameInput(res.data.paymentConfig.payeeName || 'PRASHANT SHRIVASTAVA');
          setQrUrlInput(res.data.paymentConfig.qrImageUrl ?? '');
          setShowQrInput(res.data.paymentConfig.showQr);
          setPaytmMidInput(res.data.paymentConfig.paytmMid || '');
          setPhonepeClientIdInput(res.data.paymentConfig.phonepeClientId || '');
          setPhonepeVersionInput(res.data.paymentConfig.phonepeClientVersion || '1');
          setPhonepeEnvInput(
            res.data.paymentConfig.phonepeEnvironment === 'sandbox' ? 'sandbox' : 'production'
          );
          setPhonepeSecretInput('');
        }
        return;
      }

      if (res.status === 401) {
        handleLogout();
        setLoginError(res.error || 'Session expired. Please sign in again.');
        return;
      }

      setDataError(res.error || 'Could not load admin dashboard.');
    },
    [handleLogout, loadedLimit]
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
    setConfirmDeleteId(null);
    const res = await updateAdminRecordApi(token, resource, id, {
      status: draft.status,
      adminNotes: draft.notes,
    });
    setSavingId(null);
    if (res.ok) {
      setSavedFlashId(id);
      window.setTimeout(() => {
        setSavedFlashId((prev) => (prev === id ? null : prev));
      }, 2500);
      showNotice(`Saved ${id} → ${draft.status.toUpperCase()}`);
      void loadOverview(token);
    } else {
      showNotice(res.error || 'Update failed.');
    }
  };

  const deleteRecord = async (
    resource: 'orders' | 'bookings' | 'indore-enquiries',
    id: string
  ) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      window.setTimeout(() => {
        setConfirmDeleteId((prev) => (prev === id ? null : prev));
      }, 3500);
      return;
    }

    setSavingId(id);
    setConfirmDeleteId(null);
    const res = await deleteAdminRecordApi(token, resource, id);
    setSavingId(null);
    if (res.ok) {
      showNotice(`Deleted ${id}`);
      void loadOverview(token);
    } else {
      showNotice(res.error || 'Delete failed.');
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
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      window.setTimeout(() => {
        setConfirmDeleteId((prev) => (prev === id ? null : prev));
      }, 3500);
      return;
    }

    setSavingId(id);
    setConfirmDeleteId(null);
    const res = await deleteAdminReviewApi(token, id);
    setSavingId(null);
    if (res.ok) {
      showNotice(`Deleted review ${id}`);
      void loadOverview(token);
    }
  };

  const q = searchQuery.trim().toLowerCase();

  const filteredOrders = useMemo(() => {
    if (!data) return [];
    return data.orders.filter((o) => {
      if (onlyPending && o.status !== 'pending') return false;
      if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) return false;
      if (!q) return true;
      return `${o.id} ${o.customer_name} ${o.phone} ${o.city} ${o.pincode}`
        .toLowerCase()
        .includes(q);
    });
  }, [data, q, onlyPending, orderStatusFilter]);

  const filteredBookings = useMemo(() => {
    if (!data) return [];
    return data.bookings.filter((b) => {
      if (onlyPending && b.status !== 'pending') return false;
      if (!q) return true;
      return `${b.id} ${b.name} ${b.phone} ${b.city} ${b.date_label} ${b.time_slot}`
        .toLowerCase()
        .includes(q);
    });
  }, [data, q, onlyPending]);

  const filteredEnquiries = useMemo(() => {
    if (!data) return [];
    return data.enquiries.filter((eq) => {
      if (onlyPending && eq.status !== 'new') return false;
      if (!q) return true;
      return `${eq.id} ${eq.name} ${eq.phone} ${eq.area} ${eq.garden_size}`
        .toLowerCase()
        .includes(q);
    });
  }, [data, q, onlyPending]);

  const filteredReviews = useMemo(() => {
    if (!data) return [];
    return data.reviews.filter((r) => {
      if (onlyPending && Number(r.approved) === 1) return false;
      if (!q) return true;
      return `${r.id} ${r.author_name} ${r.city} ${r.service_used} ${r.quote}`
        .toLowerCase()
        .includes(q);
    });
  }, [data, q, onlyPending]);

  if (!token) {
    return (
      <div className="py-10 sm:py-16 text-[#1C2621]">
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
    <div className={`min-h-screen bg-[#F7F5EE] text-[#1C2621] py-6 sm:py-10 ${slipOrders ? 'print:py-0 print:bg-white' : ''}`}>
      {/* Floating Always-Visible Toast (works at any mobile scroll position) */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#DF9D26]/60 bg-[#0C472D] px-5 py-2.5 text-xs font-semibold text-[#F7F5EE] shadow-lg whitespace-nowrap print:hidden"
        >
          ✓ {toast}
        </div>
      )}

      <div
        className={`mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-5 ${
          slipOrders ? 'print:hidden' : ''
        }`}
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-3xl font-medium text-[#0C472D]">
              Mali India Founder Command Center
            </h1>
            <p className="text-xs text-[#4A5951]">
              Sab kuch ek jagah: Live Sales, P&amp;L Profit, CRM, 190 SKUs, Reels, Google SEO &amp; Daily Tasks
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
                  : 'D1 Database: Pending DB ID'}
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
                  : 'Telegram Alerts: Not Connected'}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                  data.integrations.gmbConfigured
                    ? 'bg-[#0C472D]/10 text-[#0C472D]'
                    : data.integrations.gmbReviewUrl
                      ? 'bg-[#DF9D26]/25 text-[#1C2621]'
                      : 'bg-[#EDEAE0] text-[#4A5951]'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {data.integrations.gmbConfigured
                  ? 'Google GMB Reviews: Auto-Syncing'
                  : data.integrations.gmbReviewUrl
                    ? 'GMB Review Button: Live (Places API Key Optional)'
                    : 'Google GMB: Pending Place ID'}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                  data.socialStats?.apiConfigured
                    ? 'bg-[#0C472D]/10 text-[#0C472D]'
                    : 'bg-[#EDEAE0] text-[#4A5951]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {data.socialStats?.apiConfigured
                  ? `Instagram API: Live (${formatCompactCount(data.socialStats.followersCount)})`
                  : 'Instagram API: Add Token in Social Tab'}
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
                <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">
                  Confirmed Revenue
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
                  {formatINR(data.stats.confirmedRevenueInr ?? data.stats.totalRevenueInr)}
                </p>
                {(data.stats.pendingValueInr ?? 0) > 0 && (
                  <p className="mt-0.5 text-[11px] text-[#A84A2D]">
                    +{formatINR(data.stats.pendingValueInr ?? 0)} pending verification
                  </p>
                )}
              </div>
              <div className="courtyard-card rounded-2xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">₹99 Consults</p>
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

            {/* Tabs + Search / Pending Filter */}
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['overview', 'Command Hub'],
                    ['orders', `Orders (${data.orders.length})`],
                    ['bookings', `₹99 Calls (${data.bookings.length})`],
                    ['enquiries', `Indore (${data.enquiries.length})`],
                    ['profit', 'Profit & P&L'],
                    ['crm', 'Customers CRM'],
                    ['catalog', `Catalog (${PRODUCTS.length})`],
                    ['growth', 'Reels & Google'],
                    ['tasks', `Tasks (${(data.tasks ?? []).filter((t) => t.status !== 'done').length})`],
                    ['reviews', `Reviews (${data.reviews.length})`],
                    ['social', 'IG, GMB & UPI'],
                    ['audit', `Audit (${data.auditLogs?.length ?? 0})`],
                  ] as const
                ).map(([tabKey, label]) => (
                  <button
                    key={tabKey}
                    type="button"
                    onClick={() => setActiveTab(tabKey)}
                    className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                      activeTab === tabKey
                        ? 'bg-[#0C472D] text-[#F7F5EE]'
                        : 'border border-[#DCD6C8] bg-[#FFFDF8] text-[#1C2621]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {(activeTab === 'orders' ||
                activeTab === 'bookings' ||
                activeTab === 'enquiries' ||
                activeTab === 'reviews') && (
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 sm:max-w-xs">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4A5951]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search ID, name, phone..."
                      className="w-full rounded-full border border-[#DCD6C8] bg-[#FFFDF8] py-1.5 pl-8 pr-3 text-xs focus:border-[#0C472D] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setOnlyPending((v) => !v)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                      onlyPending
                        ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                        : 'border-[#DCD6C8] bg-[#FFFDF8] text-[#4A5951]'
                    }`}
                  >
                    {onlyPending ? 'Pending Only ✓' : 'All'}
                  </button>
                </div>
              )}
            </div>

            {/* Cap Warning / Load All Records Banner across Orders, Consults & Leads */}
            {(data.stats.totalOrders > data.orders.length ||
              data.stats.totalBookings > data.bookings.length ||
              data.stats.totalEnquiries > data.enquiries.length) && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DF9D26]/50 bg-[#FFFDF8] px-4 py-2.5 text-xs">
                <span className="text-[#4A5951]">
                  Showing latest <strong>{data.stats.loadedLimit ?? 250}</strong> records per section
                  {' ('}
                  {data.orders.length}/{data.stats.totalOrders} orders •{' '}
                  {data.bookings.length}/{data.stats.totalBookings} consults •{' '}
                  {data.enquiries.length}/{data.stats.totalEnquiries} leads{')'}
                </span>
                <button
                  type="button"
                  disabled={loadingData}
                  onClick={() => {
                    setLoadedLimit('all');
                    void loadOverview(token, 'all');
                  }}
                  className="rounded-full bg-[#0C472D] px-3.5 py-1 font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
                >
                  Load Full History (Up to 2,000)
                </button>
              </div>
            )}

            {/* Tab Panels */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {/* Order Dispatch Toolbar: Status Filter + CSV Export + Bulk Packing Slips */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-3 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', ...ORDER_STATUSES] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setOrderStatusFilter(st)}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize transition-colors ${
                          orderStatusFilter === st
                            ? 'bg-[#0C472D] text-[#F7F5EE]'
                            : 'border border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D]'
                        }`}
                      >
                        {st === 'all' ? 'All Statuses' : st}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={filteredOrders.length === 0}
                      onClick={() => {
                        downloadOrdersCsv(filteredOrders);
                        showNotice(`Exported ${filteredOrders.length} orders CSV`);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0C472D] bg-[#F7F5EE] px-3.5 py-1.5 font-semibold text-[#0C472D] hover:bg-[#EDEAE0] disabled:opacity-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>CSV ({filteredOrders.length})</span>
                    </button>
                    <button
                      type="button"
                      disabled={filteredOrders.length === 0}
                      onClick={() => setSlipOrders(filteredOrders)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-3.5 py-1.5 font-semibold text-[#DF9D26] hover:bg-[#083521] disabled:opacity-50"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print Slips ({filteredOrders.length})</span>
                    </button>
                  </div>
                </div>

                {filteredOrders.length === 0 ? (
                  <p className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-6 text-center text-xs text-[#4A5951]">
                    No matching orders found.
                  </p>
                ) : (
                  filteredOrders.map((order: AdminOrderRow) => {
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
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-serif text-lg font-semibold text-[#0C472D]">
                                {order.id} • {formatINR(order.total)}
                              </p>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusPillClasses(
                                  order.status
                                )}`}
                              >
                                {order.status}
                              </span>
                            </div>
                            <p className="text-[#4A5951]">
                              {order.customer_name} •{' '}
                              <a href={`tel:+91${order.phone}`} className="underline text-[#0C472D]">
                                {order.phone}
                              </a>{' '}
                              •{' '}
                              <a
                                href={`https://wa.me/91${order.phone}?text=${encodeURIComponent(
                                  [
                                    `Namaste *${order.customer_name}* 🙏`,
                                    '',
                                    `🌿 *Mali India Order Update*`,
                                    `• *Order ID:* \`${order.id}\``,
                                    `• *Status:* *${order.status.toUpperCase()}*`,
                                    `• *Total:* ₹${Number(order.total || 0).toLocaleString('en-IN')}`,
                                    order.admin_notes ? `• *Note / Tracking:* ${order.admin_notes}` : '',
                                    '',
                                    `🔗 Track live: ${window.location.origin}/track?ref=${encodeURIComponent(order.id)}&phone=${encodeURIComponent(order.phone)}`,
                                  ]
                                    .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
                                    .join('\n')
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#0C472D] underline"
                              >
                                <MessageCircle className="h-3 w-3" /> WhatsApp
                              </a>{' '}
                              •{' '}
                              <button
                                type="button"
                                onClick={() => setSlipOrders([order])}
                                className="inline-flex items-center gap-1 font-semibold text-[#0C472D] underline"
                              >
                                <Printer className="h-3 w-3" /> Slip
                              </button>{' '}
                              •{' '}
                              <a
                                href={`https://wa.me/91${order.phone}?text=${encodeURIComponent(
                                  `Namaste *${order.customer_name}* ji 🙏🌿\n\nAasha hai aapko *Mali India* ke paudhe / khaad pasand aaye honge! Agar aapko hamari service achhi lagi ho, toh kripya 30 second me Google par 5-star review zaroor dein:\n👉 https://g.page/r/CZWeGDQTULm9EBM/review`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#A84A2D] underline"
                              >
                                <Star className="h-3 w-3" /> Ask Review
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

                        <RecordControls
                          id={order.id}
                          draft={draft}
                          statuses={ORDER_STATUSES}
                          notesPlaceholder="Courier / AWB Tracking Note (visible on /track)"
                          saving={savingId === order.id}
                          savedFlash={savedFlashId === order.id}
                          confirmDelete={confirmDeleteId === order.id}
                          onChangeDraft={(next) =>
                            setOrderDrafts((prev) => ({ ...prev, [order.id]: next }))
                          }
                          onSave={() => void saveRecord('orders', order.id, draft)}
                          onRequestDelete={() => void deleteRecord('orders', order.id)}
                        />
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-4">
                {filteredBookings.length === 0 ? (
                  <p className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-6 text-center text-xs text-[#4A5951]">
                    No matching ₹99 bookings found.
                  </p>
                ) : (
                  filteredBookings.map((b: AdminBookingRow) => {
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
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-serif text-lg font-semibold text-[#0C472D]">
                                {b.id} • {b.date_label} ({b.time_slot})
                              </p>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusPillClasses(
                                  b.status
                                )}`}
                              >
                                {b.status}
                              </span>
                            </div>
                            <p className="text-[#4A5951]">
                              {b.name} ({b.city}) •{' '}
                              <a href={`tel:+91${b.phone}`} className="underline text-[#0C472D]">
                                <Phone className="mr-0.5 inline h-3 w-3" />
                                {b.phone}
                              </a>{' '}
                              •{' '}
                              <a
                                href={`https://wa.me/91${b.phone}?text=${encodeURIComponent(
                                  [
                                    `Namaste *${b.name}* 🙏`,
                                    '',
                                    `🩺 *Mali India ₹99 Video Checkup Update*`,
                                    `• *Booking ID:* \`${b.id}\``,
                                    `• *Slot:* ${b.date_label} (${b.time_slot})`,
                                    `• *Status:* *${b.status.toUpperCase()}*`,
                                    b.admin_notes ? `• *Call Link / Note:* ${b.admin_notes}` : '',
                                  ]
                                    .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
                                    .join('\n')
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

                        <RecordControls
                          id={b.id}
                          draft={draft}
                          statuses={BOOKING_STATUSES}
                          notesPlaceholder="Call link / doctor notes"
                          saving={savingId === b.id}
                          savedFlash={savedFlashId === b.id}
                          confirmDelete={confirmDeleteId === b.id}
                          onChangeDraft={(next) =>
                            setBookingDrafts((prev) => ({ ...prev, [b.id]: next }))
                          }
                          onSave={() => void saveRecord('bookings', b.id, draft)}
                          onRequestDelete={() => void deleteRecord('bookings', b.id)}
                        />
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'enquiries' && (
              <div className="space-y-4">
                {filteredEnquiries.length === 0 ? (
                  <p className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-6 text-center text-xs text-[#4A5951]">
                    No matching Indore leads found.
                  </p>
                ) : (
                  filteredEnquiries.map((eq: AdminEnquiryRow) => {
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
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-serif text-lg font-semibold text-[#0C472D]">
                                {eq.id} • {eq.area} ({eq.garden_size})
                              </p>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusPillClasses(
                                  eq.status
                                )}`}
                              >
                                {eq.status}
                              </span>
                            </div>
                            <p className="text-[#4A5951]">
                              {eq.name} •{' '}
                              <a href={`tel:+91${eq.phone}`} className="underline text-[#0C472D]">
                                {eq.phone}
                              </a>{' '}
                              •{' '}
                              <a
                                href={`https://wa.me/91${eq.phone}?text=${encodeURIComponent(
                                  [
                                    `Namaste *${eq.name}* 🙏`,
                                    '',
                                    `🏡 *Mali India Indore Home Mali Update*`,
                                    `• *Enquiry ID:* \`${eq.id}\``,
                                    `• *Location:* ${eq.area} (${eq.garden_size})`,
                                    `• *Status:* *${eq.status.toUpperCase()}*`,
                                    eq.admin_notes ? `• *Visit Note:* ${eq.admin_notes}` : '',
                                  ]
                                    .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
                                    .join('\n')
                                )}`}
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

                        <RecordControls
                          id={eq.id}
                          draft={draft}
                          statuses={ENQUIRY_STATUSES}
                          notesPlaceholder="Visit schedule / assigned gardener"
                          saving={savingId === eq.id}
                          savedFlash={savedFlashId === eq.id}
                          confirmDelete={confirmDeleteId === eq.id}
                          onChangeDraft={(next) =>
                            setEnquiryDrafts((prev) => ({ ...prev, [eq.id]: next }))
                          }
                          onSave={() => void saveRecord('indore-enquiries', eq.id, draft)}
                          onRequestDelete={() => void deleteRecord('indore-enquiries', eq.id)}
                        />
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {filteredReviews.length === 0 ? (
                  <p className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-6 text-center text-xs text-[#4A5951]">
                    No matching reviews found.
                  </p>
                ) : (
                  filteredReviews.map((rev: AdminReviewRow) => {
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
                            className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 font-semibold disabled:opacity-60 ${
                              confirmDeleteId === rev.id
                                ? 'border-[#8E1B24] bg-[#8E1B24] text-white'
                                : 'border-[#8E1B24]/30 text-[#8E1B24] hover:bg-[#8E1B24]/10'
                            }`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>{confirmDeleteId === rev.id ? 'Confirm?' : 'Delete'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'social' && (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Instagram Live Stats & Meta API Card */}
                <div className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-5 space-y-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCD6C8] pb-3">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#0C472D]">
                        Instagram Live Sync (@{data.socialStats?.username ?? 'mali_india777'})
                      </h2>
                      <p className="text-[#4A5951]">
                        Auto-syncs Followers & Last 90 Days Views via Meta Graph API (30m cache)
                      </p>
                    </div>
                    <span className="rounded-full bg-[#EDEAE0] px-2.5 py-0.5 font-semibold text-[#0C472D]">
                      Source: {data.socialStats?.source ?? 'fallback'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] p-3">
                      <p className="text-[10.5px] uppercase tracking-wider text-[#4A5951]">
                        Website Showing Followers
                      </p>
                      <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
                        {formatCompactCount(data.socialStats?.followersCount ?? 72700)}{' '}
                        <span className="text-[11px] font-sans font-normal text-[#4A5951]">
                          ({(data.socialStats?.followersCount ?? 72700).toLocaleString('en-IN')})
                        </span>
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] p-3">
                      <p className="text-[10.5px] uppercase tracking-wider text-[#4A5951]">
                        Last 90 Days Views
                      </p>
                      <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
                        {data.socialStats?.views90d
                          ? formatViewsCount(data.socialStats.views90d, 'en')
                          : 'Not Set'}{' '}
                        {data.socialStats?.views90d ? (
                          <span className="text-[11px] font-sans font-normal text-[#4A5951]">
                            ({data.socialStats.views90d.toLocaleString('en-IN')})
                          </span>
                        ) : null}
                      </p>
                    </div>
                  </div>

                  {data.socialStats?.lastError && (
                    <div className="rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3 py-2 text-[#8E1B24]">
                      Meta API note: {data.socialStats.lastError}
                    </div>
                  )}

                  <div className="space-y-3 border-t border-[#DCD6C8] pt-3">
                    <p className="font-semibold text-[#0C472D]">
                      1. Meta Creator API Auto-Sync Token
                    </p>
                    <input
                      type="password"
                      value={igTokenInput}
                      onChange={(e) => setIgTokenInput(e.target.value)}
                      placeholder={
                        data.socialStats?.hasDbToken || data.socialStats?.hasEnvToken
                          ? 'Token already saved — paste new token only to replace'
                          : 'Paste Meta Access Token (EAA... or IGAA...)'
                      }
                      className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={igUserIdInput}
                      onChange={(e) => setIgUserIdInput(e.target.value)}
                      placeholder="Optional IG User ID (auto-detected automatically)"
                      className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={socialSaving}
                        onClick={() => {
                          setSocialSaving(true);
                          void updateAdminSocialStatsApi(token, {
                            igUserId: igUserIdInput,
                            igAccessToken: igTokenInput || undefined,
                            syncNow: true,
                          })
                            .then((res) => {
                              if (res.ok && res.data) {
                                setIgTokenInput('');
                                window.dispatchEvent(
                                  new CustomEvent('mali-social-stats-updated', {
                                    detail: res.data.socialStats,
                                  })
                                );
                                showNotice(
                                  res.data.socialStats.lastError
                                    ? `Saved token (API note: ${res.data.socialStats.lastError})`
                                    : `Synced @${res.data.socialStats.username}: ${formatCompactCount(
                                        res.data.socialStats.followersCount
                                      )} followers`
                                );
                                void loadOverview(token);
                              } else {
                                showNotice(res.error || 'Could not update Instagram config.');
                              }
                            })
                            .finally(() => setSocialSaving(false));
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-4 py-2 font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
                      >
                        <RefreshCw className={`h-3.5 w-3.5 ${socialSaving ? 'animate-spin' : ''}`} />
                        <span>Save Token & Sync Live</span>
                      </button>

                      {data.socialStats?.apiConfigured && (
                        <button
                          type="button"
                          disabled={socialSaving}
                          onClick={() => {
                            setSocialSaving(true);
                            void updateAdminSocialStatsApi(token, { syncNow: true })
                              .then((res) => {
                                if (res.ok && res.data) {
                                  window.dispatchEvent(
                                    new CustomEvent('mali-social-stats-updated', {
                                      detail: res.data.socialStats,
                                    })
                                  );
                                  showNotice('Instagram stats refreshed from Meta');
                                  void loadOverview(token);
                                } else {
                                  showNotice(res.error || 'Sync failed.');
                                }
                              })
                              .finally(() => setSocialSaving(false));
                          }}
                          className="rounded-full border border-[#0C472D] px-4 py-2 font-semibold text-[#0C472D]"
                        >
                          Sync Now
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[#DCD6C8] pt-3">
                    <p className="font-semibold text-[#0C472D]">
                      2. Manual Override (Optional Instant Numbers)
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="number"
                        value={manualFollowersInput}
                        onChange={(e) => setManualFollowersInput(e.target.value)}
                        placeholder="Followers e.g. 72700"
                        className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                      />
                      <input
                        type="number"
                        value={manualViewsInput}
                        onChange={(e) => setManualViewsInput(e.target.value)}
                        placeholder="90d Views e.g. 1800000"
                        className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={socialSaving}
                        onClick={() => {
                          setSocialSaving(true);
                          void updateAdminSocialStatsApi(token, {
                            manualFollowers: manualFollowersInput
                              ? Number(manualFollowersInput)
                              : null,
                            manualViews90d: manualViewsInput ? Number(manualViewsInput) : null,
                          })
                            .then((res) => {
                              if (res.ok && res.data) {
                                window.dispatchEvent(
                                  new CustomEvent('mali-social-stats-updated', {
                                    detail: res.data.socialStats,
                                  })
                                );
                                showNotice('Saved manual Instagram numbers');
                                void loadOverview(token);
                              } else {
                                showNotice(res.error || 'Save failed.');
                              }
                            })
                            .finally(() => setSocialSaving(false));
                        }}
                        className="rounded-full border border-[#0C472D] bg-[#EDEAE0] px-4 py-2 font-semibold text-[#0C472D]"
                      >
                        Save Manual Numbers
                      </button>
                      <button
                        type="button"
                        disabled={socialSaving}
                        onClick={() => {
                          setSocialSaving(true);
                          void updateAdminSocialStatsApi(token, {
                            manualFollowers: null,
                            manualViews90d: null,
                            syncNow: true,
                          })
                            .then((res) => {
                              if (res.ok && res.data) {
                                setManualFollowersInput('');
                                setManualViewsInput('');
                                window.dispatchEvent(
                                  new CustomEvent('mali-social-stats-updated', {
                                    detail: res.data.socialStats,
                                  })
                                );
                                showNotice('Cleared manual override — using auto sync');
                                void loadOverview(token);
                              }
                            })
                            .finally(() => setSocialSaving(false));
                        }}
                        className="rounded-full border border-[#DCD6C8] px-4 py-2 font-semibold text-[#4A5951]"
                      >
                        Use Auto Only
                      </button>
                    </div>
                  </div>
                </div>

                {/* Verified Google Business Profile Card */}
                <div className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-5 space-y-4 text-xs">
                  <div className="flex items-start justify-between gap-2 border-b border-[#DCD6C8] pb-3">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#0C472D]">
                        Google Business Profile (GMB)
                      </h2>
                      <p className="text-[#4A5951]">
                        Auto-syncs MALI INDIA stars, photos & verified Google reviews every 2h
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                        data.gmbStats?.fetchedAt && !data.gmbStats?.lastError
                          ? 'bg-[#0C472D] text-[#F7F5EE]'
                          : 'bg-[#EDEAE0] text-[#4A5951]'
                      }`}
                    >
                      {data.gmbStats?.rating !== null && data.gmbStats?.rating !== undefined
                        ? `Live: ★ ${data.gmbStats.rating.toFixed(1)} (${data.gmbStats.totalRatings})`
                        : data.gmbStats?.placeName
                          ? `Connected (${data.gmbStats.placeName})`
                          : data.gmbStats?.hasDbKey || data.gmbStats?.hasEnvKey
                            ? 'Key Saved'
                            : 'Key Needed'}
                    </span>
                  </div>

                  <div className="space-y-2 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] p-3.5">
                    <p>
                      <strong className="text-[#0C472D]">Place ID:</strong>{' '}
                      <code className="font-mono">
                        {data.gmbStats?.placeId || data.integrations.gmbPlaceId || 'Not Set'}
                      </code>
                    </p>
                    <p className="break-all">
                      <strong className="text-[#0C472D]">Direct Review Link:</strong>{' '}
                      {data.integrations.gmbReviewUrl ? (
                        <a
                          href={data.integrations.gmbReviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0C472D] underline"
                        >
                          <span>{data.integrations.gmbReviewUrl}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        'Not set'
                      )}
                    </p>
                    <p>
                      <strong className="text-[#0C472D]">Places Auto-Sync Status:</strong>{' '}
                      {data.gmbStats?.rating !== null && data.gmbStats?.rating !== undefined ? (
                        <span className="font-semibold text-[#0C472D]">
                          ✓ {data.gmbStats.reviews.length} review cards live (2h D1 cache)
                        </span>
                      ) : data.gmbStats?.placeName ? (
                        <span className="font-semibold text-[#0C472D]">
                          ✓ Connected to {data.gmbStats.placeName} — 0 public Google reviews yet (auto-syncs every 2h as reviews arrive)
                        </span>
                      ) : (
                        <span className="text-[#A84A2D]">
                          Google Places API Key paste karte hi Google ke reviews & stars live aa jayenge.
                        </span>
                      )}
                    </p>
                  </div>

                  {data.gmbStats?.lastError && (
                    <div className="rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3 py-2 text-[#8E1B24]">
                      Google API note: {data.gmbStats.lastError}
                    </div>
                  )}

                  <div className="space-y-3 border-t border-[#DCD6C8] pt-3">
                    <p className="font-semibold text-[#0C472D]">
                      1. Google Places API Key (One-Time Setup)
                    </p>
                    <input
                      type="password"
                      value={gmbKeyInput}
                      onChange={(e) => setGmbKeyInput(e.target.value)}
                      placeholder={
                        data.gmbStats?.hasDbKey || data.gmbStats?.hasEnvKey
                          ? 'Google API key saved — paste new key only to replace'
                          : 'Paste Google Places API Key (AIza...)'
                      }
                      className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={gmbPlaceIdInput}
                      onChange={(e) => setGmbPlaceIdInput(e.target.value)}
                      placeholder="GMB Place ID (ChIJ...)"
                      className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={gmbSaving}
                        onClick={() => {
                          setGmbSaving(true);
                          void updateAdminGmbSettingsApi(token, {
                            googlePlacesApiKey: gmbKeyInput || undefined,
                            placeId: gmbPlaceIdInput || undefined,
                            syncNow: true,
                          })
                            .then((res) => {
                              if (res.ok && res.data) {
                                setGmbKeyInput('');
                                window.dispatchEvent(new CustomEvent('mali-reviews-updated'));
                                showNotice(
                                  res.data.gmbStats.lastError
                                    ? `Saved key (Google note: ${res.data.gmbStats.lastError})`
                                    : res.data.gmbStats.rating !== null
                                      ? `Synced GMB: ★ ${res.data.gmbStats.rating} (${res.data.gmbStats.reviews.length} cards live)`
                                      : `Connected to ${res.data.gmbStats.placeName || 'MALI INDIA'} (0 reviews on Google yet)`
                                );
                                void loadOverview(token);
                              } else {
                                showNotice(res.error || 'Could not update Google Places key.');
                              }
                            })
                            .finally(() => setGmbSaving(false));
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-4 py-2 font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
                      >
                        <RefreshCw className={`h-3.5 w-3.5 ${gmbSaving ? 'animate-spin' : ''}`} />
                        <span>Save Key & Sync Google</span>
                      </button>

                      {(data.gmbStats?.hasDbKey || data.gmbStats?.hasEnvKey) && (
                        <button
                          type="button"
                          disabled={gmbSaving}
                          onClick={() => {
                            setGmbSaving(true);
                            void updateAdminGmbSettingsApi(token, { syncNow: true })
                              .then((res) => {
                                if (res.ok && res.data) {
                                  window.dispatchEvent(new CustomEvent('mali-reviews-updated'));
                                  showNotice(
                                    res.data.gmbStats.lastError
                                      ? `Google note: ${res.data.gmbStats.lastError}`
                                      : res.data.gmbStats.reviews.length > 0
                                        ? `Refreshed ${res.data.gmbStats.reviews.length} Google reviews`
                                        : `Connected to ${res.data.gmbStats.placeName || 'MALI INDIA'} — 0 public Google reviews yet`
                                  );
                                  void loadOverview(token);
                                } else {
                                  showNotice(res.error || 'Google sync failed.');
                                }
                              })
                              .finally(() => setGmbSaving(false));
                          }}
                          className="rounded-full border border-[#0C472D] px-4 py-2 font-semibold text-[#0C472D]"
                        >
                          Sync Google Now
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="leading-relaxed text-[#4A5951] border-t border-[#DCD6C8] pt-3">
                    Google Cloud Console (`My Maps Project`) me <strong>Billing ($300 free)</strong>{' '}
                    &amp; <strong>Places API (New)</strong> Enable karke{' '}
                    <strong>Keys &amp; Credentials → Create API key</strong> se key copy karein aur
                    upar paste kar dein — Google Maps ke 5-star reviews photo, date &amp; rating ke
                    sath homepage par aa jayenge.
                  </p>
                </div>

                {/* Direct PhonePe / UPI Payment Settings Card */}
                <div className="lg:col-span-2 rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-5 space-y-4 text-xs">
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#DCD6C8] pb-3">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#0C472D]">
                        Direct PhonePe / UPI Payment (0% Extra Fee)
                      </h2>
                      <p className="text-[#4A5951]">
                        Checkout (Plants + Khaad) aur ₹99 Video Consultation dono me live dikhta hai
                      </p>
                    </div>
                    <span className="rounded-full bg-[#0C472D] px-3 py-0.5 text-[10.5px] font-semibold text-[#DF9D26]">
                      Active: {data.paymentConfig?.upiId || upiIdInput}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3 items-start">
                    <div className="md:col-span-2 space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block font-semibold text-[#0C472D] mb-1">
                            UPI ID (PhonePe / GPay / Paytm)
                          </label>
                          <input
                            type="text"
                            value={upiIdInput}
                            onChange={(e) => setUpiIdInput(e.target.value)}
                            placeholder="e.g. 7610232411-4@ybl"
                            className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#0C472D] mb-1">
                            Bank / Account Display Name
                          </label>
                          <input
                            type="text"
                            value={payeeNameInput}
                            onChange={(e) => setPayeeNameInput(e.target.value)}
                            placeholder="e.g. PRASHANT SHRIVASTAVA"
                            className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-[#0C472D] mb-1">
                          QR Image Path / URL (Optional — change if switching UPI ID)
                        </label>
                        <input
                          type="text"
                          value={qrUrlInput}
                          onChange={(e) => setQrUrlInput(e.target.value)}
                          placeholder="/images/mali-india-upi-qr.jpg"
                          className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-[#0C472D] mb-1">
                          Payment Verification Mode (₹0 Extra Fee)
                        </label>
                        <select
                          value={payProvider}
                          onChange={(e) => setPayProvider(e.target.value as PaymentProvider)}
                          className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs font-medium text-[#1C2621]"
                        >
                          <option value="manual">Direct UPI + 15m Timer &amp; Locked UTR (Manual Confirm in App)</option>
                          <option value="paytm_business">Paytm for Business (Auto-Verify with Paytm MID)</option>
                          <option value="phonepe_pg">PhonePe Business PG Official (OAuth v2 Auto-Verify)</option>
                        </select>
                      </div>

                      {payProvider === 'paytm_business' && (
                        <div className="rounded-xl border border-[#DF9D26]/50 bg-[#F7F5EE] p-3 space-y-2">
                          <p className="text-[11px] font-semibold text-[#0C472D]">
                            Paytm for Business Auto-Verify Config (Checks exact Order Ref + Paise)
                          </p>
                          <input
                            type="text"
                            value={paytmMidInput}
                            onChange={(e) => setPaytmMidInput(e.target.value)}
                            placeholder="Paytm Merchant ID (MID)"
                            className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2 text-xs font-mono"
                          />
                        </div>
                      )}

                      {payProvider === 'phonepe_pg' && (
                        <div className="rounded-xl border border-[#DF9D26]/50 bg-[#F7F5EE] p-3 space-y-2">
                          <p className="text-[11px] font-semibold text-[#0C472D]">
                            PhonePe Standard Checkout v2 Credentials{' '}
                            {data.paymentConfig?.hasPhonepeSecret ? '(Secret Stored Safely)' : ''}
                          </p>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            <input
                              type="text"
                              value={phonepeClientIdInput}
                              onChange={(e) => setPhonepeClientIdInput(e.target.value)}
                              placeholder="Client ID"
                              className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2 text-xs font-mono"
                            />
                            <input
                              type="password"
                              value={phonepeSecretInput}
                              onChange={(e) => setPhonepeSecretInput(e.target.value)}
                              placeholder={
                                data.paymentConfig?.hasPhonepeSecret
                                  ? 'Leave blank to keep saved Client Secret'
                                  : 'Client Secret'
                              }
                              className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2 text-xs font-mono"
                            />
                            <input
                              type="text"
                              value={phonepeVersionInput}
                              onChange={(e) => setPhonepeVersionInput(e.target.value)}
                              placeholder="Client Version (default: 1)"
                              className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2 text-xs font-mono"
                            />
                            <select
                              value={phonepeEnvInput}
                              onChange={(e) =>
                                setPhonepeEnvInput(
                                  e.target.value === 'sandbox' ? 'sandbox' : 'production'
                                )
                              }
                              className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2 text-xs"
                            >
                              <option value="production">Production (Live)</option>
                              <option value="sandbox">Sandbox (Test)</option>
                            </select>
                          </div>
                        </div>
                      )}

                      <label className="inline-flex items-center gap-2 cursor-pointer text-[#1C2621]">
                        <input
                          type="checkbox"
                          checked={showQrInput}
                          onChange={(e) => setShowQrInput(e.target.checked)}
                          className="h-4 w-4 rounded accent-[#0C472D]"
                        />
                        <span>Show QR image along with 1-Tap Copy UPI ID</span>
                      </label>

                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          disabled={paymentSaving}
                          onClick={() => {
                            setPaymentSaving(true);
                            void updateAdminPaymentSettingsApi(token, {
                              provider: payProvider,
                              upiId: upiIdInput.trim(),
                              payeeName: payeeNameInput.trim(),
                              qrImageUrl: qrUrlInput.trim(),
                              showQr: showQrInput,
                              paytmMid: paytmMidInput.trim(),
                              phonepeClientId: phonepeClientIdInput.trim(),
                              phonepeClientSecret: phonepeSecretInput.trim() || undefined,
                              phonepeClientVersion: phonepeVersionInput.trim() || '1',
                              phonepeEnvironment: phonepeEnvInput,
                            })
                              .then((res) => {
                                if (res.ok && res.data) {
                                  window.dispatchEvent(
                                    new CustomEvent('mali-payment-updated', {
                                      detail: res.data.paymentConfig,
                                    })
                                  );
                                  showNotice(`Saved UPI: ${res.data.paymentConfig.upiId}`);
                                  void loadOverview(token);
                                } else {
                                  showNotice(res.error || 'Could not save UPI settings.');
                                }
                              })
                              .finally(() => setPaymentSaving(false));
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-4 py-2 font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
                        >
                          <Check className="h-3.5 w-3.5 text-[#DF9D26]" />
                          <span>{paymentSaving ? 'Saving...' : 'Save UPI Settings'}</span>
                        </button>
                      </div>
                    </div>

                    {showQrInput && qrUrlInput.trim() && (
                      <div className="flex flex-col items-center rounded-xl border border-[#DCD6C8] bg-[#1C2621] p-3 text-center">
                        <img
                          src={qrUrlInput.trim()}
                          alt="Live Mali India UPI QR"
                          className="w-36 rounded-lg object-contain"
                        />
                        <p className="mt-2 font-mono text-[11px] text-[#DF9D26]">{upiIdInput}</p>
                        <p className="text-[10.5px] text-[#F7F5EE]">{payeeNameInput}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Audit Trail Tab */}
            {activeTab === 'audit' && (
              <div className="courtyard-card rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-xl font-medium text-[#0C472D]">
                      Admin Security &amp; Activity Audit Trail
                    </h2>
                    <p className="text-xs text-[#4A5951]">
                      Immutable log of logins, failed password attempts, status changes, deletions &amp;
                      integration updates (auto-retained for 90 days in D1).
                    </p>
                  </div>
                </div>

                {!data.auditLogs || data.auditLogs.length === 0 ? (
                  <p className="rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] p-4 text-xs text-[#4A5951]">
                    No audit events recorded yet. Actions taken from this panel appear here live.
                  </p>
                ) : (
                  <div className="divide-y divide-[#DCD6C8] rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] text-xs">
                    {data.auditLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                log.action.includes('failed') || log.action.includes('deleted')
                                  ? 'bg-[#8E1B24]/15 text-[#8E1B24]'
                                  : 'bg-[#0C472D]/10 text-[#0C472D]'
                              }`}
                            >
                              {log.action}
                            </span>
                            {log.target_id && (
                              <span className="font-mono text-[11px] font-semibold text-[#1C2621]">
                                {log.target_type}:{log.target_id}
                              </span>
                            )}
                            <span className="text-[11px] text-[#4A5951]">IP: {log.client_ip}</span>
                          </div>
                          <p className="text-[#1C2621]">{log.summary}</p>
                        </div>
                        <span className="shrink-0 font-mono text-[10.5px] text-[#4A5951]">
                          {new Date(log.created_at).toLocaleString('en-IN', {
                            timeZone: 'Asia/Kolkata',
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Executive Command Overview Tab */}
            {activeTab === 'overview' && (
              <AdminCommandOverview
                data={data}
                onJumpTab={(nextTab, filterPending) => {
                  setActiveTab(nextTab);
                  if (filterPending !== undefined) {
                    setOnlyPending(filterPending);
                  }
                }}
              />
            )}

            {/* Finances & Net Profit Tab */}
            {activeTab === 'profit' && (
              <AdminProfitPanel
                token={token}
                data={data}
                onRefresh={() => void loadOverview(token)}
                showNotice={showNotice}
              />
            )}

            {/* Unified Customer CRM Tab */}
            {activeTab === 'crm' && (
              <AdminCrmPanel
                data={data}
                onSearchOrdersForPhone={(phone) => {
                  setSearchQuery(phone);
                  setOnlyPending(false);
                  setActiveTab('orders');
                }}
              />
            )}

            {/* 190-SKU Catalog Desk Tab */}
            {activeTab === 'catalog' && (
              <AdminCatalogPanel
                token={token}
                data={data}
                onRefresh={() => void loadOverview(token)}
                showNotice={showNotice}
              />
            )}

            {/* Instagram Reels & Google Hub Tab */}
            {activeTab === 'growth' && (
              <AdminGrowthPanel
                token={token}
                data={data}
                onRefresh={() => void loadOverview(token)}
                showNotice={showNotice}
              />
            )}

            {/* Operations Tasks Board Tab */}
            {activeTab === 'tasks' && (
              <AdminTasksPanel
                token={token}
                data={data}
                onRefresh={() => void loadOverview(token)}
                showNotice={showNotice}
              />
            )}
          </>
        )}
      </div>

      {/* Printable Packing & Shipping Slips Modal */}
      {slipOrders && slipOrders.length > 0 && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-4 print:static print:bg-white print:p-0">
          <div className="mx-auto max-w-2xl rounded-2xl bg-white p-5 shadow-2xl print:max-w-none print:rounded-none print:p-0 print:shadow-none">
            <div className="mb-4 flex items-center justify-between border-b border-[#DCD6C8] pb-3 print:hidden">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#0C472D]">
                  Mali India Packing Slips ({slipOrders.length})
                </h2>
                <p className="text-xs text-[#4A5951]">
                  Use browser Print / Save PDF to print labels & packing checklists
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-4 py-2 text-xs font-semibold text-[#DF9D26]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSlipOrders(null)}
                  aria-label="Close packing slips"
                  className="rounded-full border border-[#DCD6C8] p-2 text-[#4A5951] hover:text-[#1C2621]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {slipOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="break-inside-avoid rounded-xl border-2 border-[#1C2621] p-4 text-xs text-[#1C2621]"
                >
                  <div className="flex items-start justify-between border-b border-[#1C2621] pb-2">
                    <div>
                      <p className="font-serif text-lg font-bold text-[#0C472D]">MALI INDIA</p>
                      <p className="text-[11px]">
                        Vijay Nagar, Indore, MP 452010 • WhatsApp: +91 7610232411
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-bold">{ord.id}</p>
                      <p className="text-[11px] font-semibold uppercase">
                        {ord.payment_mode}
                        {ord.upi_app ? ` (${ord.upi_app})` : ''} • {ord.status}
                      </p>
                      {ord.upi_utr && (
                        <p className="font-mono text-[10.5px] font-semibold">
                          UTR: {ord.upi_utr}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-[#DCD6C8] p-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#4A5951]">
                        Deliver To:
                      </p>
                      <p className="mt-1 text-sm font-bold">{ord.customer_name}</p>
                      <p className="font-semibold">Mob: +91 {ord.phone}</p>
                      <p className="mt-1 leading-snug">
                        {ord.address}, {ord.city}, {ord.state_name}
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold">PIN: {ord.pincode}</p>
                    </div>

                    <div className="rounded-lg border border-[#DCD6C8] p-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#4A5951]">
                        Packing Checklist:
                      </p>
                      <ul className="mt-1 space-y-1">
                        {ord.items.map((it) => (
                          <li key={it.productId} className="flex justify-between">
                            <span>
                              [ ] {it.shortName} × {it.quantity}
                            </span>
                            <span className="font-semibold">{formatINR(it.price * it.quantity)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-2 flex justify-between border-t border-[#DCD6C8] pt-1 text-[11px] text-[#4A5951]">
                        <span>Shipping</span>
                        <span>{ord.shipping === 0 ? 'FREE' : formatINR(ord.shipping)}</span>
                      </div>
                      <div className="mt-1 flex justify-between font-bold">
                        <span>Total Value (GST Incl.)</span>
                        <span>{formatINR(ord.total)}</span>
                      </div>
                      {ord.admin_notes && (
                        <p className="mt-1.5 border-t border-dashed border-[#DCD6C8] pt-1 text-[10.5px]">
                          <strong>Dispatch Note:</strong> {ord.admin_notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-[#4A5951]">
                    Organic Garden Care / Live Plant Parcel • Handle Upright • Keep Away From Direct Sun
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
