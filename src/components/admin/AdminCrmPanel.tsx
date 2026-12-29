import React, { useMemo, useState } from 'react';
import { MessageCircle, Phone, Search, Star, Users } from 'lucide-react';
import type { AdminOverviewResponse } from '../../utils/api';
import { formatINR } from '../../utils/format';

interface CustomerContact {
  phone: string;
  name: string;
  city: string;
  orderCount: number;
  bookingCount: number;
  enquiryCount: number;
  totalSpentInr: number;
  lastActivityAt: string;
  recentItems: string[];
}

interface AdminCrmPanelProps {
  data: AdminOverviewResponse;
  onSearchOrdersForPhone: (phone: string) => void;
}

const GMB_REVIEW_URL = 'https://g.page/r/CZWeGDQTULm9EBM/review';

export const AdminCrmPanel: React.FC<AdminCrmPanelProps> = ({ data, onSearchOrdersForPhone }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'repeat' | 'vip' | 'leads'>('all');

  const customers = useMemo(() => {
    const map = new Map<string, CustomerContact>();

    const getOrInit = (rawPhone: string, name: string, city: string, ts: string) => {
      const phone = rawPhone.replace(/\D/g, '').slice(-10);
      if (!phone) return null;
      const existing = map.get(phone);
      if (existing) {
        if (!existing.name && name) existing.name = name;
        if (!existing.city && city) existing.city = city;
        if (ts > existing.lastActivityAt) existing.lastActivityAt = ts;
        return existing;
      }
      const created: CustomerContact = {
        phone,
        name: name || 'Customer',
        city: city || '',
        orderCount: 0,
        bookingCount: 0,
        enquiryCount: 0,
        totalSpentInr: 0,
        lastActivityAt: ts,
        recentItems: [],
      };
      map.set(phone, created);
      return created;
    };

    for (const o of data.orders) {
      const c = getOrInit(o.phone, o.customer_name, o.city, o.created_at);
      if (!c) continue;
      if (o.status !== 'cancelled') {
        c.orderCount += 1;
        c.totalSpentInr += Number(o.total || 0);
        for (const it of o.items) {
          if (!c.recentItems.includes(it.shortName)) c.recentItems.push(it.shortName);
        }
      }
    }

    for (const b of data.bookings) {
      const c = getOrInit(b.phone, b.name, b.city, b.created_at);
      if (!c) continue;
      if (b.status !== 'cancelled') {
        c.bookingCount += 1;
        c.totalSpentInr += Number(b.fee_inr || 99);
      }
    }

    for (const e of data.enquiries) {
      const c = getOrInit(e.phone, e.name, e.area, e.created_at);
      if (!c) continue;
      c.enquiryCount += 1;
    }

    return [...map.values()].sort((a, b) => b.totalSpentInr - a.totalSpentInr || b.lastActivityAt.localeCompare(a.lastActivityAt));
  }, [data.orders, data.bookings, data.enquiries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      const totalTouches = c.orderCount + c.bookingCount + c.enquiryCount;
      if (filter === 'repeat' && totalTouches < 2) return false;
      if (filter === 'vip' && c.totalSpentInr < 699) return false;
      if (filter === 'leads' && (c.orderCount > 0 || (c.bookingCount === 0 && c.enquiryCount === 0))) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.recentItems.some((it) => it.toLowerCase().includes(q))
      );
    });
  }, [customers, filter, search]);

  return (
    <div className="space-y-4 text-xs">
      <div className="courtyard-card rounded-2xl p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Users className="h-4 w-4 text-[#0C472D]" />
          <span className="font-serif text-lg font-medium text-[#0C472D]">
            Customer CRM ({customers.length})
          </span>
          {(
            [
              ['all', 'All'],
              ['repeat', 'Repeat (2+)'],
              ['vip', 'High Value (₹699+)'],
              ['leads', 'Leads Yet to Buy'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full px-3 py-1 font-semibold ${
                filter === key
                  ? 'bg-[#0C472D] text-[#F7F5EE]'
                  : 'border border-[#DCD6C8] bg-[#FFFDF8] text-[#4A5951]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4A5951]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name, phone, city, product..."
            className="w-full rounded-full border border-[#DCD6C8] bg-[#FFFDF8] py-1.5 pl-8 pr-3"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="courtyard-card rounded-2xl p-6 text-center text-[#4A5951]">
          No matching customers found.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, 60).map((c) => {
            const totalTouches = c.orderCount + c.bookingCount + c.enquiryCount;
            const reviewMsg = encodeURIComponent(
              `Namaste *${c.name}* ji 🙏🌿\n\nThank you for choosing *Mali India*! Aasha hai aapke paudhe aur hamari service aapko pasand aayi hogi.\n\nAgar aapko hamara kaam achha laga ho, toh kripya 30 second nikaal kar Google par apna 5-star review zaroor dein — isse hamein bahut madad milti hai:\n👉 ${GMB_REVIEW_URL}`
            );
            const checkInMsg = encodeURIComponent(
              `Namaste *${c.name}* ji 🌿 Mali India (Indore) se baat kar rahe hain — aapke paudhon ki care kaisi chal rahi hai? Nayi khaad ya paudhe chahiye ho to batayein: https://maliindia.com/shop`
            );

            return (
              <div
                key={c.phone}
                className="courtyard-card rounded-2xl p-4 space-y-2.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-serif text-base font-semibold text-[#0C472D]">{c.name}</p>
                      <p className="text-[11px] text-[#4A5951]">
                        +91 {c.phone} {c.city ? `• ${c.city}` : ''}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#EDEAE0] px-2.5 py-0.5 font-mono font-semibold text-[#0C472D]">
                      LTV {formatINR(c.totalSpentInr)}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5 text-[10.5px]">
                    {totalTouches >= 2 && (
                      <span className="rounded-full bg-[#DF9D26]/20 px-2 py-0.5 font-bold text-[#1C2621]">
                        ★ Repeat Buyer
                      </span>
                    )}
                    {c.orderCount > 0 && (
                      <span className="rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-2 py-0.5">
                        {c.orderCount} Orders
                      </span>
                    )}
                    {c.bookingCount > 0 && (
                      <span className="rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-2 py-0.5">
                        {c.bookingCount} Calls
                      </span>
                    )}
                    {c.enquiryCount > 0 && (
                      <span className="rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-2 py-0.5">
                        {c.enquiryCount} Indore Visits
                      </span>
                    )}
                  </div>

                  {c.recentItems.length > 0 && (
                    <p className="mt-2 line-clamp-2 text-[11px] text-[#4A5951]">
                      Bought: {c.recentItems.slice(0, 4).join(', ')}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-[#DCD6C8] pt-2.5 text-[11px]">
                  <a
                    href={`tel:+91${c.phone}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-2.5 py-1 font-semibold text-[#0C472D]"
                  >
                    <Phone className="h-3 w-3" /> Call
                  </a>
                  <a
                    href={`https://wa.me/91${c.phone}?text=${reviewMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#0C472D] px-2.5 py-1 font-semibold text-[#DF9D26]"
                  >
                    <Star className="h-3 w-3" /> Ask Review
                  </a>
                  <a
                    href={`https://wa.me/91${c.phone}?text=${checkInMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#0C472D]/30 bg-[#FFFDF8] px-2.5 py-1 font-semibold text-[#0C472D]"
                  >
                    <MessageCircle className="h-3 w-3" /> Follow-up
                  </a>
                  {c.orderCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onSearchOrdersForPhone(c.phone)}
                      className="rounded-full px-2 py-1 font-semibold text-[#4A5951] underline"
                    >
                      Orders
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
