import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/legal';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { AppRoute } from '../types';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { InstagramIcon } from './InstagramIcon';
import { MaliIndiaLogo } from './MaliIndiaLogo';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

const SITE_ROUTES: AppRoute[] = [
  '/',
  '/plants',
  '/shop',
  '/clinic',
  '/consult',
  '/indore-care',
  '/guides',
  '/track',
];

const POLICY_ROUTES: AppRoute[] = [
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/refund-shipping',
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const f = t.footer;

  const quickChatLink = buildWhatsAppLink(
    'Namaste Mali India! I have a question about Indian plants, video checkup, or orders.'
  );

  return (
    <footer className="bg-[#0C472D] text-[#F7F5EE] pt-14 pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F7F5EE]/15 pb-12 lg:grid-cols-12">
          {/* Brand Column with Inverted Logo */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              aria-label="Mali India Home"
              className="text-left"
            >
              <MaliIndiaLogo variant="inverted" layout="horizontal" showTagline />
            </button>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#EDEAE0]/85 sm:text-[13px]">
              {f.taglineCopy}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/consult')}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#F7F5EE]/30 bg-[#F7F5EE]/10 px-4 py-2 text-xs font-medium text-[#F7F5EE] transition-colors hover:bg-[#F7F5EE] hover:text-[#0C472D]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />
              <span>{t.bookCheckupCta}</span>
            </button>
          </div>

          {/* Dedicated Site Pages */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DF9D26]">
              {f.exploreHeading}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EDEAE0]/90">
              {SITE_ROUTES.map((route) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route)}
                    className="text-left hover:text-white hover:underline"
                  >
                    {f.siteLinks[route]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Mandatory Compliance Pages */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DF9D26]">
              {f.complianceHeading}
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EDEAE0]/90">
              {POLICY_ROUTES.map((route) => (
                <li key={route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(route)}
                    className="text-left hover:text-white hover:underline"
                  >
                    {f.policyLinks[route]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Exact Indore Business & Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DF9D26]">
              {f.deskHeading}
            </h4>
            <ul className="mt-4 space-y-3 text-xs text-[#EDEAE0]/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DF9D26]" strokeWidth={1.5} />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#DF9D26]" strokeWidth={1.5} />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white hover:underline">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#DF9D26]" strokeWidth={1.5} />
                <a
                  href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="hover:text-white hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#DF9D26]" strokeWidth={1.5} />
                <a
                  href={quickChatLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  {f.whatsappDesk} ({BUSINESS_INFO.phoneDisplay})
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#DF9D26]" strokeWidth={1.5} />
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  {BUSINESS_INFO.instagramHandle}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#DF9D26]" strokeWidth={1.5} />
                <span>{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[11px] text-[#EDEAE0]/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName} ({BUSINESS_INFO.tagline}).{' '}
            {f.rightsSuffix}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <p>{f.bottomNote}</p>
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="text-[10.5px] text-[#EDEAE0]/60 hover:text-[#DF9D26] hover:underline"
            >
              Owner Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
