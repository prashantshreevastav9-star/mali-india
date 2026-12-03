import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CreditCard,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import type { CartItem } from '../../types';
import { formatINR, generateReferenceId } from '../../utils/format';
import { checkIndianPincode } from '../../utils/pincode';
import { buildOrderWhatsApp } from '../../utils/whatsapp';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from './CartDrawer';
import { ModalShell } from './ModalShell';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderConfirmed: () => void;
}

interface ConfirmedOrderSnapshot {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  open,
  items,
  onClose,
  onOrderConfirmed,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'UPI Payment Link via WhatsApp' | 'Confirm Order via WhatsApp'
  >('UPI Payment Link via WhatsApp');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderSnapshot | null>(null);

  useEffect(() => {
    if (open && items.length > 0) {
      setConfirmedOrder(null);
      setErrorMsg(null);
    }
  }, [open, items.length]);

  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const hasIndoreOnlyItem = items.some((entry) => entry.product.indoreOnly);
  const pinCheck = pincode.length === 6 ? checkIndianPincode(pincode, hasIndoreOnlyItem) : null;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile / WhatsApp number.');
      return;
    }
    if (!address.trim() || !city.trim() || !stateName.trim()) {
      setErrorMsg('Please complete your street address, city, and state.');
      return;
    }
    const cleanPin = pincode.trim();
    const check = checkIndianPincode(cleanPin, hasIndoreOnlyItem);
    if (!check.valid) {
      setErrorMsg(check.headline);
      return;
    }
    if (hasIndoreOnlyItem && !check.isIndore) {
      setErrorMsg(
        'Your bag contains an Indore-exclusive specimen (such as our Glass Bowl or 8" Heavy Potted plant), which delivers only within Indore pincodes (452xxx). Hardy Coco-Plug plants, Organic Khaad & Seeds ship Pan-India.'
      );
      return;
    }

    const snapshot: ConfirmedOrderSnapshot = {
      orderId: generateReferenceId('MI-ORD'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: `${city.trim()}, ${stateName.trim()}`,
      pincode: cleanPin,
      paymentMethod,
      items: [...items],
      subtotal,
      shipping,
      total,
    };

    setErrorMsg(null);
    setConfirmedOrder(snapshot);
    onOrderConfirmed();
  };

  const whatsappSummaryUrl = confirmedOrder ? buildOrderWhatsApp(confirmedOrder) : '';

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={confirmedOrder ? 'Order Confirmed' : 'Secure Organic Store Checkout'}
      subtitle={
        confirmedOrder
          ? 'Thank you for choosing chemical-free home gardening with Mali India'
          : 'Transparent INR (₹) pricing • Dispatched from Vijay Nagar, Indore'
      }
    >
      {!confirmedOrder ? (
        <form onSubmit={handleSubmitOrder} className="space-y-5">
          {/* Compact Bag Summary */}
          <div className="rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/55 p-4 text-xs">
            <div className="flex items-center justify-between font-semibold text-[#0C472D]">
              <span>{items.reduce((a, b) => a + b.quantity, 0)} Item(s) in Bag</span>
              <span className="font-serif text-lg">{formatINR(total)}</span>
            </div>
            <p className="mt-1 text-[#4A5951]">
              Subtotal {formatINR(subtotal)} + Shipping{' '}
              {shipping === 0 ? 'FREE' : formatINR(shipping)} (GST incl.)
            </p>
          </div>

          {/* Customer & Address Fields */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-name" className="block text-xs font-medium text-[#1C2621]">
                Full Name *
              </label>
              <input
                id="checkout-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Receiver full name"
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#1C2621]">
                Mobile / WhatsApp Number *
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit Indian number"
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="checkout-address" className="block text-xs font-medium text-[#1C2621]">
              Flat / House No., Building &amp; Street Address *
            </label>
            <input
              id="checkout-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House / Flat no., Society, Landmark"
              className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label htmlFor="checkout-city" className="block text-xs font-medium text-[#1C2621]">
                City *
              </label>
              <input
                id="checkout-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Indore"
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="checkout-state" className="block text-xs font-medium text-[#1C2621]">
                State *
              </label>
              <input
                id="checkout-state"
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                placeholder="e.g., Madhya Pradesh"
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="checkout-pin" className="block text-xs font-medium text-[#1C2621]">
                6-Digit Pincode *
              </label>
              <input
                id="checkout-pin"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="e.g., 452010"
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>
          </div>

          {pinCheck && (
            <div className="rounded-xl border border-[#DCD6C8] bg-[#EDEAE0]/50 px-3.5 py-2.5 text-xs">
              <p className="font-semibold text-[#0C472D]">{pinCheck.headline}</p>
              {hasIndoreOnlyItem && !pinCheck.isIndore && (
                <p className="mt-1 font-medium text-[#8E1B24]">
                  Indore-exclusive pots/glass bowls require an Indore (452xxx) pincode.
                </p>
              )}
            </div>
          )}

          {/* Payment Method Selection */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
              Select Payment Mode
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(
                ['UPI Payment Link via WhatsApp', 'Confirm Order via WhatsApp'] as const
              ).map((method) => {
                const active = paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                        : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                    }`}
                  >
                    {method.startsWith('UPI') ? (
                      <CreditCard
                        className={`h-4 w-4 ${active ? 'text-[#DF9D26]' : 'text-[#0C472D]'}`}
                        strokeWidth={1.5}
                      />
                    ) : (
                      <MessageCircle
                        className={`h-4 w-4 ${active ? 'text-[#DF9D26]' : 'text-[#0C472D]'}`}
                        strokeWidth={1.5}
                      />
                    )}
                    <span>{method}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3.5 py-2.5 text-xs font-medium text-[#8E1B24]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-col gap-3 border-t border-[#DCD6C8] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5951]">
              <ShieldCheck className="h-4 w-4 text-[#0C472D]" strokeWidth={1.5} />
              3–5 day Pan-India courier • 5–7 day refund policy
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-[#0C472D] px-6 py-3 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521]"
            >
              Place Order • {formatINR(total)}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-5 py-2 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0C472D] text-[#DF9D26]">
            <Check className="h-6 w-6" strokeWidth={2} />
          </div>

          <div>
            <span className="rounded-full bg-[#DF9D26]/20 px-3 py-1 text-[11px] font-semibold text-[#1C2621]">
              Order Logged • {confirmedOrder.orderId}
            </span>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
              One Tap Left: Send Order to Indore Desk
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4A5951]">
              To finalize dispatch &amp; receive your UPI payment link, tap the WhatsApp button
              below so your pre-filled order ({formatINR(confirmedOrder.total)}) reaches our team
              immediately.
            </p>
          </div>

          <div className="mx-auto max-w-md rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/60 p-4 text-left text-xs text-[#1C2621]">
            <p className="font-semibold text-[#0C472D]">Delivery Address</p>
            <p className="mt-1 text-[#4A5951]">
              {confirmedOrder.address}, {confirmedOrder.city} — {confirmedOrder.pincode}
            </p>
            <p className="mt-2 font-semibold text-[#0C472D]">Items Ordered</p>
            <ul className="mt-1 space-y-1 text-[#4A5951]">
              {confirmedOrder.items.map((entry) => (
                <li key={entry.product.id} className="flex justify-between">
                  <span>
                    {entry.product.shortName} × {entry.quantity}
                  </span>
                  <span className="font-medium text-[#1C2621]">
                    {formatINR(entry.product.price * entry.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsappSummaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C472D] px-6 py-3 text-xs font-medium text-[#F7F5EE] hover:bg-[#083521]"
            >
              <MessageCircle className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
              <span>Send Order on WhatsApp &amp; Pay</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-[#DCD6C8] px-6 py-3 text-xs font-medium text-[#1C2621] hover:border-[#0C472D]"
            >
              Continue Exploring
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
};
