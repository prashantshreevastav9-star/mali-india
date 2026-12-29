import { fetchWithTimeout } from './http';
import type { Env } from './types';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export interface TelegramField {
  label?: string;
  value: string;
  code?: boolean;
  bold?: boolean;
  italic?: boolean;
  bullet?: boolean;
}

export interface TelegramAlertPayload {
  title: string;
  sections: Array<{
    heading?: string;
    fields: TelegramField[];
  }>;
  footer?: string;
}

function formatFieldLine(field: TelegramField): string {
  const safeVal = escapeHtml(field.value.trim());
  if (!safeVal) return '';

  let formattedVal = safeVal;
  if (field.code) {
    formattedVal = `<code>${safeVal}</code>`;
  } else if (field.bold) {
    formattedVal = `<b>${safeVal}</b>`;
  } else if (field.italic) {
    formattedVal = `<i>${safeVal}</i>`;
  }

  const prefix = field.bullet ? '• ' : '';
  if (field.label?.trim()) {
    return `${prefix}<b>${escapeHtml(field.label.trim())}:</b> ${formattedVal}`;
  }
  return `${prefix}${formattedVal}`;
}

async function postTelegramHtml(env: Env, htmlText: string): Promise<void> {
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return;

  try {
    const res = await fetchWithTimeout(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: htmlText,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    }, 6000);
    if (!res.ok) {
      await res.text().catch(() => '');
    }
  } catch {
    // Non-blocking notification failure must never fail customer submission
  }
}

export async function sendStructuredTelegramAlert(
  env: Env,
  payload: TelegramAlertPayload
): Promise<void> {
  const blocks: string[] = [`<b>${escapeHtml(payload.title.trim())}</b>`];

  for (const section of payload.sections) {
    const lines = section.fields.map(formatFieldLine).filter(Boolean);
    if (lines.length === 0) continue;

    if (section.heading?.trim()) {
      blocks.push(`<b>${escapeHtml(section.heading.trim())}</b>\n${lines.join('\n')}`);
    } else {
      blocks.push(lines.join('\n'));
    }
  }

  if (payload.footer?.trim()) {
    blocks.push(`<i>${escapeHtml(payload.footer.trim())}</i>`);
  }

  await postTelegramHtml(env, blocks.join('\n\n'));
}

export async function sendTelegramAlert(env: Env, lines: string[]): Promise<void> {
  const text = lines.map((line) => escapeHtml(line)).join('\n');
  await postTelegramHtml(env, text);
}
