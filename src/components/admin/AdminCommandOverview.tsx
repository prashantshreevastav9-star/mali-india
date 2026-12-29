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
          className="courtyard-card rounded-2xl p-4 text-left transition hover:border-[#0C472D]/50"
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#4A5951]">
            <span>Net Profit (Live)</span>
            <Wallet className="h-3.5 w-3.5 text-[#0C472D]" />
          </div>
          <p
            className={`mt-1 font-serif text-2xl font-semibold ${
              analytics.netProfit >= 0 ? 'text-[#0C472D]' : 'text-[#8E1B24]'
            }`}
          >
            {formatINR(analytics.netProfit)}
          </p>
          <p className="mt-0.5 text-[11px] text-[#4A5951]">
            Sales {formatINR(analytics.grossConfirmed)} − Exp {formatINR(analytics.totalExpenses)}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab('orders')}
          className="courtyard-card rounded-2xl p-4 text-left transition hover:border-[#0C472D]/50"
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#4A5951]">
            <span>Today Orders</span>
            <TrendingUp className="h-3.5 w-3.5 text-[#0C472D]" />
          </div>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
            {analytics.todayOrderCount}{' '}
            <span className="text-sm font-sans font-normal text-[#4A5951]">
              ({formatINR(analytics.todaySalesInr)})
            </span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#4A5951]">
            Avg Order Value: {analytics.avgOrderValue ? formatINR(analytics.avgOrderValue) : '—'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab('crm')}
          className="courtyard-card rounded-2xl p-4 text-left transition hover:border-[#0C472D]/50"
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#4A5951]">
            <span>Unique Buyers/Leads</span>
            <Users className="h-3.5 w-3.5 text-[#0C472D]" />
          </div>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
            {analytics.uniqueContacts}
          </p>
          <p className="mt-0.5 text-[11px] text-[#4A5951]">
            UPI: {analytics.upiOrders} • COD: {analytics.codOrders}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab('growth')}
          className="courtyard-card rounded-2xl p-4 text-left transition hover:border-[#0C472D]/50"
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#4A5951]">
            <span>IG &amp; Google Trust</span>
            <InstagramIcon className="h-3.5 w-3.5 text-[#0C472D]" />
          </div>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
            {gmbRating.toFixed(1)}★{' '}
            <span className="text-xs font-sans font-normal text-[#4A5951]">({gmbCount} GMB)</span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#4A5951]">
            IG: {((data.socialStats?.followersCount ?? 74000) / 1000).toFixed(1)}K followers
          </p>
        </button>
      </div>

      {/* Daily Action Queue + External Console Deck */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="courtyard-card rounded-2xl p-5 lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-medium text-[#0C472D]">
              आज के ज़रूरी काम (Action Queue)
            </h2>
            <span className="rounded-full bg-[#EDEAE0] px-2.5 py-0.5 text-[11px] font-semibold text-[#0C472D]">
              Live Synced
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
            <button
              type="button"
              onClick={() => onJumpTab('orders', true)}
              className="flex items-center justify-between rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 hover:border-[#0C472D]"
            >
              <span className="flex items-center gap-2 font-medium text-[#1C2621]">
                <Package className="h-4 w-4 text-[#A84A2D]" />
                Pending Orders ({data.stats.pendingOrders})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0C472D]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('bookings', true)}
              className="flex items-center justify-between rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 hover:border-[#0C472D]"
            >
              <span className="flex items-center gap-2 font-medium text-[#1C2621]">
                <Phone className="h-4 w-4 text-[#A84A2D]" />
                Pending ₹99 Video Calls ({data.stats.pendingBookings})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0C472D]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('enquiries', true)}
              className="flex items-center justify-between rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 hover:border-[#0C472D]"
            >
              <span className="flex items-center gap-2 font-medium text-[#1C2621]">
                <MapPin className="h-4 w-4 text-[#0C472D]" />
                Indore Mali Leads ({data.enquiries.filter((e) => e.status === 'new').length} new)
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0C472D]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('tasks')}
              className="flex items-center justify-between rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 hover:border-[#0C472D]"
            >
              <span className="flex items-center gap-2 font-medium text-[#1C2621]">
                <ClipboardList className="h-4 w-4 text-[#0C472D]" />
                Open Tasks ({analytics.openTasksCount}
                {analytics.highTasksCount > 0 ? `, ${analytics.highTasksCount} urgent` : ''})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0C472D]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('reviews', true)}
              className="flex items-center justify-between rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 hover:border-[#0C472D]"
            >
              <span className="flex items-center gap-2 font-medium text-[#1C2621]">
                <CheckCircle2 className="h-4 w-4 text-[#0C472D]" />
                Pending Site Reviews ({data.stats.pendingReviews})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0C472D]" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTab('orders', true)}
              className="flex items-center justify-between rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 hover:border-[#0C472D]"
            >
              <span className="flex items-center gap-2 font-medium text-[#1C2621]">
                <AlertCircle className="h-4 w-4 text-[#DF9D26]" />
                UTR Slip Verification ({analytics.pendingUtrCount})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#0C472D]" />
            </button>
          </div>
        </div>

        {/* All Tools 1-Click Launcher */}
        <div className="courtyard-card rounded-2xl p-5 lg:col-span-5 space-y-3">
          <h2 className="font-serif text-lg font-medium text-[#0C472D]">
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
                className="inline-flex items-center justify-between rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2 font-semibold text-[#0C472D] hover:bg-[#F7F5EE]"
              >
                <span className="truncate">{item.label}</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 14-Day Revenue Trend + Top Products & Cities */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="courtyard-card rounded-2xl p-5 lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#0C472D]" />
              <h2 className="font-serif text-lg font-medium text-[#0C472D]">
                Last 14 Days Orders Trend (IST)
              </h2>
            </div>
            <span className="text-[11px] text-[#4A5951]">Excludes cancelled</span>
          </div>

          <div className="flex h-36 items-end gap-1.5 rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] p-3 pt-6">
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
                        day.revenue > 0 ? 'bg-[#0C472D]' : 'bg-[#DCD6C8]/60'
                      }`}
                    />
                  </div>
                  <span className="text-[9px] font-mono text-[#4A5951]">{day.label.slice(3)}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="courtyard-card rounded-2xl p-5 lg:col-span-3 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-medium text-[#0C472D]">Top Sellers</h2>
            <button
              type="button"
              onClick={() => onJumpTab('catalog')}
              className="text-[11px] font-semibold text-[#0C472D] underline"
            >
              All 190 SKUs
            </button>
          </div>
          {analytics.topProducts.length === 0 ? (
            <p className="text-xs text-[#4A5951]">No order items logged yet.</p>
          ) : (
            <ul className="space-y-2 text-xs">
              {analytics.topProducts.map((p) => (
                <li
                  key={p.name}
                  className="flex items-center justify-between rounded-lg border border-[#DCD6C8]/70 bg-[#FFFDF8] px-3 py-2"
                >
                  <span className="flex items-center gap-1.5 truncate font-medium text-[#1C2621]">
                    <Sprout className="h-3.5 w-3.5 shrink-0 text-[#0C472D]" />
                    <span className="truncate">{p.name}</span>
                  </span>
                  <span className="ml-2 shrink-0 font-mono font-semibold text-[#0C472D]">
                    ×{p.qty}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="courtyard-card rounded-2xl p-5 lg:col-span-3 space-y-3">
          <h2 className="font-serif text-lg font-medium text-[#0C472D]">Top Demand Cities</h2>
          {analytics.topCities.length === 0 ? (
            <p className="text-xs text-[#4A5951]">No city demand recorded yet.</p>
          ) : (
            <ul className="space-y-2 text-xs">
              {analytics.topCities.map((c) => (
                <li
                  key={c.city}
                  className="flex items-center justify-between rounded-lg border border-[#DCD6C8]/70 bg-[#FFFDF8] px-3 py-2"
                >
                  <span className="truncate font-medium text-[#1C2621]">{c.city}</span>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-[#0C472D]">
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
