import React, { useMemo, useState } from 'react';
import { Download, Plus, Trash2, Wallet } from 'lucide-react';
import {
  createAdminExpenseApi,
  deleteAdminExpenseApi,
  type AdminOverviewResponse,
  type FounderExpenseRow,
} from '../../utils/api';
import { getIstDateIso } from '../../utils/dates';
import { formatINR } from '../../utils/format';

const EXPENSE_CATEGORIES = [
  'Wholesale Plants',
  'Organic Khaad Stock',
  'Packaging & Pouches',
  'Courier & Shipping',
  'Ads & Reels Boost',
  'Gardener / Team Pay',
  'Other',
] as const;

interface AdminProfitPanelProps {
  token: string;
  data: AdminOverviewResponse;
  onRefresh: () => void;
  showNotice: (msg: string) => void;
}

export const AdminProfitPanel: React.FC<AdminProfitPanelProps> = ({
  token,
  data,
  onRefresh,
  showNotice,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(EXPENSE_CATEGORIES[0]);
  const [amount, setAmount] = useState('');
  const [expenseDate, setExpenseDate] = useState(getIstDateIso(0));
  const [vendor, setVendor] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const expenses: FounderExpenseRow[] = data.expenses ?? [];

  const summary = useMemo(() => {
    const ordersRev = data.stats.confirmedRevenueInr ?? 0;
    const consultRev = data.stats.confirmedConsultRevenueInr ?? 0;
    const grossRev = ordersRev + consultRev;
    const totalExp = expenses.reduce((s, e) => s + Number(e.amount_inr || 0), 0);
    const netProfit = grossRev - totalExp;
    const marginPct = grossRev > 0 ? Math.round((netProfit / grossRev) * 100) : 0;

    const byCat = new Map<string, number>();
    for (const e of expenses) {
      byCat.set(e.category, (byCat.get(e.category) || 0) + Number(e.amount_inr || 0));
    }
    const categoryTotals = [...byCat.entries()].sort((a, b) => b[1] - a[1]);

    return { ordersRev, consultRev, grossRev, totalExp, netProfit, marginPct, categoryTotals };
  }, [data.stats, expenses]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || !title.trim() || !amount.trim()) return;
    setSaving(true);
    const res = await createAdminExpenseApi(token, {
      category,
      title: title.trim(),
      amountInr: Number(amount),
      expenseDate,
      vendor: vendor.trim(),
      notes: notes.trim(),
    });
    setSaving(false);
    if (res.ok) {
      setTitle('');
      setAmount('');
      setVendor('');
      setNotes('');
      showNotice('Expense saved cleanly');
      onRefresh();
    } else {
      showNotice(res.error || 'Could not save expense');
    }
  };

  const handleDelete = async (id: string) => {
    const res = await deleteAdminExpenseApi(token, id);
    if (res.ok) {
      showNotice('Expense removed');
      onRefresh();
    } else {
      showNotice(res.error || 'Could not delete expense');
    }
  };

  const exportCsv = () => {
    const esc = (v: unknown) => {
      const s = String(v ?? '');
      const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const headers = ['ID', 'Date', 'Category', 'Title', 'Amount INR', 'Vendor', 'Notes'];
    const rows = expenses.map((e) =>
      [e.id, e.expense_date, e.category, e.title, e.amount_inr, e.vendor, e.notes].map(esc).join(',')
    );
    const csv = '\uFEFF' + [headers.map(esc).join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mali-india-expenses-${getIstDateIso(0)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="courtyard-card rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">Confirmed Sales</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#0C472D]">
            {formatINR(summary.grossRev)}
          </p>
          <p className="text-[11px] text-[#4A5951]">
            Orders {formatINR(summary.ordersRev)} + Calls {formatINR(summary.consultRev)}
          </p>
        </div>
        <div className="courtyard-card rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">Total Expenses</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#A84A2D]">
            {formatINR(summary.totalExp)}
          </p>
          <p className="text-[11px] text-[#4A5951]">{expenses.length} entries logged</p>
        </div>
        <div className="courtyard-card rounded-2xl p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">Net Profit</p>
          <p
            className={`mt-1 font-serif text-2xl font-semibold ${
              summary.netProfit >= 0 ? 'text-[#0C472D]' : 'text-[#8E1B24]'
            }`}
          >
            {formatINR(summary.netProfit)}
          </p>
          <p className="text-[11px] text-[#4A5951]">Margin: {summary.marginPct}%</p>
        </div>
        <div className="courtyard-card rounded-2xl p-4 flex flex-col justify-between">
          <p className="text-[11px] uppercase tracking-wider text-[#4A5951]">Pending Collection</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#DF9D26]">
            {formatINR(data.stats.pendingValueInr ?? 0)}
          </p>
          <button
            type="button"
            disabled={expenses.length === 0}
            onClick={exportCsv}
            className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0C472D] underline disabled:opacity-40"
          >
            <Download className="h-3 w-3" /> Export Expenses CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Add Expense Form */}
        <form onSubmit={handleAdd} className="courtyard-card rounded-2xl p-5 lg:col-span-5 space-y-3 text-xs">
          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-[#0C472D]" />
            <h2 className="font-serif text-lg font-medium text-[#0C472D]">
              नया खर्चा दर्ज करें (Add Expense)
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block space-y-1">
              <span className="font-semibold text-[#1C2621]">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2"
              >
                {EXPENSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-[#1C2621]">Date</span>
              <input
                type="date"
                value={expenseDate}
                onChange={(e) => setExpenseDate(e.target.value)}
                className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-semibold text-[#1C2621]">Description / Item *</span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., 50 kg Vermicompost wholesale bag"
              className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2"
            />
          </label>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block space-y-1">
              <span className="font-semibold text-[#1C2621]">Amount (₹) *</span>
              <input
                type="number"
                min={1}
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="1500"
                className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-[#1C2621]">Vendor / App</span>
              <input
                type="text"
                value={vendor}
                onChange={(e) => setVendor(e.target.value)}
                placeholder="Shiprocket / Nursery"
                className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-semibold text-[#1C2621]">Notes</span>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional payment or batch note"
              className="w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2"
            />
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0C472D] px-4 py-2.5 font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
          >
            <Plus className="h-4 w-4 text-[#DF9D26]" />
            <span>{saving ? 'Saving...' : 'Save Expense'}</span>
          </button>
        </form>

        {/* Category Spend + Recent Expense Rows */}
        <div className="courtyard-card rounded-2xl p-5 lg:col-span-7 space-y-4 text-xs">
          {summary.categoryTotals.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-serif text-base font-medium text-[#0C472D]">
                Category Breakdown
              </h3>
              <div className="space-y-1.5">
                {summary.categoryTotals.map(([cat, amt]) => {
                  const pct = summary.totalExp > 0 ? Math.round((amt / summary.totalExp) * 100) : 0;
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between font-medium">
                        <span>{cat}</span>
                        <span>
                          {formatINR(amt)} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-[#EDEAE0]">
                        <div className="h-full bg-[#0C472D]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-2 font-serif text-base font-medium text-[#0C472D]">
              Logged Expenses ({expenses.length})
            </h3>
            {expenses.length === 0 ? (
              <p className="rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] p-4 text-[#4A5951]">
                Abhi koi kharcha log nahi hua hai — wholesale khaad, packing ya courier bill yahan
                se add karein taaki Net Profit auto-calculate ho.
              </p>
            ) : (
              <div className="max-h-96 divide-y divide-[#DCD6C8] overflow-y-auto rounded-xl border border-[#DCD6C8] bg-[#FFFDF8]">
                {expenses.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[#EDEAE0] px-2 py-0.5 text-[10px] font-semibold text-[#0C472D]">
                          {exp.category}
                        </span>
                        <span className="font-mono text-[10.5px] text-[#4A5951]">
                          {exp.expense_date}
                        </span>
                        {exp.vendor && <span className="text-[#4A5951]">• {exp.vendor}</span>}
                      </div>
                      <p className="mt-0.5 truncate font-semibold text-[#1C2621]">{exp.title}</p>
                      {exp.notes && <p className="text-[11px] text-[#4A5951]">{exp.notes}</p>}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-serif text-base font-semibold text-[#A84A2D]">
                        {formatINR(exp.amount_inr)}
                      </span>
                      <button
                        type="button"
                        aria-label="Delete expense"
                        onClick={() => void handleDelete(exp.id)}
                        className="rounded-full p-1.5 text-[#8E1B24] hover:bg-[#8E1B24]/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
