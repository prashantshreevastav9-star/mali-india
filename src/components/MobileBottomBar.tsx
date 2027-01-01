import React from 'react';
import { Home, ShoppingBag, Sprout, Stethoscope, Store } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { AppRoute } from '../types';

interface MobileBottomBarProps {
  currentRoute: AppRoute;
  cartCount: number;
  onNavigate: (route: AppRoute) => void;
  onOpenCart: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  currentRoute,
  cartCount,
  onNavigate,
  onOpenCart,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].mobileNav;

  const navItems: { route: AppRoute; label: string; icon: React.ReactNode }[] = [
    { route: '/', label: t.home, icon: <Home className="h-4 w-4" strokeWidth={1.6} /> },
    { route: '/plants', label: t.plants, icon: <Sprout className="h-4 w-4" strokeWidth={1.6} /> },
    { route: '/clinic', label: t.clinic, icon: <Stethoscope className="h-4 w-4" strokeWidth={1.6} /> },
    { route: '/shop', label: t.shop, icon: <Store className="h-4 w-4" strokeWidth={1.6} /> },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DF9D26]/22 bg-[#04140D]/95 px-2 pt-1.5 pb-[calc(0.45rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden print:hidden"
      aria-label="Mobile page switcher"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {navItems.map((item) => {
          const active = currentRoute === item.route;
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[10px] font-medium transition-colors ${
                active
                  ? 'border border-[#DF9D26]/40 bg-[#0C472D] text-[#F3C25A]'
                  : 'text-[#B7C9BE] active:bg-[#072216]'
              }`}
            >
              <span className={active ? 'text-[#DF9D26]' : ''}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[10px] font-medium text-[#F7F5EE] active:bg-[#072216]"
        >
          <ShoppingBag className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.6} />
          <span>{t.bag}</span>
          {cartCount > 0 && (
            <span className="absolute top-0.5 right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#DF9D26] px-1 text-[9.5px] font-bold text-[#04140D]">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};
