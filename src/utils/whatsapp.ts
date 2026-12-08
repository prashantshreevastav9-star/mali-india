import { BUSINESS_INFO } from '../data/legal';
import { localizeProduct } from '../i18n/catalogHi';
import type { Language } from '../i18n/LanguageContext';
import type { CartItem } from '../types';

const DEFAULT_PUBLIC_ORIGIN = 'https://mali-india.prashantshreevastav9.workers.dev';

function getSiteOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return DEFAULT_PUBLIC_ORIGIN;
}

function waBlock(header: string, sections: string[][], footer?: string): string {
  const parts = [
    header,
    ...sections
      .map((lines) => lines.filter(Boolean).join('\n'))
      .filter((block) => block.trim().length > 0),
    footer?.trim() || '',
  ].filter(Boolean);
  return parts.join('\n\n');
}

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encoded}`;
}

export function buildQuickChatWhatsApp(lang: Language = 'en'): string {
  const msg =
    lang === 'hi'
      ? 'नमस्ते *माली इंडिया* 🌿\nमुझे भारतीय पौधों, ₹99 लाइव वीडियो जांच या ऑर्डर के बारे में जानकारी चाहिए।'
      : lang === 'hinglish'
        ? 'Namaste *Mali India* 🌿\nMujhe Indian plants, ₹99 live video checkup ya orders ke baare me jaankari chahiye.'
        : 'Namaste *Mali India* 🌿\nI have a question about Indian plants, ₹99 video checkup, or orders.';
  return buildWhatsAppLink(msg);
}

export function buildContactWhatsApp(params: {
  topic: string;
  name: string;
  reach: string;
  message: string;
  lang?: Language;
}): string {
  const lang = params.lang ?? 'en';
  const labels =
    lang === 'hi'
      ? {
          title: '🌿 *माली इंडिया — संपर्क संदेश*',
          topic: 'विषय',
          name: 'नाम',
          reach: 'संपर्क',
          msgHeading: '💬 *संदेश:*',
        }
      : lang === 'hinglish'
        ? {
            title: '🌿 *Mali India — Contact Message*',
            topic: 'Vishay',
            name: 'Naam',
            reach: 'Contact',
            msgHeading: '💬 *Message:*',
          }
        : {
            title: '🌿 *Mali India — Contact Enquiry*',
            topic: 'Topic',
            name: 'From',
            reach: 'Contact',
            msgHeading: '💬 *Message:*',
          };

  const text = waBlock(labels.title, [
    [
      `• *${labels.topic}:* ${params.topic}`,
      `• *${labels.name}:* ${params.name || 'Customer'}`,
      params.reach ? `• *${labels.reach}:* ${params.reach}` : '',
    ],
    [labels.msgHeading, params.message],
  ]);
  return buildWhatsAppLink(text);
}

export function buildConsultationWhatsApp(params: {
  bookingId?: string;
  name: string;
  city: string;
  phone: string;
  categories: string[];
  dateLabel: string;
  timeSlot: string;
  issueNotes: string;
  upiApp?: string;
  upiUtr?: string;
  lang?: Language;
}): string {
  const lang = params.lang ?? 'en';
  const copy =
    lang === 'hi'
      ? {
          header: '🩺 *माली इंडिया — ₹99 लाइव वीडियो जांच बुकिंग*',
          bookingId: 'बुकिंग ID',
          slotHeading: '📅 *अंतिम स्लॉट विवरण:*',
          date: 'तारीख',
          time: 'समय स्लॉट',
          fee: 'फीस',
          feeVal: '₹99 (15-मिनट लाइव वीडियो परामर्श)',
          patientHeading: '🌱 *ग्राहक व पौधों की जानकारी:*',
          name: 'नाम',
          city: 'शहर',
          whatsapp: 'व्हाट्सएप',
          cats: 'पौधे/श्रेणी',
          general: 'सामान्य बगीचा',
          issue: 'समस्या विवरण',
          payHeading: '💳 *भुगतान प्राथमिकता:*',
          upiApp: 'पसंदीदा UPI ऐप',
          utr: 'UPI UTR नंबर',
          footer:
            '📸 *पेमेंट स्क्रीनशॉट:* कृपया भुगतान के बाद स्क्रीनशॉट यहीं भेजें ताकि आपका वीडियो स्लॉट तुरंत कन्फर्म हो जाए।',
        }
      : lang === 'hinglish'
        ? {
            header: '🩺 *Mali India — ₹99 Live Video Checkup Booking*',
            bookingId: 'Booking ID',
            slotHeading: '📅 *Appointment Slot:*',
            date: 'Date',
            time: 'Time Slot',
            fee: 'Checkup Fee',
            feeVal: '₹99 (15-Min Live Video Call)',
            patientHeading: '🌱 *Customer & Garden Details:*',
            name: 'Naam',
            city: 'City',
            whatsapp: 'WhatsApp',
            cats: 'Plant Categories',
            general: 'General Garden',
            issue: 'Dikkat / Symptoms',
            payHeading: '💳 *Payment Details:*',
            upiApp: 'Preferred UPI App',
            utr: 'UPI UTR Ref',
            footer:
              '📸 *Payment Screenshot:* Pay karne ke baad payment screenshot yahin bhej dein — slot turant confirm ho jayega!',
          }
        : {
            header: '🩺 *Mali India — ₹99 Live Video Checkup*',
            bookingId: 'Booking ID',
            slotHeading: '📅 *Appointment Slot:*',
            date: 'Preferred Date',
            time: 'Time Slot',
            fee: 'Consultation Fee',
            feeVal: '₹99 (15-Min 1-on-1 Video Call)',
            patientHeading: '🌱 *Patient & Garden Details:*',
            name: 'Name',
            city: 'City',
            whatsapp: 'WhatsApp',
            cats: 'Plant Categories',
            general: 'General Garden',
            issue: 'Issue / Symptoms',
            payHeading: '💳 *Payment Preference:*',
            upiApp: 'Preferred UPI App',
            utr: 'UPI UTR Ref',
            footer:
              '📸 *Payment Screenshot:* Sharing my ₹99 UPI payment screenshot below for instant slot confirmation.',
          };

  const text = waBlock(
    copy.header,
    [
      params.bookingId ? [`🆔 *${copy.bookingId}:* \`${params.bookingId}\``] : [],
      [
        copy.slotHeading,
        `• *${copy.date}:* ${params.dateLabel}`,
        `• *${copy.time}:* ${params.timeSlot}`,
        `• *${copy.fee}:* *${copy.feeVal}*`,
      ],
      [
        copy.patientHeading,
        `• *${copy.name}:* ${params.name}`,
        `• *${copy.city}:* ${params.city}`,
        `• *${copy.whatsapp}:* ${params.phone}`,
        `• *${copy.cats}:* ${params.categories.join(', ') || copy.general}`,
        params.issueNotes ? `• *${copy.issue}:* ${params.issueNotes}` : '',
      ],
      [
        copy.payHeading,
        params.upiApp ? `• *${copy.upiApp}:* ${params.upiApp}` : '',
        params.upiUtr ? `• *${copy.utr}:* \`${params.upiUtr}\`` : '',
      ],
    ],
    copy.footer
  );

  return buildWhatsAppLink(text);
}

