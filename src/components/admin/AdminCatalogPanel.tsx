import React, { useMemo, useState } from 'react';
import { Check, Copy, Search, Sprout } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import type { Product } from '../../types';
import {
  upsertAdminCatalogNoteApi,
  type AdminOverviewResponse,
  type CatalogNoteRow,
} from '../../utils/api';
import { formatINR } from '../../utils/format';

interface AdminCatalogPanelProps {
  token: string;
  data: AdminOverviewResponse;
  onRefresh: () => void;
  showNotice: (msg: string) => void;
}

export const AdminCatalogPanel: React.FC<AdminCatalogPanelProps> = ({
  token,
  data,
  onRefresh,
  showNotice,
}) => {
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState<'all' | 'combos' | 'khaad' | 'plants' | 'indore' | 'tracked'>(
    'all'
  );
  const [editingSku, setEditingSku] = useState<string | null>(null);
  const [stockDraft, setStockDraft] = useState('');
  const [costDraft, setCostDraft] = useState('');
  const [noteDraft, setNoteDraft] = useState('');
  const [saving, setSaving] = useState(false);

  const noteBySku = useMemo(() => {
    const map = new Map<string, CatalogNoteRow>();
    for (const row of data.catalogNotes ?? []) {
      map.set(row.sku_id, row);
    }
    return map;
  }, [data.catalogNotes]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (group === 'combos' && p.category !== 'Combo Packs') return false;
      if (group === 'khaad' && p.category !== 'Organic Khaad') return false;
      if (group === 'plants' && !p.isLivePlant) return false;
      if (group === 'indore' && !p.indoreOnly) return false;
      if (group === 'tracked' && !noteBySku.has(p.id)) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        (p.hindiName?.toLowerCase().includes(q) ?? false) ||
        p.id.toLowerCase().includes(q)
      );
    });
  }, [search, group, noteBySku]);

  const copyText = (txt: string, msg: string) => {
    navigator.clipboard
      ?.writeText(txt)
      .then(() => showNotice(msg))
      .catch(() => showNotice('Copy failed — use manual URL'));
  };

  const getProductUrl = (p: Product, instantCheckout = false): string => {
    const base = window.location.origin;
    if (p.isLivePlant) {
      return `${base}/plants?q=${encodeURIComponent(p.shortName)}`;
    }
    return instantCheckout
      ? `${base}/shop?checkout=${encodeURIComponent(p.id)}`
      : `${base}/shop?item=${encodeURIComponent(p.id)}`;
  };

  const openEditor = (p: Product) => {
    const existing = noteBySku.get(p.id);
    setEditingSku(p.id);
    setStockDraft(existing?.stock_qty !== null && existing?.stock_qty !== undefined ? String(existing.stock_qty) : '');
    setCostDraft(
      existing?.wholesale_cost_inr !== null && existing?.wholesale_cost_inr !== undefined
        ? String(existing.wholesale_cost_inr)
        : ''
    );
    setNoteDraft(existing?.notes ?? '');
  };

  const saveEditor = async (skuId: string) => {
    setSaving(true);
    const res = await upsertAdminCatalogNoteApi(token, {
      skuId,
      stockQty: stockDraft.trim() ? Number(stockDraft) : null,
      wholesaleCostInr: costDraft.trim() ? Number(costDraft) : null,
      notes: noteDraft.trim(),
    });
    setSaving(false);
    if (res.ok) {
      setEditingSku(null);
      showNotice(`Saved stock & margin for ${skuId}`);
      onRefresh();
    } else {
      showNotice(res.error || 'Could not save stock note');
    }
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="courtyard-card rounded-2xl p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <Sprout className="h-4 w-4 text-[#0C472D]" />
          <span className="mr-1 font-serif text-lg font-medium text-[#0C472D]">
            Catalog Desk ({PRODUCTS.length})
          </span>
          {(
            [
              ['all', 'All'],
              ['combos', 'Combos (4)'],
              ['khaad', 'Khaad (9)'],
              ['plants', 'Plants (177)'],
              ['indore', 'Indore Only'],
              ['tracked', `With Stock/Cost (${noteBySku.size})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setGroup(key)}
              className={`rounded-full px-3 py-1 font-semibold ${
                group === key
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
            placeholder="Search Krishna Kamal, Sarso..."
            className="w-full rounded-full border border-[#DCD6C8] bg-[#FFFDF8] py-1.5 pl-8 pr-3"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 60).map((p) => {
          const saved = noteBySku.get(p.id);
          const margin =
            saved?.wholesale_cost_inr !== null && saved?.wholesale_cost_inr !== undefined
              ? p.price - saved.wholesale_cost_inr
              : null;
          const isEditing = editingSku === p.id;

          return (
            <div key={p.id} className="courtyard-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-serif text-base font-semibold text-[#0C472D]">
                    {p.shortName}
                  </p>
                  {p.hindiName && <p className="truncate text-[11px] text-[#4A5951]">{p.hindiName}</p>}
                  <p className="text-[10.5px] text-[#4A5951]">
                    {p.category} • {p.unit} {p.indoreOnly ? '• Indore Only' : '• Pan-India'}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#0C472D] px-2.5 py-0.5 font-serif text-sm font-semibold text-[#F7F5EE]">
                  {formatINR(p.price)}
                </span>
              </div>

              {saved && (
                <div className="flex flex-wrap gap-2 rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-2.5 py-1.5 text-[11px]">
                  <span>
                    Stock: <strong>{saved.stock_qty ?? '—'}</strong>
                  </span>
                  <span>
                    Cost: <strong>{saved.wholesale_cost_inr !== null ? formatINR(saved.wholesale_cost_inr) : '—'}</strong>
                  </span>
                  {margin !== null && (
                    <span className={margin >= 0 ? 'font-semibold text-[#0C472D]' : 'text-[#8E1B24]'}>
                      Margin: {formatINR(margin)} ({p.price > 0 ? Math.round((margin / p.price) * 100) : 0}%)
                    </span>
                  )}
                </div>
              )}

              {isEditing ? (
                <div className="space-y-2 rounded-xl border border-[#0C472D]/30 bg-[#FFFDF8] p-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={0}
                      value={stockDraft}
                      onChange={(e) => setStockDraft(e.target.value)}
                      placeholder="Stock Qty"
                      className="rounded-lg border border-[#DCD6C8] px-2 py-1"
                    />
                    <input
                      type="number"
                      min={0}
                      value={costDraft}
                      onChange={(e) => setCostDraft(e.target.value)}
                      placeholder="Wholesale ₹"
                      className="rounded-lg border border-[#DCD6C8] px-2 py-1"
                    />
                  </div>
                  <input
                    type="text"
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Supplier / Shelf note"
                    className="w-full rounded-lg border border-[#DCD6C8] px-2 py-1"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void saveEditor(p.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#0C472D] px-3 py-1 font-semibold text-[#F7F5EE]"
                    >
                      <Check className="h-3 w-3" /> Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingSku(null)}
                      className="rounded-full border border-[#DCD6C8] px-3 py-1 font-semibold text-[#4A5951]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5 border-t border-[#DCD6C8] pt-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => copyText(getProductUrl(p, false), `Copied link for ${p.shortName}`)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-2.5 py-1 font-semibold text-[#0C472D]"
                  >
                    <Copy className="h-3 w-3" /> Link
                  </button>
                  {!p.isLivePlant && (
                    <button
                      type="button"
                      onClick={() => copyText(getProductUrl(p, true), `Copied instant checkout link!`)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-2.5 py-1 font-semibold text-[#0C472D]"
                    >
                      <Copy className="h-3 w-3" /> Checkout
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        `🌿 *${p.shortName}* (${p.unit}) — ₹${p.price}\n${p.tagline}\n👉 यहाँ से ऑर्डर करें: ${getProductUrl(p, false)}\n*(₹699+ ऑर्डर पर All-India डिलीवरी बिल्कुल फ्री!)*`,
                        'Copied WhatsApp pitch!'
                      )
                    }
                    className="rounded-full bg-[#0C472D] px-2.5 py-1 font-semibold text-[#DF9D26]"
                  >
                    WA Pitch
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditor(p)}
                    className="rounded-full px-2 py-1 font-semibold text-[#4A5951] underline"
                  >
                    Stock/Cost
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length > 60 && (
        <p className="text-center text-[11px] text-[#4A5951]">
          Showing first 60 of {filtered.length} items — search box se exact naam type karke turant dhoondhein.
        </p>
      )}
    </div>
  );
};
