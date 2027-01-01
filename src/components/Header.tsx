import React, { useState } from 'react';
import {
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sprout,
  Stethoscope,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { AppRoute } from '../types';
import { MaliIndiaLogo } from './MaliIndiaLogo';

const NAV_ROUTES: AppRoute[] = [
  '/',
  '/plants',
  '/shop',
  '/clinic',
  '/consult',
  '/indore-care',
  '/guides',
  '/about',
];

interface HeaderProps {
  currentRoute: AppRoute;
  cartCount: number;
  onNavigate: (route: AppRoute, searchPrefill?: string) => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  cartCount,
  onNavigate,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = UI_TEXT[lang];

  const handleLinkClick = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const handleAnchorNav = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    handleLinkClick(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DF9D26]/22 bg-[#04140D]/92 backdrop-blur-md text-[#F7F5EE] print:hidden">
      {/* Subtle Top Indore & Pan-India Obsidian Courtyard Strip (Desktop & Tablet) */}
      <div className="hidden sm:block border-b border-[#DF9D26]/15 bg-[#082619] px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-[#DDE6E0]">
        <span>
          {t.topStripPrefix}{' '}
          <strong className="text-[#F3C25A]">{t.topStripHighlight}</strong>{' '}
          {t.topStripSuffix}
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
        {/* Clickable Mali India Brand Logo -> Home Page */}
        <a
          href="/"
          onClick={(e) => handleAnchorNav(e, '/')}
          aria-label="Mali India — Home"
          className="shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF9D26] rounded-lg"
        >
          <MaliIndiaLogo variant="inverted" layout="horizontal" showTagline hideTaglineOnXs />
        </a>

        {/* Desktop Multi-Page Navigation */}
        <nav aria-label="Primary Page Navigation" className="hidden xl:flex items-center gap-0.5">
          {NAV_ROUTES.map((route) => {
            const isActive = currentRoute === route;
            return (
              <a
                key={route}
                href={route}
                onClick={(e) => handleAnchorNav(e, route)}
                className={`relative rounded-full px-2 py-2 text-[11.5px] 2xl:px-2.5 2xl:text-[12px] font-medium tracking-wide transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border border-[#DF9D26]/35 bg-[#0C472D] text-[#F3C25A] font-semibold'
                    : 'text-[#DDE6E0]/85 hover:bg-[#072216] hover:text-[#F7F5EE]'
                }`}
              >
                {t.nav[route]}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#DF9D26]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Instant 3-Language Switcher (EN | हिंदी | Hinglish) */}
          <div
            role="group"
            aria-label={t.langToggleAria}
            className="inline-flex items-center rounded-full border border-[#DF9D26]/30 bg-[#072216] p-0.5"
          >
            {t.langOptions.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  aria-pressed={active}
                  className={`rounded-full px-2 py-1 text-[10.5px] sm:text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#DF9D26] text-[#04140D] shadow-xs'
                      : 'text-[#B7C9BE] hover:text-[#F7F5EE]'
                  }`}
                >
                  <span className="2xl:hidden">{opt.short}</span>
                  <span className="hidden 2xl:inline">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <a
            href="/plants"
            onClick={(e) => handleAnchorNav(e, '/plants')}
            aria-label={t.browseAllPlantsBtn}
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F5EE]/20 bg-[#072216]/90 text-[#F7F5EE] transition-colors hover:border-[#DF9D26] hover:text-[#F3C25A]"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.cart.title} (${cartCount})`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F5EE]/20 bg-[#072216]/90 text-[#F7F5EE] transition-colors hover:border-[#DF9D26] hover:text-[#F3C25A]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#DF9D26] px-1 text-[10px] font-bold text-[#04140D]">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="/consult"
            onClick={(e) => handleAnchorNav(e, '/consult')}
            className="hidden sm:inline-flex xl:hidden 2xl:inline-flex items-center gap-1.5 rounded-full bg-[#DF9D26] px-3 py-2 text-[11.5px] 2xl:px-4 2xl:text-xs font-bold tracking-wide text-[#04140D] transition-colors hover:bg-[#F3C25A] whitespace-nowrap"
          >
            <Stethoscope className="h-3.5 w-3.5 text-[#04140D]" strokeWidth={1.7} />
            <span>{t.bookCheckupCta}</span>
          </a>

          {/* Mobile & Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close page menu' : 'Open page menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F5EE]/20 bg-[#072216]/90 text-[#F7F5EE] transition-colors hover:border-[#DF9D26] xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Page Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DF9D26]/20 bg-[#04140D] px-4 py-4 xl:hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {NAV_ROUTES.map((route) => {
              const isActive = currentRoute === route;
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => handleLinkClick(route)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-[#DF9D26]/60 bg-[#0C472D] text-[#F3C25A]'
                      : 'border-[#F7F5EE]/15 bg-[#072216]/90 text-[#F7F5EE] hover:border-[#DF9D26]/60'
                  }`}
                >
                  <span>{t.nav[route]}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-col gap-2 border-t border-[#DF9D26]/15 pt-3 sm:flex-row">
            <button
              type="button"
              onClick={() => handleLinkClick('/plants')}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#DF9D26]/40 bg-[#072216] px-4 py-2.5 text-xs font-semibold text-[#F3C25A]"
            >
              <Sprout className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
              <span>{t.browseAllPlantsBtn}</span>
            </button>

            <a
              href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/\s+/g, '')}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#F7F5EE]/15 bg-[#072216]/75 px-4 py-2.5 text-xs font-medium text-[#DDE6E0]"
            >
              <Phone className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
              <span>
                {t.indoreClinicLabel} {BUSINESS_INFO.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
