/** Shared Obsidian-Emerald & Brass-Gold UI token classes for the Mali India Admin Console. */

export const ADMIN_PANEL = 'obsidian-panel rounded-2xl';
export const ADMIN_SUBPANEL = 'rounded-xl border border-[#DF9D26]/20 bg-[#04150D]/75';
export const ADMIN_ROW_CARD = 'rounded-xl border border-[#DF9D26]/18 bg-[#072216]/75';

/** Warm cream inputs for crisp legibility on dark obsidian cards (matches site search bar). */
export const ADMIN_INPUT =
  'rounded-xl border border-[#DF9D26]/40 bg-[#FFFDF8] px-3 py-2 text-xs text-[#1C2621] placeholder:text-[#4A5951]/70 focus:border-[#DF9D26] focus:outline-none';

export const ADMIN_SEARCH_INPUT =
  'w-full rounded-full border border-[#DF9D26]/45 bg-[#FFFDF8] py-1.5 pl-8 pr-3 text-xs text-[#1C2621] placeholder:text-[#4A5951]/70 focus:border-[#DF9D26] focus:outline-none';

export const ADMIN_BTN_GOLD =
  'rounded-full bg-[#DF9D26] font-bold text-[#04140D] transition-colors hover:bg-[#F3C25A] disabled:opacity-60';

export const ADMIN_BTN_EMERALD =
  'rounded-full border border-[#DF9D26]/40 bg-[#0C472D] font-semibold text-[#F3C25A] transition-colors hover:bg-[#13603E] disabled:opacity-60';

export const ADMIN_BTN_GHOST =
  'rounded-full border border-[#F7F5EE]/18 bg-[#072216]/85 font-semibold text-[#DDE6E0] transition-colors hover:border-[#DF9D26]/60 hover:text-[#F7F5EE] disabled:opacity-50';

export const ADMIN_BTN_DANGER =
  'rounded-full border border-[#F43F5E]/40 bg-[#8E1B24]/25 font-semibold text-[#FDA4AF] transition-colors hover:bg-[#8E1B24]/45 disabled:opacity-60';

export const ADMIN_BTN_DANGER_CONFIRM =
  'rounded-full border border-[#F43F5E] bg-[#8E1B24] font-semibold text-[#FFFDF8] transition-colors disabled:opacity-60';

export function adminFilterPill(active: boolean): string {
  return active
    ? 'border border-[#DF9D26] bg-[#DF9D26] text-[#04140D] font-bold'
    : 'border border-[#F7F5EE]/18 bg-[#04150D]/75 text-[#DDE6E0] hover:border-[#DF9D26]/55 hover:text-[#F7F5EE]';
}
