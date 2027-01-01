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
import {
  ADMIN_BTN_DANGER,
  ADMIN_BTN_DANGER_CONFIRM,
  ADMIN_BTN_EMERALD,
  ADMIN_BTN_GOLD,
  ADMIN_BTN_GHOST,
  ADMIN_INPUT,
  ADMIN_PANEL,
  ADMIN_SEARCH_INPUT,
  ADMIN_SUBPANEL,
  adminFilterPill,
} from '../components/admin/adminTheme';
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
      return 'bg-[#0C472D] text-[#F3C25A] border-[#DF9D26]/45';
    case 'dispatched':
    case 'delivered':
    case 'completed':
    case 'active':
      return 'bg-[#14532D]/75 text-[#86EFAC] border-[#4ADE80]/35';
    case 'cancelled':
    case 'closed':
      return 'bg-[#8E1B24]/30 text-[#FDA4AF] border-[#F43F5E]/40';
    default:
      return 'bg-[#DF9D26]/18 text-[#F3C25A] border-[#DF9D26]/45';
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
      className={`sm:col-span-3 font-semibold ${ADMIN_INPUT}`}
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
      className={`sm:col-span-5 ${ADMIN_INPUT}`}
    />
    <button
      type="button"
      disabled={saving}
      onClick={onSave}
      className={`sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 font-semibold transition-colors disabled:opacity-60 ${
        savedFlash
          ? 'bg-[#14532D] text-[#86EFAC] border border-[#4ADE80]/40'
          : `${ADMIN_BTN_GOLD}`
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
      className={`sm:col-span-2 inline-flex items-center justify-center gap-1 border px-3 py-2 ${
        confirmDelete ? ADMIN_BTN_DANGER_CONFIRM : ADMIN_BTN_DANGER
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
      <div className="relative min-h-[82vh] overflow-hidden bg-[#04140D] py-12 sm:py-20 text-[#F7F5EE]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 18%, rgba(223, 157, 38, 0.16) 0%, rgba(12, 71, 45, 0.34) 38%, rgba(4, 20, 13, 0.98) 76%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-md px-4">
          <div className="obsidian-panel rounded-3xl p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F3C25A]">
              <Lock className="h-3.5 w-3.5 text-[#DF9D26]" />
              <span>Owner Console</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-medium text-[#F7F5EE]">
              Mali India Admin
            </h1>
            <p className="mt-1.5 text-xs text-[#B7C9BE]">
              Sign in with your <code className="text-[#F3C25A]">ADMIN_PASSWORD</code> configured in
              Cloudflare Worker Settings.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-pass" className="block text-xs font-medium text-[#DDE6E0]">
                  Admin Password
                </label>
                <input
                  id="admin-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin secret password"
                  className="mt-1.5 w-full rounded-xl border border-[#DF9D26]/45 bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#1C2621] placeholder:text-[#4A5951]/70 focus:border-[#DF9D26] focus:outline-none"
                />
              </div>

              {loginError && (
                <div className="flex items-start gap-2 rounded-xl border border-[#F43F5E]/40 bg-[#8E1B24]/25 px-3.5 py-2.5 text-xs text-[#FDA4AF]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className={`w-full px-6 py-3 text-sm ${ADMIN_BTN_GOLD}`}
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
    <div
      className={`relative min-h-screen bg-[#04140D] text-[#F7F5EE] py-6 sm:py-10 ${
        slipOrders ? 'print:py-0 print:bg-white' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 print:hidden"
        style={{
          background:
            'radial-gradient(ellipse at 72% 0%, rgba(223, 157, 38, 0.14) 0%, rgba(12, 71, 45, 0.28) 42%, transparent 78%)',
        }}
      />
      {/* Floating Always-Visible Toast (works at any mobile scroll position) */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#DF9D26]/65 bg-[#0C472D] px-5 py-2.5 text-xs font-semibold text-[#F3C25A] shadow-[0_12px_30px_-8px_rgba(0,0,0,0.85)] whitespace-nowrap print:hidden"
        >
          ✓ {toast}
        </div>
      )}

      <div
        className={`relative z-10 mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-5 ${
          slipOrders ? 'print:hidden' : ''
        }`}
      >
        {/* Top Command Header */}
        <div className="obsidian-panel rounded-3xl p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F3C25A]">
              <Sparkles className="h-3 w-3 text-[#DF9D26]" />
              Founder Executive Suite
            </span>
            <h1 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-[#F7F5EE]">
              Mali India Founder <span className="italic text-[#F3C25A]">Command Center</span>
            </h1>
            <p className="mt-0.5 text-xs text-[#B7C9BE]">
              Sab kuch ek jagah: Live Sales, P&amp;L Profit, CRM, 190 SKUs, Reels, Google SEO &amp; Daily Tasks
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadOverview(token)}
              disabled={loadingData}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs ${ADMIN_BTN_EMERALD}`}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-xs ${ADMIN_BTN_DANGER}`}
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {dataError && (
          <div className="rounded-xl border border-[#F43F5E]/40 bg-[#8E1B24]/25 px-4 py-3 text-xs font-medium text-[#FDA4AF]">
            {dataError}
          </div>
        )}

        {data && (
          <>
            {/* Live Integration Status Strip */}
            <div className="flex flex-wrap gap-2 rounded-2xl border border-[#DF9D26]/20 bg-[#072216]/85 p-3.5 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold ${
                  data.integrations.databaseConnected
                    ? 'border-[#4ADE80]/30 bg-[#14532D]/60 text-[#86EFAC]'
                    : 'border-[#F43F5E]/40 bg-[#8E1B24]/30 text-[#FDA4AF]'
                }`}
              >
                <Database className="h-3.5 w-3.5" />
                {data.integrations.databaseConnected
                  ? 'D1 Database: Connected'
                  : 'D1 Database: Pending DB ID'}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold ${
                  data.integrations.telegramConfigured
                    ? 'border-[#4ADE80]/30 bg-[#14532D]/60 text-[#86EFAC]'
                    : 'border-[#F7F5EE]/15 bg-[#04150D]/75 text-[#B7C9BE]'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {data.integrations.telegramConfigured
                  ? 'Telegram Alerts: Active'
                  : 'Telegram Alerts: Not Connected'}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold ${
                  data.integrations.gmbConfigured
                    ? 'border-[#4ADE80]/30 bg-[#14532D]/60 text-[#86EFAC]'
                    : data.integrations.gmbReviewUrl
                      ? 'border-[#DF9D26]/40 bg-[#DF9D26]/18 text-[#F3C25A]'
                      : 'border-[#F7F5EE]/15 bg-[#04150D]/75 text-[#B7C9BE]'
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
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold ${
                  data.socialStats?.apiConfigured
                    ? 'border-[#4ADE80]/30 bg-[#14532D]/60 text-[#86EFAC]'
                    : 'border-[#DF9D26]/35 bg-[#DF9D26]/15 text-[#F3C25A]'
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
              <div className={`${ADMIN_PANEL} p-4`}>
                <p className="text-[11px] uppercase tracking-wider text-[#B7C9BE]">Orders</p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#F7F5EE]">
                  {data.stats.totalOrders}{' '}
                  <span className="text-xs font-sans font-normal text-[#F3C25A]">
                    ({data.stats.pendingOrders} pending)
                  </span>
                </p>
              </div>
              <div className={`${ADMIN_PANEL} p-4`}>
                <p className="text-[11px] uppercase tracking-wider text-[#B7C9BE]">
                  Confirmed Revenue
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#86EFAC]">
                  {formatINR(data.stats.confirmedRevenueInr ?? data.stats.totalRevenueInr)}
                </p>
                {(data.stats.pendingValueInr ?? 0) > 0 && (
                  <p className="mt-0.5 text-[11px] text-[#F3C25A]">
                    +{formatINR(data.stats.pendingValueInr ?? 0)} pending verification
                  </p>
                )}
              </div>
              <div className={`${ADMIN_PANEL} p-4`}>
                <p className="text-[11px] uppercase tracking-wider text-[#B7C9BE]">₹99 Consults</p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#F7F5EE]">
                  {data.stats.totalBookings}{' '}
                  <span className="text-xs font-sans font-normal text-[#F3C25A]">
                    ({data.stats.pendingBookings} pending)
                  </span>
                </p>
              </div>
              <div className={`${ADMIN_PANEL} p-4`}>
                <p className="text-[11px] uppercase tracking-wider text-[#B7C9BE]">
                  Indore &amp; Reviews
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#F7F5EE]">
                  {data.stats.totalEnquiries} leads{' '}
                  <span className="text-sm font-sans font-normal text-[#F3C25A]">
                    • {data.stats.pendingReviews} rev. pending
                  </span>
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
                    className={`rounded-full px-3.5 py-2 text-xs transition-all ${adminFilterPill(
                      activeTab === tabKey
                    )}`}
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
                      className={ADMIN_SEARCH_INPUT}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setOnlyPending((v) => !v)}
                    className={`rounded-full px-3 py-1.5 text-xs whitespace-nowrap transition-colors ${adminFilterPill(
                      onlyPending
                    )}`}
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
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DF9D26]/45 bg-[#072216]/90 px-4 py-2.5 text-xs">
                <span className="text-[#DDE6E0]">
                  Showing latest <strong className="text-[#F3C25A]">{data.stats.loadedLimit ?? 250}</strong> records per section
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
                  className={`px-3.5 py-1 ${ADMIN_BTN_GOLD}`}
                >
                  Load Full History (Up to 2,000)
                </button>
              </div>
            )}

            {/* Tab Panels */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {/* Order Dispatch Toolbar: Status Filter + CSV Export + Bulk Packing Slips */}
                <div className={`${ADMIN_PANEL} flex flex-wrap items-center justify-between gap-2.5 p-3 text-xs`}>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', ...ORDER_STATUSES] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setOrderStatusFilter(st)}
                        className={`rounded-full px-3 py-1 text-[11px] capitalize transition-colors ${adminFilterPill(
                          orderStatusFilter === st
                        )}`}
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
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 ${ADMIN_BTN_GHOST}`}
                    >
                      <Download className="h-3.5 w-3.5 text-[#DF9D26]" />
                      <span>CSV ({filteredOrders.length})</span>
                    </button>
                    <button
                      type="button"
                      disabled={filteredOrders.length === 0}
                      onClick={() => setSlipOrders(filteredOrders)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 ${ADMIN_BTN_GOLD}`}
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print Slips ({filteredOrders.length})</span>
                    </button>
                  </div>
                </div>

                {filteredOrders.length === 0 ? (
                  <p className={`${ADMIN_PANEL} p-6 text-center text-xs text-[#B7C9BE]`}>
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
                        className={`${ADMIN_PANEL} p-4 sm:p-5 space-y-3 text-xs`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#DF9D26]/18 pb-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-serif text-lg font-semibold text-[#F7F5EE]">
                                {order.id} • <span className="text-[#F3C25A]">{formatINR(order.total)}</span>
                              </p>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusPillClasses(
                                  order.status
                                )}`}
                              >
                                {order.status}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[#B7C9BE]">
                              <span className="font-medium text-[#DDE6E0]">{order.customer_name}</span> •{' '}
                              <a href={`tel:+91${order.phone}`} className="underline text-[#F3C25A]">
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
                                className="inline-flex items-center gap-1 font-semibold text-[#86EFAC] underline"
                              >
                                <MessageCircle className="h-3 w-3" /> WhatsApp
                              </a>{' '}
                              •{' '}
                              <button
                                type="button"
                                onClick={() => setSlipOrders([order])}
                                className="inline-flex items-center gap-1 font-semibold text-[#F3C25A] underline"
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
                                className="inline-flex items-center gap-1 font-semibold text-[#DF9D26] underline"
                              >
                                <Star className="h-3 w-3" /> Ask Review
                              </a>
                            </p>
                            <p className="mt-1 text-[#DDE6E0]">
                              {order.address}, {order.city}, {order.state_name} — {order.pincode}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/85 px-2.5 py-0.5 font-semibold text-[#F3C25A]">
                              {order.payment_mode}
                              {order.upi_app ? ` (${order.upi_app})` : ''}
                            </span>
                            {order.upi_utr && (
                              <p className="mt-1 font-mono text-[11px] font-semibold text-[#F3C25A]">
                                UTR: {order.upi_utr}
                              </p>
                            )}
                            <p className="mt-1 text-[11px] text-[#B7C9BE]">
                              {new Date(order.created_at).toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>

                        <ul className={`space-y-1 ${ADMIN_SUBPANEL} px-3.5 py-2.5 text-[#DDE6E0]`}>
                          {order.items.map((it) => (
                            <li key={it.productId} className="flex justify-between">
                              <span>
                                {it.shortName} × {it.quantity}
                              </span>
                              <span className="font-mono text-[#F3C25A]">{formatINR(it.price * it.quantity)}</span>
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
                  <p className={`${ADMIN_PANEL} p-6 text-center text-xs text-[#B7C9BE]`}>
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
                        className={`${ADMIN_PANEL} p-4 sm:p-5 space-y-3 text-xs`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-serif text-lg font-semibold text-[#F7F5EE]">
                                {b.id} • <span className="text-[#F3C25A]">{b.date_label} ({b.time_slot})</span>
                              </p>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusPillClasses(
                                  b.status
                                )}`}
                              >
                                {b.status}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[#B7C9BE]">
                              <span className="font-medium text-[#DDE6E0]">{b.name}</span> ({b.city}) •{' '}
                              <a href={`tel:+91${b.phone}`} className="underline text-[#F3C25A]">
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
                                className="font-semibold text-[#86EFAC] underline"
                              >
                                WhatsApp
                              </a>
                            </p>
                            <p className="mt-1 text-[#DDE6E0]">
                              Categories: {b.categories.join(', ')}
                            </p>
                            {b.issue_notes && (
                              <p className="mt-1 text-[#B7C9BE]">Issue: {b.issue_notes}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <span className="rounded-full border border-[#DF9D26]/35 bg-[#DF9D26]/18 px-2.5 py-0.5 font-semibold text-[#F3C25A]">
                              ₹{b.fee_inr} {b.upi_app ? `• ${b.upi_app}` : ''}
                            </span>
                            {b.upi_utr && (
                              <p className="mt-1 font-mono text-[11px] font-semibold text-[#F3C25A]">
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
                  <p className={`${ADMIN_PANEL} p-6 text-center text-xs text-[#B7C9BE]`}>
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
                        className={`${ADMIN_PANEL} p-4 sm:p-5 space-y-3 text-xs`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-serif text-lg font-semibold text-[#F7F5EE]">
                                {eq.id} • <span className="text-[#F3C25A]">{eq.area} ({eq.garden_size})</span>
                              </p>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusPillClasses(
                                  eq.status
                                )}`}
                              >
                                {eq.status}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[#B7C9BE]">
                              <span className="font-medium text-[#DDE6E0]">{eq.name}</span> •{' '}
                              <a href={`tel:+91${eq.phone}`} className="underline text-[#F3C25A]">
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
                                className="font-semibold text-[#86EFAC] underline"
                              >
                                WhatsApp
                              </a>
                            </p>
                            {eq.notes && <p className="mt-1 text-[#DDE6E0]">Notes: {eq.notes}</p>}
                          </div>
                          <span className="text-[11px] text-[#B7C9BE]">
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
                  <p className={`${ADMIN_PANEL} p-6 text-center text-xs text-[#B7C9BE]`}>
                    No matching reviews found.
                  </p>
                ) : (
                  filteredReviews.map((rev: AdminReviewRow) => {
                    const isPublished = Number(rev.approved) === 1;
                    return (
                      <div
                        key={rev.id}
                        className={`${ADMIN_PANEL} p-4 sm:p-5 space-y-2.5 text-xs`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-lg font-semibold text-[#F7F5EE]">
                              {rev.author_name} ({rev.city})
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-[#F3C25A] font-semibold">
                              <Star className="h-3.5 w-3.5 fill-[#DF9D26] text-[#DF9D26]" />
                              {rev.rating}
                            </span>
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-semibold ${
                              isPublished
                                ? 'border-[#4ADE80]/30 bg-[#14532D]/70 text-[#86EFAC]'
                                : 'border-[#DF9D26]/45 bg-[#DF9D26]/18 text-[#F3C25A]'
                            }`}
                          >
                            {isPublished ? 'LIVE ON SITE' : 'PENDING APPROVAL'}
                          </span>
                        </div>
                        <p className="text-[#F7F5EE] leading-relaxed">“{rev.quote}”</p>
                        <p className="text-[11px] text-[#B7C9BE]">
                          Service: {rev.service_used}
                          {rev.order_or_booking_ref ? ` • Ref: ${rev.order_or_booking_ref}` : ''}
                          {rev.phone ? ` • Phone: ${rev.phone}` : ''}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            disabled={savingId === rev.id}
                            onClick={() => void handleReviewModerate(rev, !isPublished)}
                            className={`inline-flex items-center gap-1 px-4 py-1.5 ${
                              isPublished ? ADMIN_BTN_EMERALD : ADMIN_BTN_GOLD
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>{isPublished ? 'Hide' : 'Approve & Publish Live'}</span>
                          </button>
                          <button
                            type="button"
                            disabled={savingId === rev.id}
                            onClick={() => void handleReviewDelete(rev.id)}
                            className={`inline-flex items-center gap-1 border px-3.5 py-1.5 ${
                              confirmDeleteId === rev.id
                                ? ADMIN_BTN_DANGER_CONFIRM
                                : ADMIN_BTN_DANGER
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
                <div className={`${ADMIN_PANEL} p-5 space-y-4 text-xs`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DF9D26]/18 pb-3">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#F7F5EE]">
                        Instagram Live Sync (@{data.socialStats?.username ?? 'mali_india777'})
                      </h2>
                      <p className="text-[#B7C9BE]">
                        Auto-syncs Followers & Last 90 Days Views via Meta Graph API (30m cache)
                      </p>
                    </div>
                    <span className="rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/80 px-2.5 py-0.5 font-semibold text-[#F3C25A]">
                      Source: {data.socialStats?.source ?? 'fallback'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className={`${ADMIN_SUBPANEL} p-3`}>
                      <p className="text-[10.5px] uppercase tracking-wider text-[#B7C9BE]">
                        Website Showing Followers
                      </p>
                      <p className="mt-1 font-serif text-2xl font-semibold text-[#F3C25A]">
                        {formatCompactCount(data.socialStats?.followersCount ?? 72700)}{' '}
                        <span className="text-[11px] font-sans font-normal text-[#B7C9BE]">
                          ({(data.socialStats?.followersCount ?? 72700).toLocaleString('en-IN')})
                        </span>
                      </p>
                    </div>
                    <div className={`${ADMIN_SUBPANEL} p-3`}>
                      <p className="text-[10.5px] uppercase tracking-wider text-[#B7C9BE]">
                        Last 90 Days Views
                      </p>
                      <p className="mt-1 font-serif text-2xl font-semibold text-[#F7F5EE]">
                        {data.socialStats?.views90d
                          ? formatViewsCount(data.socialStats.views90d, 'en')
                          : 'Not Set'}{' '}
                        {data.socialStats?.views90d ? (
                          <span className="text-[11px] font-sans font-normal text-[#B7C9BE]">
                            ({data.socialStats.views90d.toLocaleString('en-IN')})
                          </span>
                        ) : null}
                      </p>
                    </div>
                  </div>

                  {data.socialStats?.lastError && (
                    <div className="rounded-xl border border-[#F43F5E]/40 bg-[#8E1B24]/25 px-3 py-2 text-[#FDA4AF]">
                      Meta API note: {data.socialStats.lastError}
                    </div>
                  )}

                  <div className="space-y-3 border-t border-[#DF9D26]/18 pt-3">
                    <p className="font-semibold text-[#F3C25A]">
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
                      className={`w-full ${ADMIN_INPUT}`}
                    />
                    <input
                      type="text"
                      value={igUserIdInput}
                      onChange={(e) => setIgUserIdInput(e.target.value)}
                      placeholder="Optional IG User ID (auto-detected automatically)"
                      className={`w-full ${ADMIN_INPUT}`}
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
                        className={`inline-flex items-center gap-1.5 px-4 py-2 ${ADMIN_BTN_GOLD}`}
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
                          className={`px-4 py-2 ${ADMIN_BTN_EMERALD}`}
                        >
                          Sync Now
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[#DF9D26]/18 pt-3">
                    <p className="font-semibold text-[#F3C25A]">
                      2. Manual Override (Optional Instant Numbers)
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="number"
                        value={manualFollowersInput}
                        onChange={(e) => setManualFollowersInput(e.target.value)}
                        placeholder="Followers e.g. 72700"
                        className={ADMIN_INPUT}
                      />
                      <input
                        type="number"
                        value={manualViewsInput}
                        onChange={(e) => setManualViewsInput(e.target.value)}
                        placeholder="90d Views e.g. 1800000"
                        className={ADMIN_INPUT}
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
                        className={`px-4 py-2 ${ADMIN_BTN_EMERALD}`}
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
                        className={`px-4 py-2 ${ADMIN_BTN_GHOST}`}
                      >
                        Use Auto Only
                      </button>
                    </div>
                  </div>
                </div>

                {/* Verified Google Business Profile Card */}
                <div className={`${ADMIN_PANEL} p-5 space-y-4 text-xs`}>
                  <div className="flex items-start justify-between gap-2 border-b border-[#DF9D26]/18 pb-3">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#F7F5EE]">
                        Google Business Profile (GMB)
                      </h2>
                      <p className="text-[#B7C9BE]">
                        Auto-syncs MALI INDIA stars, photos & verified Google reviews every 2h
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                        data.gmbStats?.fetchedAt && !data.gmbStats?.lastError
                          ? 'border-[#4ADE80]/30 bg-[#14532D]/70 text-[#86EFAC]'
                          : 'border-[#DF9D26]/35 bg-[#0C472D]/80 text-[#F3C25A]'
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

                  <div className={`space-y-2 ${ADMIN_SUBPANEL} p-3.5 text-[#DDE6E0]`}>
                    <p>
                      <strong className="text-[#F3C25A]">Place ID:</strong>{' '}
                      <code className="font-mono text-[#F7F5EE]">
                        {data.gmbStats?.placeId || data.integrations.gmbPlaceId || 'Not Set'}
                      </code>
                    </p>
                    <p className="break-all">
                      <strong className="text-[#F3C25A]">Direct Review Link:</strong>{' '}
                      {data.integrations.gmbReviewUrl ? (
                        <a
                          href={data.integrations.gmbReviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#86EFAC] underline"
                        >
                          <span>{data.integrations.gmbReviewUrl}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        'Not set'
                      )}
                    </p>
                    <p>
                      <strong className="text-[#F3C25A]">Places Auto-Sync Status:</strong>{' '}
                      {data.gmbStats?.rating !== null && data.gmbStats?.rating !== undefined ? (
                        <span className="font-semibold text-[#86EFAC]">
                          ✓ {data.gmbStats.reviews.length} review cards live (2h D1 cache)
                        </span>
                      ) : data.gmbStats?.placeName ? (
                        <span className="font-semibold text-[#86EFAC]">
                          ✓ Connected to {data.gmbStats.placeName} — 0 public Google reviews yet (auto-syncs every 2h as reviews arrive)
                        </span>
                      ) : (
                        <span className="text-[#F3C25A]">
                          Google Places API Key paste karte hi Google ke reviews & stars live aa jayenge.
                        </span>
                      )}
                    </p>
                  </div>

                  {data.gmbStats?.lastError && (
                    <div className="rounded-xl border border-[#F43F5E]/40 bg-[#8E1B24]/25 px-3 py-2 text-[#FDA4AF]">
                      Google API note: {data.gmbStats.lastError}
                    </div>
                  )}

                  <div className="space-y-3 border-t border-[#DF9D26]/18 pt-3">
                    <p className="font-semibold text-[#F3C25A]">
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
                      className={`w-full ${ADMIN_INPUT}`}
                    />
                    <input
                      type="text"
                      value={gmbPlaceIdInput}
                      onChange={(e) => setGmbPlaceIdInput(e.target.value)}
                      placeholder="GMB Place ID (ChIJ...)"
                      className={`w-full ${ADMIN_INPUT}`}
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
                        className={`inline-flex items-center gap-1.5 px-4 py-2 ${ADMIN_BTN_GOLD}`}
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
                          className={`px-4 py-2 ${ADMIN_BTN_EMERALD}`}
                        >
                          Sync Google Now
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="leading-relaxed text-[#B7C9BE] border-t border-[#DF9D26]/18 pt-3">
                    Google Cloud Console (`My Maps Project`) me <strong className="text-[#DDE6E0]">Billing ($300 free)</strong>{' '}
                    &amp; <strong className="text-[#DDE6E0]">Places API (New)</strong> Enable karke{' '}
                    <strong className="text-[#DDE6E0]">Keys &amp; Credentials → Create API key</strong> se key copy karein aur
                    upar paste kar dein — Google Maps ke 5-star reviews photo, date &amp; rating ke
                    sath homepage par aa jayenge.
                  </p>
                </div>

                {/* Direct PhonePe / UPI Payment Settings Card */}
                <div className={`lg:col-span-2 ${ADMIN_PANEL} p-5 space-y-4 text-xs`}>
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#DF9D26]/18 pb-3">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#F7F5EE]">
                        Direct PhonePe / UPI Payment (0% Extra Fee)
                      </h2>
                      <p className="text-[#B7C9BE]">
                        Checkout (Plants + Khaad) aur ₹99 Video Consultation dono me live dikhta hai
                      </p>
                    </div>
                    <span className="rounded-full border border-[#DF9D26]/40 bg-[#0C472D] px-3 py-0.5 text-[10.5px] font-semibold text-[#F3C25A]">
                      Active: {data.paymentConfig?.upiId || upiIdInput}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3 items-start">
                    <div className="md:col-span-2 space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block font-semibold text-[#F3C25A] mb-1">
                            UPI ID (PhonePe / GPay / Paytm)
                          </label>
                          <input
                            type="text"
                            value={upiIdInput}
                            onChange={(e) => setUpiIdInput(e.target.value)}
                            placeholder="e.g. 7610232411-4@ybl"
                            className={`w-full font-mono ${ADMIN_INPUT}`}
                          />
                        </div>
                        <div>
                          <label className="block font-semibold text-[#F3C25A] mb-1">
                            Bank / Account Display Name
                          </label>
                          <input
                            type="text"
                            value={payeeNameInput}
                            onChange={(e) => setPayeeNameInput(e.target.value)}
                            placeholder="e.g. PRASHANT SHRIVASTAVA"
                            className={`w-full ${ADMIN_INPUT}`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-[#F3C25A] mb-1">
                          QR Image Path / URL (Optional — change if switching UPI ID)
                        </label>
                        <input
                          type="text"
                          value={qrUrlInput}
                          onChange={(e) => setQrUrlInput(e.target.value)}
                          placeholder="/images/mali-india-upi-qr.jpg"
                          className={`w-full ${ADMIN_INPUT}`}
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-[#F3C25A] mb-1">
                          Payment Verification Mode (₹0 Extra Fee)
                        </label>
                        <select
                          value={payProvider}
                          onChange={(e) => setPayProvider(e.target.value as PaymentProvider)}
                          className={`w-full font-medium ${ADMIN_INPUT}`}
                        >
                          <option value="manual">Direct UPI + 15m Timer &amp; Locked UTR (Manual Confirm in App)</option>
                          <option value="paytm_business">Paytm for Business (Auto-Verify with Paytm MID)</option>
                          <option value="phonepe_pg">PhonePe Business PG Official (OAuth v2 Auto-Verify)</option>
                        </select>
                      </div>

                      {payProvider === 'paytm_business' && (
                        <div className={`${ADMIN_SUBPANEL} border-[#DF9D26]/45 p-3 space-y-2`}>
                          <p className="text-[11px] font-semibold text-[#F3C25A]">
                            Paytm for Business Auto-Verify Config (Checks exact Order Ref + Paise)
                          </p>
                          <input
                            type="text"
                            value={paytmMidInput}
                            onChange={(e) => setPaytmMidInput(e.target.value)}
                            placeholder="Paytm Merchant ID (MID)"
                            className={`w-full font-mono ${ADMIN_INPUT}`}
                          />
                        </div>
                      )}

                      {payProvider === 'phonepe_pg' && (
                        <div className={`${ADMIN_SUBPANEL} border-[#DF9D26]/45 p-3 space-y-2`}>
                          <p className="text-[11px] font-semibold text-[#F3C25A]">
                            PhonePe Standard Checkout v2 Credentials{' '}
                            {data.paymentConfig?.hasPhonepeSecret ? '(Secret Stored Safely)' : ''}
                          </p>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            <input
                              type="text"
                              value={phonepeClientIdInput}
                              onChange={(e) => setPhonepeClientIdInput(e.target.value)}
                              placeholder="Client ID"
                              className={`w-full font-mono ${ADMIN_INPUT}`}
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
                              className={`w-full font-mono ${ADMIN_INPUT}`}
                            />
                            <input
                              type="text"
                              value={phonepeVersionInput}
                              onChange={(e) => setPhonepeVersionInput(e.target.value)}
                              placeholder="Client Version (default: 1)"
                              className={`w-full font-mono ${ADMIN_INPUT}`}
                            />
                            <select
                              value={phonepeEnvInput}
                              onChange={(e) =>
                                setPhonepeEnvInput(
                                  e.target.value === 'sandbox' ? 'sandbox' : 'production'
                                )
                              }
                              className={`w-full ${ADMIN_INPUT}`}
                            >
                              <option value="production">Production (Live)</option>
                              <option value="sandbox">Sandbox (Test)</option>
                            </select>
                          </div>
                        </div>
                      )}

                      <label className="inline-flex items-center gap-2 cursor-pointer text-[#DDE6E0]">
                        <input
                          type="checkbox"
                          checked={showQrInput}
                          onChange={(e) => setShowQrInput(e.target.checked)}
                          className="h-4 w-4 rounded accent-[#DF9D26]"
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
                          className={`inline-flex items-center gap-1.5 px-4 py-2 ${ADMIN_BTN_GOLD}`}
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>{paymentSaving ? 'Saving...' : 'Save UPI Settings'}</span>
                        </button>
                      </div>
                    </div>

                    {showQrInput && qrUrlInput.trim() && (
                      <div className="flex flex-col items-center rounded-xl border border-[#DF9D26]/35 bg-[#04150D] p-3 text-center">
                        <img
                          src={qrUrlInput.trim()}
                          alt="Live Mali India UPI QR"
                          className="w-36 rounded-lg border border-[#DF9D26]/30 object-contain bg-white p-1"
                        />
                        <p className="mt-2 font-mono text-[11px] text-[#F3C25A]">{upiIdInput}</p>
                        <p className="text-[10.5px] text-[#F7F5EE]">{payeeNameInput}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Audit Trail Tab */}
            {activeTab === 'audit' && (
              <div className={`${ADMIN_PANEL} p-5 space-y-4`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-xl font-medium text-[#F7F5EE]">
                      Admin Security &amp; Activity Audit Trail
                    </h2>
                    <p className="text-xs text-[#B7C9BE]">
                      Immutable log of logins, failed password attempts, status changes, deletions &amp;
                      integration updates (auto-retained for 90 days in D1).
                    </p>
                  </div>
                </div>

                {!data.auditLogs || data.auditLogs.length === 0 ? (
                  <p className={`${ADMIN_SUBPANEL} p-4 text-xs text-[#B7C9BE]`}>
                    No audit events recorded yet. Actions taken from this panel appear here live.
                  </p>
                ) : (
                  <div className={`divide-y divide-[#DF9D26]/15 ${ADMIN_SUBPANEL} text-xs`}>
                    {data.auditLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                log.action.includes('failed') || log.action.includes('deleted')
                                  ? 'border-[#F43F5E]/40 bg-[#8E1B24]/30 text-[#FDA4AF]'
                                  : 'border-[#4ADE80]/30 bg-[#14532D]/60 text-[#86EFAC]'
                              }`}
                            >
                              {log.action}
                            </span>
                            {log.target_id && (
                              <span className="font-mono text-[11px] font-semibold text-[#F3C25A]">
                                {log.target_type}:{log.target_id}
                              </span>
                            )}
                            <span className="text-[11px] text-[#B7C9BE]">IP: {log.client_ip}</span>
                          </div>
                          <p className="text-[#DDE6E0]">{log.summary}</p>
                        </div>
                        <span className="shrink-0 font-mono text-[10.5px] text-[#B7C9BE]">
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
