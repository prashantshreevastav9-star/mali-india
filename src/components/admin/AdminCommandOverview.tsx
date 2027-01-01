import React, { useMemo } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  MapPin,
  Package,
  Phone,
  Sprout,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import type { AdminOverviewResponse } from '../../utils/api';
import { getIstDateIso } from '../../utils/dates';
import { formatINR } from '../../utils/format';
import { InstagramIcon } from '../InstagramIcon';
import { ADMIN_PANEL, ADMIN_SUBPANEL } from './adminTheme';

export type DashboardJumpTab =
  | 'overview'
  | 'orders'
  | 'bookings'
  | 'enquiries'
  | 'crm'
  | 'profit'
  | 'catalog'
  | 'growth'
  | 'tasks'
  | 'reviews'
  | 'social'
  | 'audit';

interface AdminCommandOverviewProps {
  data: AdminOverviewResponse;
  onJumpTab: (tab: DashboardJumpTab, filterPending?: boolean) => void;
}

const CONFIRMED_STATUSES = new Set(['confirmed', 'packed', 'dispatched', 'delivered']);

export const AdminCommandOverview: React.FC<AdminCommandOverviewProps> = ({ data, onJumpTab }) => {
  const analytics = useMemo(() => {
    const dayKeys: string[] = [];
    for (let offset = -13; offset <= 0; offset += 1) {
      dayKeys.push(getIstDateIso(offset));
    }
    const dayRevMap = new Map<string, number>(dayKeys.map((d) => [d, 0]));
    const dayOrdCountMap = new Map<string, number>(dayKeys.map((d) => [d, 0]));

    const itemMap = new Map<string, { name: string; qty: number; rev: number }>();
    const cityMap = new Map<string, { orders: number; rev: number }>();
    const phones = new Set<string>();
    let upiOrders = 0;
    let codOrders = 0;
    let pendingUtrCount = 0;
    let todaySalesInr = 0;
    let todayOrderCount = 0;
    const todayIso = getIstDateIso(0);

    for (const o of data.orders) {
      if (o.phone) phones.add(o.phone.slice(-10));
      const istDay = new Date(o.created_at).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
      const isCancelled = o.status === 'cancelled';

      if (!isCancelled) {
        if (o.payment_mode?.toLowerCase().includes('upi')) upiOrders += 1;
        else codOrders += 1;
        if (o.status === 'pending' && o.upi_utr) pendingUtrCount += 1;

        if (istDay === todayIso) {
          todayOrderCount += 1;
          todaySalesInr += Number(o.total || 0);
        }
        if (dayRevMap.has(istDay)) {
          dayRevMap.set(istDay, (dayRevMap.get(istDay) || 0) + Number(o.total || 0));
          dayOrdCountMap.set(istDay, (dayOrdCountMap.get(istDay) || 0) + 1);
        }

        const cKey = (o.city || 'Unknown').trim();
        const prevCity = cityMap.get(cKey) ?? { orders: 0, rev: 0 };
        cityMap.set(cKey, { orders: prevCity.orders + 1, rev: prevCity.rev + Number(o.total || 0) });

        for (const it of o.items) {
          const prevItem = itemMap.get(it.productId) ?? { name: it.shortName, qty: 0, rev: 0 };
          itemMap.set(it.productId, {
            name: it.shortName,
            qty: prevItem.qty + it.quantity,
            rev: prevItem.rev + it.price * it.quantity,
          });
        }
      }
    }

    for (const b of data.bookings) {
      if (b.phone) phones.add(b.phone.slice(-10));
    }
    for (const e of data.enquiries) {
      if (e.phone) phones.add(e.phone.slice(-10));
    }

    const dailySeries = dayKeys.map((d) => ({
      date: d,
      label: d.slice(5),
      revenue: dayRevMap.get(d) || 0,
      count: dayOrdCountMap.get(d) || 0,
    }));
    const maxDayRev = Math.max(100, ...dailySeries.map((d) => d.revenue));

    const topProducts = [...itemMap.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);
    const topCities = [...cityMap.entries()]
      .map(([city, v]) => ({ city, ...v }))
      .sort((a, b) => b.rev - a.rev)
      .slice(0, 5);

    const openTasks = (data.tasks ?? []).filter((t) => t.status !== 'done');
    const highTasks = openTasks.filter((t) => t.priority === 'high');
    const totalOrdersRevenue = data.stats.confirmedRevenueInr ?? 0;
    const totalConsultRevenue = data.stats.confirmedConsultRevenueInr ?? 0;
    const grossConfirmed = totalOrdersRevenue + totalConsultRevenue;
    const totalExpenses =
      data.stats.totalLoggedExpensesInr ??
      (data.expenses ?? []).reduce((s, e) => s + Number(e.amount_inr || 0), 0);
    const netProfit = grossConfirmed - totalExpenses;
    const avgOrderValue =
      data.orders.filter((o) => CONFIRMED_STATUSES.has(o.status)).length > 0
        ? Math.round(
            totalOrdersRevenue / data.orders.filter((o) => CONFIRMED_STATUSES.has(o.status)).length
          )
        : 0;

    return {
      dailySeries,
      maxDayRev,
      topProducts,
      topCities,
      uniqueContacts: phones.size,
      upiOrders,
      codOrders,
      pendingUtrCount,
      todaySalesInr,
      todayOrderCount,
      openTasksCount: openTasks.length,
      highTasksCount: highTasks.length,
      grossConfirmed,
      totalExpenses,
      netProfit,
      avgOrderValue,
    };
  }, [data]);

  const gmbRating = data.gmbStats?.rating ?? 5;
  const gmbCount = data.gmbStats?.totalRatings ?? 0;

  return (
    <div className="space-y-5">
      {/* Founder Financial & Growth Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onJumpTab('profit')}
          className={`${ADMIN_PANEL} p-4 text-left transition hover:border-[#DF9D26]/55`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B7C9BE]">
            <span>Net Profit (Live)</span>
            <Wallet className="h-3.5 w-3.5 text-[#DF9D26]" />
          </div>
          <p
            className={`mt-1 font-serif text-2xl font-semibold ${
              analytics.netProfit >= 0 ? 'text-[#86EFAC]' : 'text-[#FDA4AF]'
            }`}
          >
            {formatINR(analytics.netProfit)}
          </p>
          <p className="mt-0.5 text-[11px] text-[#B7C9BE]">
            Sales {formatINR(analytics.grossConfirmed)} − Exp {formatINR(analytics.totalExpenses)}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab('orders')}
          className={`${ADMIN_PANEL} p-4 text-left transition hover:border-[#DF9D26]/55`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B7C9BE]">
            <span>Today Orders</span>
            <TrendingUp className="h-3.5 w-3.5 text-[#DF9D26]" />
          </div>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#F7F5EE]">
            {analytics.todayOrderCount}{' '}
            <span className="text-sm font-sans font-normal text-[#F3C25A]">
              ({formatINR(analytics.todaySalesInr)})
            </span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#B7C9BE]">
            Avg Order Value: {analytics.avgOrderValue ? formatINR(analytics.avgOrderValue) : '—'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab('crm')}
          className={`${ADMIN_PANEL} p-4 text-left transition hover:border-[#DF9D26]/55`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B7C9BE]">
            <span>Unique Buyers/Leads</span>
            <Users className="h-3.5 w-3.5 text-[#DF9D26]" />
          </div>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#F7F5EE]">
            {analytics.uniqueContacts}
          </p>
          <p className="mt-0.5 text-[11px] text-[#B7C9BE]">
            UPI: {analytics.upiOrders} • COD: {analytics.codOrders}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab('growth')}
          className={`${ADMIN_PANEL} p-4 text-left transition hover:border-[#DF9D26]/55`}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B7C9BE]">
            <span>IG &amp; Google Trust</span>
            <InstagramIcon className="h-3.5 w-3.5 text-[#DF9D26]" />
          </div>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#F7F5EE]">
            {gmbRating.toFixed(1)}★{' '}
            <span className="text-xs font-sans font-normal text-[#B7C9BE]">({gmbCount} GMB)</span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#B7C9BE]">
            IG: {((data.socialStats?.followersCount ?? 74000) / 1000).toFixed(1)}K followers
          </p>
        </button>
      </div>

      {/* Daily Action Queue + External Console Deck */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className={`${ADMIN_PANEL} p-5 lg:col-span-7 space-y-3`}>
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-medium text-[#F7F5EE]">
              आज के ज़रूरी काम (Action Queue)
            </h2>
            <span className="rounded-full border border-[#4ADE80]/30 bg-[#14532D]/60 px-2.5 py-0.5 text-[11px] font-semibold text-[#86EFAC]">
              Live Synced
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
            <button
              type="button"
              onClick={() => onJumpTab('orders', true)}
              className={`flex items-center justify-between ${ADMIN_SUBPANEL} px-3.5 py-2.5 transition-colors hover:border-[#DF9D26]/60`}
            >
              <span className="flex items-center gap-2 font-medium text-[#F7F5EE]">
                <Package className="h-4 w-4 text-[#F3C25A]" />
                Pending Orders ({data.stats.pendingOrders})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DF9D26]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('bookings', true)}
              className={`flex items-center justify-between ${ADMIN_SUBPANEL} px-3.5 py-2.5 transition-colors hover:border-[#DF9D26]/60`}
            >
              <span className="flex items-center gap-2 font-medium text-[#F7F5EE]">
                <Phone className="h-4 w-4 text-[#F3C25A]" />
                Pending ₹99 Video Calls ({data.stats.pendingBookings})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DF9D26]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('enquiries', true)}
              className={`flex items-center justify-between ${ADMIN_SUBPANEL} px-3.5 py-2.5 transition-colors hover:border-[#DF9D26]/60`}
            >
              <span className="flex items-center gap-2 font-medium text-[#F7F5EE]">
                <MapPin className="h-4 w-4 text-[#86EFAC]" />
                Indore Mali Leads ({data.enquiries.filter((e) => e.status === 'new').length} new)
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DF9D26]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('tasks')}
              className={`flex items-center justify-between ${ADMIN_SUBPANEL} px-3.5 py-2.5 transition-colors hover:border-[#DF9D26]/60`}
            >
              <span className="flex items-center gap-2 font-medium text-[#F7F5EE]">
                <ClipboardList className="h-4 w-4 text-[#86EFAC]" />
                Open Tasks ({analytics.openTasksCount}
                {analytics.highTasksCount > 0 ? `, ${analytics.highTasksCount} urgent` : ''})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DF9D26]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('reviews', true)}
              className={`flex items-center justify-between ${ADMIN_SUBPANEL} px-3.5 py-2.5 transition-colors hover:border-[#DF9D26]/60`}
            >
              <span className="flex items-center gap-2 font-medium text-[#F7F5EE]">
                <CheckCircle2 className="h-4 w-4 text-[#86EFAC]" />
                Pending Site Reviews ({data.stats.pendingReviews})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DF9D26]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('orders', true)}
              className={`flex items-center justify-between ${ADMIN_SUBPANEL} px-3.5 py-2.5 transition-colors hover:border-[#DF9D26]/60`}
            >
              <span className="flex items-center gap-2 font-medium text-[#F7F5EE]">
                <AlertCircle className="h-4 w-4 text-[#DF9D26]" />
                UTR Slip Verification ({analytics.pendingUtrCount})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DF9D26]" />
            </button>
          </div>
        </div>

        {/* All Tools 1-Click Launcher */}
        <div className={`${ADMIN_PANEL} p-5 lg:col-span-5 space-y-3`}>
          <h2 className="font-serif text-lg font-medium text-[#F7F5EE]">
            Direct Control Links (Sab Kuch Ek Jagah)
          </h2>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { label: 'GMB Reviews Reply', url: 'https://business.google.com/u/2/reviews' },
              { label: 'Search Console', url: 'https://search.google.com/search-console?authuser=2' },
              { label: 'Merchant Center', url: 'https://merchants.google.com/mc/overview?authuser=2' },
              { label: 'IG @mali_india777', url: 'https://www.instagram.com/mali_india777/' },
              { label: 'Live Shop Store', url: '/shop' },
              { label: '177 Plants Page', url: '/plants' },
              { label: 'Merchant XML Feed', url: '/merchant-feed.xml' },
              { label: 'WhatsApp Helpdesk', url: 'https://wa.me/917610232411' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-between ${ADMIN_SUBPANEL} px-3 py-2 font-semibold text-[#F3C25A] transition-colors hover:border-[#DF9D26]/65 hover:bg-[#0C472D]/70`}
              >
                <span className="truncate">{item.label}</span>
                <ExternalLink className="h-3 w-3 shrink-0 text-[#DF9D26]" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 14-Day Revenue Trend + Top Products & Cities */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className={`${ADMIN_PANEL} p-5 lg:col-span-6 space-y-3`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#DF9D26]" />
              <h2 className="font-serif text-lg font-medium text-[#F7F5EE]">
                Last 14 Days Orders Trend (IST)
              </h2>
            </div>
            <span className="text-[11px] text-[#B7C9BE]">Excludes cancelled</span>
          </div>

          <div className={`flex h-36 items-end gap-1.5 ${ADMIN_SUBPANEL} p-3 pt-6`}>
            {analytics.dailySeries.map((day) => {
              const pct = Math.max(4, Math.round((day.revenue / analytics.maxDayRev) * 100));
              return (
                <div
                  key={day.date}
                  className="group flex flex-1 flex-col items-center gap-1"
                  title={`${day.date}: ${day.count} orders (${formatINR(day.revenue)})`}
                >
                  <div className="relative flex w-full flex-1 items-end">
                    <div
                      style={{ height: `${pct}%` }}
                      className={`w-full rounded-t transition-all ${
                        day.revenue > 0
                          ? 'bg-gradient-to-t from-[#0C472D] via-[#DF9D26] to-[#F3C25A]'
                          : 'bg-[#164631]/45'
                      }`}
                    />
                  </div>
                  <span className="text-[9px] font-mono text-[#B7C9BE]">{day.label.slice(3)}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className={`${ADMIN_PANEL} p-5 lg:col-span-3 space-y-3`}>
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-medium text-[#F7F5EE]">Top Sellers</h2>
            <button
              type="button"
              onClick={() => onJumpTab('catalog')}
              className="text-[11px] font-semibold text-[#F3C25A] hover:underline"
            >
              All 190 SKUs
            </button>
          </div>
          {analytics.topProducts.length === 0 ? (
            <p className="text-xs text-[#B7C9BE]">No order items logged yet.</p>
          ) : (
            <ul className="space-y-2 text-xs">
              {analytics.topProducts.map((p) => (
                <li
                  key={p.name}
                  className="flex items-center justify-between rounded-lg border border-[#DF9D26]/18 bg-[#04150D]/75 px-3 py-2"
                >
                  <span className="flex items-center gap-1.5 truncate font-medium text-[#F7F5EE]">
                    <Sprout className="h-3.5 w-3.5 shrink-0 text-[#DF9D26]" />
                    <span className="truncate">{p.name}</span>
                  </span>
                  <span className="ml-2 shrink-0 font-mono font-semibold text-[#F3C25A]">
                    ×{p.qty}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={`${ADMIN_PANEL} p-5 lg:col-span-3 space-y-3`}>
          <h2 className="font-serif text-lg font-medium text-[#F7F5EE]">Top Demand Cities</h2>
          {analytics.topCities.length === 0 ? (
            <p className="text-xs text-[#B7C9BE]">No city demand recorded yet.</p>
          ) : (
            <ul className="space-y-2 text-xs">
              {analytics.topCities.map((c) => (
                <li
                  key={c.city}
                  className="flex items-center justify-between rounded-lg border border-[#DF9D26]/18 bg-[#04150D]/75 px-3 py-2"
                >
                  <span className="truncate font-medium text-[#F7F5EE]">{c.city}</span>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-[#F3C25A]">
                    {c.orders} • {formatINR(c.rev)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
