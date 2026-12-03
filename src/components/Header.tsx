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
import { BUSINESS_INFO } from '../data/legal';
import type { AppRoute } from '../types';
import { MaliIndiaLogo } from './MaliIndiaLogo';

interface NavLinkItem {
  route: AppRoute;
  label: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { route: '/', label: 'Home' },
  { route: '/plants', label: '108+ Plants' },
  { route: '/shop', label: 'Organic Shop' },
  { route: '/clinic', label: 'Plant Clinic' },
  { route: '/consult', label: 'Consult (₹99)' },
  { route: '/indore-care', label: 'Indore Mali' },
  { route: '/guides', label: 'Care Guides' },
  { route: '/about', label: 'About' },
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

  const handleLinkClick = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCD6C8] bg-[#F7F5EE]/94 backdrop-blur-md">
      {/* Subtle Top Indore & Pan-India Courtyard Strip (Desktop & Tablet) */}
      <div className="hidden sm:block border-b border-[#DCD6C8]/70 bg-[#0C472D] px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-[#EDEAE0]">
        <span>
          100% Chemical-Free Apothecary •{' '}
          <strong className="text-[#DF9D26]">108+ Indian Plants</strong> • Free Shipping Above
          ₹499 • Vijay Nagar, Indore
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-3.5 py-2.5 sm:px-6 lg:px-8">
        {/* Clickable Mali India Brand Logo -> Home Page */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          aria-label="Mali India — Home"
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C472D] rounded-lg"
        >
          <MaliIndiaLogo variant="default" layout="horizontal" showTagline />
        </button>

        {/* Desktop Multi-Page Navigation */}
        <nav aria-label="Primary Page Navigation" className="hidden xl:flex items-center gap-0.5">
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative rounded-full px-3 py-2 text-[12.5px] font-medium tracking-wide transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#EDEAE0] text-[#0C472D] font-semibold'
                    : 'text-[#4A5951] hover:bg-[#EDEAE0]/60 hover:text-[#0C472D]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#DF9D26]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleLinkClick('/plants')}
            aria-label="Search 108+ Indian plants"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] transition-colors hover:border-[#0C472D] hover:text-[#0C472D]"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] transition-colors hover:border-[#0C472D] hover:text-[#0C472D]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#DF9D26] px-1 text-[10px] font-bold text-[#1C2621]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/consult')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-4 py-2 text-xs font-medium tracking-wide text-[#F7F5EE] transition-colors hover:bg-[#083521]"
          >
            <Stethoscope className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
            <span>Book ₹99 Checkup</span>
          </button>

          {/* Mobile & Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close page menu' : 'Open page menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] transition-colors hover:border-[#0C472D] xl:hidden"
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
        <div className="border-t border-[#DCD6C8] bg-[#F7F5EE] px-4 py-4 xl:hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                      : 'border-[#DCD6C8] bg-[#EDEAE0]/50 text-[#1C2621] hover:border-[#0C472D]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-col gap-2 border-t border-[#DCD6C8] pt-3 sm:flex-row">
            <button
              type="button"
              onClick={() => handleLinkClick('/plants')}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#0C472D] bg-[#EDEAE0]/60 px-4 py-2.5 text-xs font-semibold text-[#0C472D]"
            >
              <Sprout className="h-4 w-4" strokeWidth={1.5} />
              <span>Browse 108+ Indian Plants</span>
            </button>

            <a
              href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/\s+/g, '')}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-4 py-2.5 text-xs font-medium text-[#4A5951]"
            >
              <Phone className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.5} />
              <span>Indore Clinic: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