export function buildIndoreVisitWhatsApp(params: {
  enquiryId?: string;
  name: string;
  phone: string;
  area: string;
  gardenSize: string;
  notes: string;
  lang?: Language;
}): string {
  const lang = params.lang ?? 'en';
  const copy =
    lang === 'hi'
      ? {
          header: '🏡 *माली इंडिया — इंदौर होम माली सेवा (15-दिन विजिट)*',
          ref: 'अनुरोध ID',
          customerHeading: '👤 *संपर्क विवरण:*',
          name: 'नाम',
          phone: 'फोन',
          gardenHeading: '📍 *इंदौर लोकेशन व बगीचा:*',
          area: 'इंदौर क्षेत्र',
          space: 'बगीचे का आकार',
          notes: 'विशेष विवरण',
          footer: '🙏 कृपया माली विजिट स्लॉट व मासिक प्लान की जानकारी भेजें।',
        }
      : lang === 'hinglish'
        ? {
            header: '🏡 *Mali India — Indore Home Mali Service (15-Day Care)*',
            ref: 'Enquiry ID',
            customerHeading: '👤 *Customer Details:*',
            name: 'Naam',
            phone: 'Phone',
            gardenHeading: '📍 *Indore Location & Garden:*',
            area: 'Indore Area',
            space: 'Garden Space',
            notes: 'Notes',
            footer: '🙏 Kripya home gardener visit timing aur monthly plan details share karein.',
          }
        : {
            header: '🏡 *Mali India — Indore Home Mali Service (15-Day Care)*',
            ref: 'Enquiry ID',
            customerHeading: '👤 *Customer Details:*',
            name: 'Name',
            phone: 'Phone',
            gardenHeading: '📍 *Indore Location & Garden:*',
            area: 'Indore Locality',
            space: 'Garden Space',
            notes: 'Plant / Garden Notes',
            footer: '🙏 Please share gardener visit availability and plan details.',
          };

  const text = waBlock(
    copy.header,
    [
      params.enquiryId ? [`🆔 *${copy.ref}:* \`${params.enquiryId}\``] : [],
      [copy.customerHeading, `• *${copy.name}:* ${params.name}`, `• *${copy.phone}:* ${params.phone}`],
      [
        copy.gardenHeading,
        `• *${copy.area}:* ${params.area}`,
        `• *${copy.space}:* ${params.gardenSize}`,
        params.notes ? `• *${copy.notes}:* ${params.notes}` : '',
      ],
    ],
    copy.footer
  );

  return buildWhatsAppLink(text);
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
  baseShipping?: number;
  total: number;
  lang?: Language;
}): string {
  const lang = params.lang ?? 'en';
  const copy =
    lang === 'hi'
      ? {
          header: '🌿 *माली इंडिया — नया ऑर्डर विवरण*',
          orderId: 'ऑर्डर संख्या',
          itemsHeading: '🛒 *ऑर्डर किए गए आइटम्स:*',
          billHeading: '💳 *बिल व भुगतान विवरण:*',
          subtotal: 'सबटोटल',
          shipping: 'डिलीवरी शुल्क',
          free: 'मुफ़्त',
          total: 'कुल राशि (GST सहित)',
          payMode: 'भुगतान माध्यम',
          upiApp: 'UPI ऐप',
          utr: 'UPI UTR नंबर',
          deliveryHeading: '📍 *डिलीवरी पता:*',
          trackHeading: '🔗 *ऑर्डर लाइव ट्रैक करें:*',
          screenshotNote:
            '📸 *पेमेंट स्क्रीनशॉट:* कृपया UPI से भुगतान के बाद स्क्रीनशॉट यहीं भेजें।',
        }
      : lang === 'hinglish'
        ? {
            header: '🌿 *Mali India — Naya Order Confirmation*',
            orderId: 'Order ID',
            itemsHeading: '🛒 *Ordered Items:*',
            billHeading: '💳 *Bill & Payment Summary:*',
            subtotal: 'Subtotal',
            shipping: 'Delivery',
            free: 'FREE',
            total: 'Total Amount (GST incl.)',
            payMode: 'Payment Mode',
            upiApp: 'UPI App',
            utr: 'UPI UTR Ref',
            deliveryHeading: '📍 *Delivery Address:*',
            trackHeading: '🔗 *Order Track Karein:*',
            screenshotNote:
              '📸 *Payment Screenshot:* Pay karne ke baad payment screenshot yahin share karein!',
          }
        : {
            header: '🌿 *Mali India — New Organic Store Order*',
            orderId: 'Order ID',
            itemsHeading: '🛒 *Ordered Items:*',
            billHeading: '💳 *Payment Summary:*',
            subtotal: 'Subtotal',
            shipping: 'Shipping',
            free: 'FREE',
            total: 'Total Payable (GST incl.)',
            payMode: 'Payment Mode',
            upiApp: 'UPI App',
            utr: 'UPI UTR Ref',
            deliveryHeading: '📍 *Delivery Details:*',
            trackHeading: '🔗 *Track Order Live:*',
            screenshotNote:
              '📸 *Payment Screenshot:* Please share your UPI payment screenshot here for quick dispatch.',
          };

  const itemLines = params.items.map((entry, idx) => {
    const label = localizeProduct(entry.product, lang).displayName;
    const lineTotal = (entry.product.price * entry.quantity).toLocaleString('en-IN');
    return `${idx + 1}. *${label}* × ${entry.quantity} = ₹${lineTotal}`;
  });

  const cleanPhone = params.phone.replace(/\D/g, '').slice(-10);
  const trackUrl =
    params.orderId && params.orderId !== 'WA-DIRECT'
      ? `${getSiteOrigin()}/#/track?ref=${encodeURIComponent(params.orderId)}${
          cleanPhone.length === 10 ? `&phone=${encodeURIComponent(cleanPhone)}` : ''
        }`
      : '';

  const shippingLine =
    params.shipping === 0
      ? params.baseShipping && params.baseShipping > 0
        ? lang === 'hi'
          ? `~₹${params.baseShipping}~ → *${copy.free} (₹699+ ऑर्डर लाभ 🎉)*`
          : lang === 'hinglish'
            ? `~₹${params.baseShipping}~ → *${copy.free} (₹699+ Order Benefit 🎉)*`
            : `~₹${params.baseShipping}~ → *${copy.free} (₹699+ Free Shipping 🎉)*`
        : copy.free
      : `₹${params.shipping}`;

  const text = waBlock(
    copy.header,
    [
      [`🆔 *${copy.orderId}:* \`${params.orderId}\``],
      [copy.itemsHeading, ...itemLines],
      [
        copy.billHeading,
        `• *${copy.subtotal}:* ₹${params.subtotal.toLocaleString('en-IN')}`,
        `• *${copy.shipping}:* ${shippingLine}`,
        `• *${copy.total}:* *₹${params.total.toLocaleString('en-IN')}*`,
        `• *${copy.payMode}:* ${params.paymentMethod}`,
        params.upiApp ? `• *${copy.upiApp}:* ${params.upiApp}` : '',
        params.upiUtr ? `• *${copy.utr}:* \`${params.upiUtr}\`` : '',
      ],
      [
        copy.deliveryHeading,
        `• *${params.customerName}* (${params.phone})`,
        `• ${params.address}, ${params.city} - ${params.pincode}`,
      ],
      trackUrl ? [copy.trackHeading, trackUrl] : [],
    ],
    copy.screenshotNote
  );

  return buildWhatsAppLink(text);
}
