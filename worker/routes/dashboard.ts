import { verifyAdminRequest } from '../auth';
import { ensureSchema, generateServerRef, recordAdminAuditLog } from '../db';
import { cleanMultiline, cleanText, errorResponse, jsonResponse, parseJsonBody } from '../http';
import type {
  CatalogNoteRecord,
  Env,
  FounderExpenseRecord,
  FounderTaskRecord,
  GrowthLogRecord,
} from '../types';

const TASK_PRIORITIES = ['high', 'medium', 'low'] as const;
const TASK_STATUSES = ['todo', 'doing', 'done'] as const;

export async function handleAdminCreateExpense(request: Request, env: Env): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  const body = await parseJsonBody<{
    category?: unknown;
    title?: unknown;
    amountInr?: unknown;
    expenseDate?: unknown;
    vendor?: unknown;
    notes?: unknown;
  }>(request);
  if (!body) return errorResponse('Invalid JSON payload.');

  const category = cleanText(body.category, 50) || 'Other';
  const title = cleanText(body.title, 140);
  const amountInr = Math.round(Number(body.amountInr));
  const expenseDate = cleanText(body.expenseDate, 20) || new Date().toISOString().slice(0, 10);
  const vendor = cleanText(body.vendor, 100);
  const notes = cleanMultiline(body.notes, 300);

  if (!title) return errorResponse('Expense title is required.');
  if (!Number.isFinite(amountInr) || amountInr <= 0 || amountInr > 10_000_000) {
    return errorResponse('Valid positive expense amount in INR is required.');
  }

  await ensureSchema(env.DB);
  const id = generateServerRef('MI-EXP');
  const createdAt = new Date().toISOString();
  const expense: FounderExpenseRecord = {
    id,
    category,
    title,
    amount_inr: amountInr,
    expense_date: expenseDate,
    vendor,
    notes,
    created_at: createdAt,
  };

  await env.DB.prepare(
    `INSERT INTO founder_expenses (id, category, title, amount_inr, expense_date, vendor, notes, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(id, category, title, amountInr, expenseDate, vendor, notes, createdAt)
    .run();

  await recordAdminAuditLog(env.DB, request, {
    action: 'expense_created',
    targetType: 'expenses',
    targetId: id,
    summary: `₹${amountInr} (${category}) — ${title}`,
  });

  return jsonResponse({ ok: true, expense }, 201);
}

export async function handleAdminDeleteExpense(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  await ensureSchema(env.DB);
  const res = await env.DB.prepare(`DELETE FROM founder_expenses WHERE id = ?`).bind(id).run();
  if (!res.meta.changes) return errorResponse('Expense not found.', 404);

  await recordAdminAuditLog(env.DB, request, {
    action: 'expense_deleted',
    targetType: 'expenses',
    targetId: id,
    summary: `Deleted expense ${id}`,
  });
  return jsonResponse({ ok: true, id, deleted: true });
}

export async function handleAdminCreateTask(request: Request, env: Env): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  const body = await parseJsonBody<{
    title?: unknown;
    area?: unknown;
    priority?: unknown;
    status?: unknown;
    dueDate?: unknown;
    notes?: unknown;
  }>(request);
  if (!body) return errorResponse('Invalid JSON payload.');

  const title = cleanText(body.title, 160);
  if (!title) return errorResponse('Task title is required.');
  const area = cleanText(body.area, 40) || 'Operations';
  const rawPriority = cleanText(body.priority, 16);
  const priority = TASK_PRIORITIES.includes(rawPriority as (typeof TASK_PRIORITIES)[number])
    ? (rawPriority as FounderTaskRecord['priority'])
    : 'medium';
  const rawStatus = cleanText(body.status, 16);
  const status = TASK_STATUSES.includes(rawStatus as (typeof TASK_STATUSES)[number])
    ? (rawStatus as FounderTaskRecord['status'])
    : 'todo';
  const dueDate = cleanText(body.dueDate, 20);
  const notes = cleanMultiline(body.notes, 300);
  const now = new Date().toISOString();
  const id = generateServerRef('MI-TSK');

  await ensureSchema(env.DB);
  const task: FounderTaskRecord = {
    id,
    title,
    area,
    priority,
    status,
    due_date: dueDate,
    notes,
    created_at: now,
    updated_at: now,
  };

  await env.DB.prepare(
    `INSERT INTO founder_tasks (id, title, area, priority, status, due_date, notes, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(id, title, area, priority, status, dueDate, notes, now, now)
    .run();

  await recordAdminAuditLog(env.DB, request, {
    action: 'task_created',
    targetType: 'tasks',
    targetId: id,
    summary: `[${area}/${priority}] ${title}`,
  });

  return jsonResponse({ ok: true, task }, 201);
}

export async function handleAdminUpdateTask(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  const body = await parseJsonBody<{ status?: unknown; priority?: unknown; notes?: unknown }>(request);
  if (!body) return errorResponse('Invalid JSON payload.');

  await ensureSchema(env.DB);
  const existing = await env.DB.prepare(`SELECT * FROM founder_tasks WHERE id = ? LIMIT 1`)
    .bind(id)
    .first<FounderTaskRecord>();
  if (!existing) return errorResponse('Task not found.', 404);

  const rawStatus = body.status !== undefined ? cleanText(body.status, 16) : existing.status;
  const status = TASK_STATUSES.includes(rawStatus as (typeof TASK_STATUSES)[number])
    ? (rawStatus as FounderTaskRecord['status'])
    : existing.status;

  const rawPriority = body.priority !== undefined ? cleanText(body.priority, 16) : existing.priority;
  const priority = TASK_PRIORITIES.includes(rawPriority as (typeof TASK_PRIORITIES)[number])
    ? (rawPriority as FounderTaskRecord['priority'])
    : existing.priority;

  const notes = body.notes !== undefined ? cleanMultiline(body.notes, 300) : existing.notes;
  const now = new Date().toISOString();

  await env.DB.prepare(
    `UPDATE founder_tasks SET status = ?, priority = ?, notes = ?, updated_at = ? WHERE id = ?`
  )
    .bind(status, priority, notes, now, id)
    .run();

  await recordAdminAuditLog(env.DB, request, {
    action: 'task_updated',
    targetType: 'tasks',
    targetId: id,
    summary: `Task ${id} -> ${status}`,
  });

  return jsonResponse({ ok: true, id, status, priority, notes, updatedAt: now });
}

export async function handleAdminDeleteTask(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  await ensureSchema(env.DB);
  const res = await env.DB.prepare(`DELETE FROM founder_tasks WHERE id = ?`).bind(id).run();
  if (!res.meta.changes) return errorResponse('Task not found.', 404);

  await recordAdminAuditLog(env.DB, request, {
    action: 'task_deleted',
    targetType: 'tasks',
    targetId: id,
    summary: `Deleted task ${id}`,
  });
  return jsonResponse({ ok: true, id, deleted: true });
}

export async function handleAdminCreateGrowthLog(request: Request, env: Env): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  const body = await parseJsonBody<{
    kind?: unknown;
    logDate?: unknown;
    title?: unknown;
    channel?: unknown;
    views?: unknown;
    clicksOrShares?: unknown;
    saves?: unknown;
    follows?: unknown;
    skipRate?: unknown;
    avgWatchSec?: unknown;
    notes?: unknown;
  }>(request);
  if (!body) return errorResponse('Invalid JSON payload.');

  const kind = body.kind === 'google' ? 'google' : 'reel';
  const title = cleanText(body.title, 140);
  if (!title) return errorResponse('Entry title / topic is required.');

  const toInt = (val: unknown) => {
    const n = Math.round(Number(val ?? 0));
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };
  const toDec = (val: unknown) => {
    const n = Number(val ?? 0);
    return Number.isFinite(n) && n >= 0 ? Math.round(n * 10) / 10 : 0;
  };

  const log: GrowthLogRecord = {
    id: generateServerRef('MI-GRW'),
    kind,
    log_date: cleanText(body.logDate, 20) || new Date().toISOString().slice(0, 10),
    title,
    channel: cleanText(body.channel, 60) || (kind === 'reel' ? 'Instagram @mali_india777' : 'GSC / GMC / GMB'),
    views: toInt(body.views),
    clicks_or_shares: toInt(body.clicksOrShares),
    saves: toInt(body.saves),
    follows: toInt(body.follows),
    skip_rate: toDec(body.skipRate),
    avg_watch_sec: toDec(body.avgWatchSec),
    notes: cleanMultiline(body.notes, 300),
    created_at: new Date().toISOString(),
  };

  await ensureSchema(env.DB);
  await env.DB.prepare(
    `INSERT INTO growth_logs (
       id, kind, log_date, title, channel, views, clicks_or_shares, saves, follows,
       skip_rate, avg_watch_sec, notes, created_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      log.id,
      log.kind,
      log.log_date,
      log.title,
      log.channel,
      log.views,
      log.clicks_or_shares,
      log.saves,
      log.follows,
      log.skip_rate,
      log.avg_watch_sec,
      log.notes,
      log.created_at
    )
    .run();

  await recordAdminAuditLog(env.DB, request, {
    action: 'growth_log_created',
    targetType: 'growth_logs',
    targetId: log.id,
    summary: `[${log.kind}] ${log.title} (${log.views} views/impr)`,
  });

  return jsonResponse({ ok: true, log }, 201);
}

export async function handleAdminDeleteGrowthLog(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  await ensureSchema(env.DB);
  const res = await env.DB.prepare(`DELETE FROM growth_logs WHERE id = ?`).bind(id).run();
  if (!res.meta.changes) return errorResponse('Growth entry not found.', 404);

  await recordAdminAuditLog(env.DB, request, {
    action: 'growth_log_deleted',
    targetType: 'growth_logs',
    targetId: id,
    summary: `Deleted growth log ${id}`,
  });
  return jsonResponse({ ok: true, id, deleted: true });
}

export async function handleAdminUpsertCatalogNote(request: Request, env: Env): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  const body = await parseJsonBody<{
    skuId?: unknown;
    stockQty?: unknown;
    wholesaleCostInr?: unknown;
    notes?: unknown;
  }>(request);
  if (!body) return errorResponse('Invalid JSON payload.');

  const skuId = cleanText(body.skuId, 80);
  if (!skuId) return errorResponse('skuId is required.');

  const parseNullableInt = (val: unknown): number | null => {
    if (val === null || val === undefined || val === '') return null;
    const n = Math.round(Number(val));
    return Number.isFinite(n) && n >= 0 ? n : null;
  };

  const note: CatalogNoteRecord = {
    sku_id: skuId,
    stock_qty: parseNullableInt(body.stockQty),
    wholesale_cost_inr: parseNullableInt(body.wholesaleCostInr),
    notes: cleanMultiline(body.notes, 240),
    updated_at: new Date().toISOString(),
  };

  await ensureSchema(env.DB);
  await env.DB.prepare(
    `INSERT INTO catalog_notes (sku_id, stock_qty, wholesale_cost_inr, notes, updated_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(sku_id) DO UPDATE SET
       stock_qty = excluded.stock_qty,
       wholesale_cost_inr = excluded.wholesale_cost_inr,
       notes = excluded.notes,
       updated_at = excluded.updated_at`
  )
    .bind(note.sku_id, note.stock_qty, note.wholesale_cost_inr, note.notes, note.updated_at)
    .run();

  await recordAdminAuditLog(env.DB, request, {
    action: 'catalog_note_saved',
    targetType: 'catalog',
    targetId: skuId,
    summary: `Stock=${note.stock_qty ?? '—'}, Cost=₹${note.wholesale_cost_inr ?? '—'}`,
  });

  return jsonResponse({ ok: true, note });
}
