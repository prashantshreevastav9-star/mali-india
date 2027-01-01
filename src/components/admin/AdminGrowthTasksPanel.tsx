import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import {
  createAdminGrowthLogApi,
  createAdminTaskApi,
  deleteAdminGrowthLogApi,
  deleteAdminTaskApi,
  updateAdminTaskApi,
  type AdminOverviewResponse,
  type FounderTaskRow,
  type GrowthLogRow,
} from '../../utils/api';
import { getIstDateIso } from '../../utils/dates';
import { formatCompactCount, formatViewsCount } from '../../utils/format';
import { InstagramIcon } from '../InstagramIcon';
import {
  ADMIN_BTN_EMERALD,
  ADMIN_BTN_GOLD,
  ADMIN_BTN_GHOST,
  ADMIN_INPUT,
  ADMIN_PANEL,
  ADMIN_SUBPANEL,
  adminFilterPill,
} from './adminTheme';

interface PanelCommonProps {
  token: string;
  data: AdminOverviewResponse;
  onRefresh: () => void;
  showNotice: (msg: string) => void;
}

export const AdminGrowthPanel: React.FC<PanelCommonProps> = ({
  token,
  data,
  onRefresh,
  showNotice,
}) => {
  const [kind, setKind] = useState<'reel' | 'google'>('reel');
  const [logDate, setLogDate] = useState(getIstDateIso(0));
  const [title, setTitle] = useState('');
  const [views, setViews] = useState('');
  const [clicksOrShares, setClicksOrShares] = useState('');
  const [saves, setSaves] = useState('');
  const [follows, setFollows] = useState('');
  const [skipRate, setSkipRate] = useState('');
  const [avgWatch, setAvgWatch] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const logs: GrowthLogRow[] = data.growthLogs ?? [];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || !title.trim()) return;
    setSaving(true);
    const res = await createAdminGrowthLogApi(token, {
      kind,
      logDate,
      title: title.trim(),
      views: Number(views || 0),
      clicksOrShares: Number(clicksOrShares || 0),
      saves: Number(saves || 0),
      follows: Number(follows || 0),
      skipRate: Number(skipRate || 0),
      avgWatchSec: Number(avgWatch || 0),
      notes: notes.trim(),
    });
    setSaving(false);
    if (res.ok) {
      setTitle('');
      setViews('');
      setClicksOrShares('');
      setSaves('');
      setFollows('');
      setSkipRate('');
      setAvgWatch('');
      setNotes('');
      showNotice('Growth metrics saved');
      onRefresh();
    } else {
      showNotice(res.error || 'Could not save entry');
    }
  };

  return (
    <div className="space-y-4 text-xs">
      {/* Live Ecosystem Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className={`${ADMIN_PANEL} p-4 space-y-1.5`}>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#F3C25A]">Instagram @mali_india777</span>
            <InstagramIcon className="h-4 w-4 text-[#DF9D26]" />
          </div>
          <p className="font-serif text-2xl font-semibold text-[#F7F5EE]">
            {formatCompactCount(data.socialStats?.followersCount ?? 74066)} Followers
          </p>
          <p className="text-[11px] text-[#B7C9BE]">
            90d Views: {formatViewsCount(data.socialStats?.views90d ?? 0, 'en')} • Target: Skip &lt;35%, Share &gt;2.5%
          </p>
        </div>

        <div className={`${ADMIN_PANEL} p-4 space-y-1.5`}>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#F3C25A]">Google Business Profile</span>
            <Search className="h-4 w-4 text-[#DF9D26]" />
          </div>
          <p className="font-serif text-2xl font-semibold text-[#F7F5EE]">
            {(data.gmbStats?.rating ?? 5).toFixed(1)}★ ({data.gmbStats?.totalRatings ?? 0} Ratings)
          </p>
          <a
            href="https://business.google.com/u/2/reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#F3C25A] hover:underline"
          >
            Reply &amp; Manage GMB <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className={`${ADMIN_PANEL} p-4 space-y-1.5`}>
          <span className="font-semibold text-[#F3C25A]">Search Console &amp; Merchant Center</span>
          <p className="text-[11px] text-[#B7C9BE]">
            Direct access (logged in via authuser=2) &amp; snapshot history below:
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href="https://search.google.com/search-console?authuser=2"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 py-1 ${ADMIN_BTN_GOLD}`}
            >
              Search Console
            </a>
            <a
              href="https://merchants.google.com/mc/overview?authuser=2"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 py-1 ${ADMIN_BTN_EMERALD}`}
            >
              Merchant Center
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Log Reel or Google Snapshot */}
        <form onSubmit={handleSave} className={`${ADMIN_PANEL} p-5 lg:col-span-5 space-y-3`}>
          <h2 className="font-serif text-lg font-medium text-[#F7F5EE]">
            Log Reel Performance or Google Snapshot
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setKind('reel')}
              className={`rounded-full py-1.5 transition-colors ${adminFilterPill(kind === 'reel')}`}
            >
              IG Reel (48h/7d)
            </button>
            <button
              type="button"
              onClick={() => setKind('google')}
              className={`rounded-full py-1.5 transition-colors ${adminFilterPill(kind === 'google')}`}
            >
              Google GSC / GMC
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={kind === 'reel' ? 'Reel topic (e.g. Krishna Kamal)' : 'Weekly GSC/GMC Check'}
              className={`col-span-2 ${ADMIN_INPUT}`}
            />
            <input
              type="date"
              value={logDate}
              onChange={(e) => setLogDate(e.target.value)}
              className={ADMIN_INPUT}
            />
            <input
              type="number"
              min={0}
              value={views}
              onChange={(e) => setViews(e.target.value)}
              placeholder={kind === 'reel' ? 'Views' : 'Impressions'}
              className={ADMIN_INPUT}
            />
            <input
              type="number"
              min={0}
              value={clicksOrShares}
              onChange={(e) => setClicksOrShares(e.target.value)}
              placeholder={kind === 'reel' ? 'Shares' : 'Search Clicks'}
              className={ADMIN_INPUT}
            />
            <input
              type="number"
              min={0}
              value={saves}
              onChange={(e) => setSaves(e.target.value)}
              placeholder={kind === 'reel' ? 'Saves' : 'Indexed Pages'}
              className={ADMIN_INPUT}
            />
            <input
              type="number"
              min={0}
              value={follows}
              onChange={(e) => setFollows(e.target.value)}
              placeholder={kind === 'reel' ? 'Follows' : 'GMC Approved Items'}
              className={ADMIN_INPUT}
            />
            <input
              type="number"
              step="0.1"
              min={0}
              value={skipRate}
              onChange={(e) => setSkipRate(e.target.value)}
              placeholder={kind === 'reel' ? 'Skip % (e.g. 32)' : 'Avg CTR %'}
              className={ADMIN_INPUT}
            />
            {kind === 'reel' && (
              <input
                type="number"
                step="0.1"
                min={0}
                value={avgWatch}
                onChange={(e) => setAvgWatch(e.target.value)}
                placeholder="Avg Watch (sec)"
                className={`col-span-2 ${ADMIN_INPUT}`}
              />
            )}
          </div>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Hook takeaway / next action..."
            className={`w-full ${ADMIN_INPUT}`}
          />
          <button
            type="submit"
            disabled={saving}
            className={`inline-flex w-full items-center justify-center gap-1.5 py-2.5 ${ADMIN_BTN_GOLD}`}
          >
            <Plus className="h-4 w-4" />
            <span>{saving ? 'Saving...' : 'Save Snapshot'}</span>
          </button>
        </form>

        {/* Growth History */}
        <div className={`${ADMIN_PANEL} p-5 lg:col-span-7 space-y-3`}>
          <h2 className="font-serif text-lg font-medium text-[#F7F5EE]">
            Tracked Reels &amp; Google History ({logs.length})
          </h2>
          {logs.length === 0 ? (
            <p className={`${ADMIN_SUBPANEL} p-4 text-[#B7C9BE]`}>
              Har Reel ke 48 ghante baad Views/Skip/Shares/Saves ya hafte ki GSC/GMC numbers yahan save
              karein taaki har growth pattern dikhta rahe.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-[28rem] overflow-y-auto">
              {logs.map((g) => {
                const sharePct =
                  g.kind === 'reel' && g.views > 0
                    ? ((g.clicks_or_shares / g.views) * 100).toFixed(1)
                    : null;
                return (
                  <div
                    key={g.id}
                    className={`${ADMIN_SUBPANEL} p-3 flex items-start justify-between gap-2`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            g.kind === 'reel'
                              ? 'border border-[#4ADE80]/30 bg-[#14532D]/60 text-[#86EFAC]'
                              : 'border border-[#DF9D26]/40 bg-[#DF9D26]/18 text-[#F3C25A]'
                          }`}
                        >
                          {g.kind}
                        </span>
                        <span className="font-mono text-[10.5px] text-[#B7C9BE]">{g.log_date}</span>
                        <span className="font-semibold text-[#F7F5EE]">{g.title}</span>
                      </div>
                      <p className="text-[11px] text-[#DDE6E0]">
                        {g.kind === 'reel'
                          ? `Views: ${g.views.toLocaleString('en-IN')} • Shares: ${g.clicks_or_shares}${
                              sharePct ? ` (${sharePct}%)` : ''
                            } • Saves: ${g.saves} • Follows: +${g.follows} • Skip: ${g.skip_rate}% • Watch: ${g.avg_watch_sec}s`
                          : `Impr: ${g.views.toLocaleString('en-IN')} • Clicks: ${g.clicks_or_shares} • Indexed: ${g.saves} • GMC Items: ${g.follows} • CTR: ${g.skip_rate}%`}
                      </p>
                      {g.notes && <p className="text-[11px] text-[#F3C25A]">{g.notes}</p>}
                    </div>
                    <button
                      type="button"
                      aria-label="Delete growth log"
                      onClick={() =>
                        void deleteAdminGrowthLogApi(token, g.id).then((r) => {
                          if (r.ok) {
                            showNotice('Removed entry');
                            onRefresh();
                          }
                        })
                      }
                      className="rounded-full p-1 text-[#FDA4AF] hover:bg-[#8E1B24]/35"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const AdminTasksPanel: React.FC<PanelCommonProps> = ({
  token,
  data,
  onRefresh,
  showNotice,
}) => {
  const [title, setTitle] = useState('');
  const [area, setArea] = useState('Instagram Reels');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('high');
  const [dueDate, setDueDate] = useState(getIstDateIso(0));
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const tasks: FounderTaskRow[] = data.tasks ?? [];

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || !title.trim()) return;
    setSaving(true);
    const res = await createAdminTaskApi(token, {
      title: title.trim(),
      area,
      priority,
      dueDate,
      notes: notes.trim(),
    });
    setSaving(false);
    if (res.ok) {
      setTitle('');
      setNotes('');
      showNotice('Task added');
      onRefresh();
    } else {
      showNotice(res.error || 'Could not add task');
    }
  };

  const cycleStatus = async (t: FounderTaskRow) => {
    const next: FounderTaskRow['status'] =
      t.status === 'todo' ? 'doing' : t.status === 'doing' ? 'done' : 'todo';
    const res = await updateAdminTaskApi(token, t.id, { status: next });
    if (res.ok) {
      showNotice(`Task -> ${next.toUpperCase()}`);
      onRefresh();
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 text-xs">
      <form onSubmit={handleAdd} className={`${ADMIN_PANEL} p-5 lg:col-span-4 space-y-3`}>
        <h2 className="font-serif text-lg font-medium text-[#F7F5EE]">
          Add Daily Task / Reminder
        </h2>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Post Krishna Kamal reel at 6:45 PM"
          className={`w-full ${ADMIN_INPUT}`}
        />
        <div className="grid grid-cols-2 gap-2">
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className={ADMIN_INPUT}
          >
            <option>Instagram Reels</option>
            <option>Website / SEO</option>
            <option>Wholesale Sourcing</option>
            <option>Orders &amp; Packing</option>
            <option>GMB / Customers</option>
          </select>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as 'high' | 'medium' | 'low')}
            className={ADMIN_INPUT}
          >
            <option value="high">High Priority</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className={`w-full ${ADMIN_INPUT}`}
        />
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Checklist / AI agent handoff note"
          className={`w-full ${ADMIN_INPUT}`}
        />
        <button
          type="submit"
          disabled={saving}
          className={`inline-flex w-full items-center justify-center gap-1.5 py-2.5 ${ADMIN_BTN_GOLD}`}
        >
          <Plus className="h-4 w-4" />
          <span>{saving ? 'Adding...' : 'Add Task'}</span>
        </button>
      </form>

      <div className={`${ADMIN_PANEL} p-5 lg:col-span-8 space-y-3`}>
        <h2 className="font-serif text-lg font-medium text-[#F7F5EE]">
          Founder Operations Board ({tasks.filter((t) => t.status !== 'done').length} open /{' '}
          {tasks.length} total)
        </h2>
        {tasks.length === 0 ? (
          <p className={`${ADMIN_SUBPANEL} p-4 text-[#B7C9BE]`}>
            Abhi koi task nahi — apni reel shoots, khaad packing, ya wholesale reminders yahan save
            karein.
          </p>
        ) : (
          <div className="space-y-2">
            {tasks.map((t) => (
              <div
                key={t.id}
                className={`flex items-center justify-between gap-3 ${ADMIN_SUBPANEL} px-3.5 py-2.5 ${
                  t.status === 'done' ? 'opacity-65' : ''
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void cycleStatus(t)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        t.status === 'done'
                          ? 'border border-[#4ADE80]/30 bg-[#14532D]/70 text-[#86EFAC]'
                          : t.status === 'doing'
                            ? 'bg-[#DF9D26] text-[#04140D]'
                            : `${ADMIN_BTN_GHOST}`
                      }`}
                    >
                      {t.status === 'done' ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {t.status}
                    </button>
                    <span className="rounded-full border border-[#DF9D26]/30 bg-[#0C472D]/80 px-2 py-0.5 text-[10px] font-semibold text-[#F3C25A]">
                      {t.area}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase ${
                        t.priority === 'high' ? 'text-[#FDA4AF]' : 'text-[#B7C9BE]'
                      }`}
                    >
                      {t.priority}
                    </span>
                    {t.due_date && (
                      <span className="font-mono text-[10px] text-[#B7C9BE]">{t.due_date}</span>
                    )}
                  </div>
                  <p className={`font-semibold text-[#F7F5EE] ${t.status === 'done' ? 'line-through' : ''}`}>
                    {t.title}
                  </p>
                  {t.notes && <p className="text-[11px] text-[#B7C9BE]">{t.notes}</p>}
                </div>

                <button
                  type="button"
                  aria-label="Delete task"
                  onClick={() =>
                    void deleteAdminTaskApi(token, t.id).then((r) => {
                      if (r.ok) {
                        showNotice('Task deleted');
                        onRefresh();
                      }
                    })
                  }
                  className="rounded-full p-1.5 text-[#FDA4AF] hover:bg-[#8E1B24]/35"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
