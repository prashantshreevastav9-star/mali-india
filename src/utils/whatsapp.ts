import { BUSINESS_INFO } from '../data/legal';
import type { CartItem } from '../types';

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encoded}`;
}

export function buildConsultationWhatsApp(params: {
  name: string;
  city: string;
  phone: string;
  categories: string[];
  dateLabel: string;
  timeSlot: string;
  issueNotes: string;
  upiApp?: string;
  upiUtr?: string;
}): string {
  const msg = [
    'Namaste Mali India! I want to confirm my ₹99 Live Video Garden Checkup:',
    `• Name: ${params.name}`,
    `• City: ${params.city}`,
    `• WhatsApp: ${params.phone}`,
    `• Plant Categories: ${params.categories.join(', ') || 'General Garden'}`,
    `• Preferred Date: ${params.dateLabel}`,
    `• Time Slot: ${params.timeSlot}`,
    params.issueNotes ? `• Issue / Symptoms: ${params.issueNotes}` : '',
    params.upiApp ? `• Preferred UPI App: ${params.upiApp}` : '',
    params.upiUtr ? `• UPI UTR Ref: ${params.upiUtr}` : '',
    '',
    'Please share the ₹99 UPI link & video slot confirmation.',
  ]
    .filter(Boolean)
    .join('\n');

  return buildWhatsAppLink(msg);
}

export function buildIndoreVisitWhatsApp(params: {
  name: string;
  phone: string;
  area: string;
  gardenSize: string;
  notes: string;
}): string {
  const msg = [
    'Namaste Mali India! Requesting an Indore Home Mali Service (15-Day Recurring Care):',
    `• Name: ${params.name}`,
    `• Phone: ${params.phone}`,
    `• Indore Locality: ${params.area}`,
    `• Garden Space: ${params.gardenSize}`,
    params.notes ? `• Plant / Garden Notes: ${params.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return buildWhatsAppLink(msg);
}

export function buildOrderWhatsApp(params: {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: string;
  upiApp?: string;
  upiUtr?: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}): string {
  const itemLines = params.items.map(
    (entry, idx) =>
      `${idx + 1}. ${entry.product.shortName} × ${entry.quantity} = ₹${(
        entry.product.price * entry.quantity
      ).toLocaleString('en-IN')}`
  );

  const msg = [
    `Namaste Mali India! New Organic Store Order (${params.orderId}):`,
    ...itemLines,
    `• Subtotal: ₹${params.subtotal.toLocaleString('en-IN')}`,
    `• Shipping: ${params.shipping === 0 ? 'FREE' : `₹${params.shipping}`}`,
    `• Total (GST incl.): ₹${params.total.toLocaleString('en-IN')}`,
    `• Payment Mode: ${params.paymentMethod}`,
    params.upiApp ? `• UPI App: ${params.upiApp}` : '',
    params.upiUtr ? `• UPI UTR Ref: ${params.upiUtr}` : '',
    '',
    `Delivery Details:`,
    `${params.customerName} (${params.phone})`,
    `${params.address}, ${params.city} - ${params.pincode}`,
  ]
    .filter(Boolean)
    .join('\n');

  return buildWhatsAppLink(msg);
}
