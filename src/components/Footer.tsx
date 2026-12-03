import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/legal';
import type { AppRoute } from '../types';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { InstagramIcon } from './InstagramIcon';
import { MaliIndiaLogo } from './MaliIndiaLogo';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

const POLICY_PAGE_LINKS: { route: AppRoute; label: string }[] = [
  { route: '/about', label: 'About Us' },
  { route: '/contact', label: 'Contact Us' },
  { route: '/privacy', label: 'Privacy Policy' },
  { route: '/terms', label: 'Terms & Conditions' },
  { route: '/refund-shipping', label: 'Refund, Cancellation & Shipping Policy' },
];

const SITE_PAGE_LINKS: { route: AppRoute; label: string }[] = [
  { route: '/', label: 'Home Courtyard' },
  { route: '/plants', label: '108+ Indian Plants Nursery' },
  { route: '/shop', label: 'Organic Khaad & Desi Seeds' },
  { route: '/clinic', label: 'Interactive Plant Clinic' },
  { route: '/consult', label: 'Book ₹99 Video Checkup' },
  { route: '/indore-care', label: 'Indore Home Mali Service' },
  { route: '/guides', label: 'Care Journal & FAQs' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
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
              Indore’s 100% organic gardening consultancy, digital Plant Clinic, and heritage nursery
              of 108+ Indian home plants. Pure soil stewardship with zero synthetic chemicals.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/consult')}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#F7F5EE]/30 bg-[#F7F5EE]/10 px-4 py-2 text-xs font-medium text-[#F7F5EE] transition-colors hover:bg-[#F7F5EE] hover:text-[#0C472D]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />
              <span>Book ₹99 Video Checkup</span>
            </button>
          </div>

          {/* Dedicated Site Pages */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DF9D26]">
              Explore Pages
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EDEAE0]/90">
              {SITE_PAGE_LINKS.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-left hover:text-white hover:underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Mandatory Compliance Pages */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DF9D26]">
              Compliance Pages
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EDEAE0]/90">
              {POLICY_PAGE_LINKS.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-left hover:text-white hover:underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Exact Indore Business & Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DF9D26]">
              Indore Plant Clinic Desk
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
                  WhatsApp Desk ({BUSINESS_INFO.phoneDisplay})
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
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName} ({BUSINESS_INFO.tagline}).
            Indore, Madhya Pradesh, India.
          </p>
          <p>All prices in INR (₹) • Secure UPI &amp; Payment Gateway Ready</p>
        </div>
      </div>
    </footer>
  );
};
