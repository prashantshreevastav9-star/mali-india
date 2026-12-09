import type { LegalDocKey, LegalDocument } from '../types';

export const BUSINESS_INFO = {
  brandName: 'Mali India',
  tagline: 'Plant Care & Gardening Consultancy',
  address: 'Vijay Nagar, Indore, Madhya Pradesh 452010, India',
  email: 'contact@maliindia.com',
  phoneDisplay: '+91 7610232411',
  whatsappDigits: '917610232411',
  instagramHandle: '@mali_india777',
  instagramUrl: 'https://www.instagram.com/mali_india777/',
  hours: 'Mon–Sat, 9:00 AM – 7:00 PM IST',
};

export const LEGAL_DOCUMENTS: Record<LegalDocKey, LegalDocument> = {
  about: {
    key: 'about',
    route: '/about',
    title: 'About Mali India',
    subtitle: '100% Organic Plant Care, Plant Clinic & Home Gardening Consultancy rooted in Indore',
    lastUpdated: 'Effective 2026',
    sections: [
      {
        heading: 'Our Story & Botanical Apothecary Mission',
        paragraphs: [
          'Mali India was born in Indore, Madhya Pradesh with a straightforward conviction: healthy Indian home gardens do not need harsh synthetic fertilizers, pungent chemical pesticides, or guesswork advice.',
          'What began as hands-on balcony and terrace maintenance across Vijay Nagar, Palasia, and Saket Nagar has grown into a trusted digital Plant Clinic serving over 72.7K+ plant enthusiasts across India and 200+ homes directly in Indore.',
        ],
      },
      {
        heading: 'How We Help Indian Plant Parents',
        paragraphs: [
          'We bridge traditional Malwa gardening wisdom with practical container science tailored for Indian sunlight, hard tap water, monsoon humidity, and apartment balconies.',
        ],
        bullets: [
          'Pan-India ₹99 Live Video Checkups: 15-minute 1-on-1 visual diagnosis of soil, drainage, pests, and light with actionable home remedies.',
          'Indore Recurring 15-Day Home Gardener Care: Trained specialists visiting your home twice a month for pruning, organic feeding, and seasonal garden setup.',
          '100% Chemical-Free Inputs: Sieved vermicompost, cold-pressed neem khali & neem oil, sarso khali, steamed bone meal, natural epsom salt, washed coco peat, and garden care essentials.',
        ],
      },
      {
        heading: 'Operating Entity & Transparency',
        paragraphs: [
          `Mali India operates from ${BUSINESS_INFO.address}. Every consultation price (₹99) and store product price is clearly displayed in Indian Rupees (₹) inclusive of applicable taxes.`,
        ],
      },
    ],
  },
  contact: {
    key: 'contact',
    route: '/contact',
    title: 'Contact Us',
    subtitle: 'Direct support for Video Consultations, Indore Home Visits & Pan-India Orders',
    lastUpdated: 'Mon–Sat, 9:00 AM – 7:00 PM IST',
    sections: [
      {
        heading: 'Official Business Contact Details',
        paragraphs: [
          'Reach our Indore Plant Clinic and customer support desk directly through any verified channel below:',
        ],
        bullets: [
          `Registered Operating Name: ${BUSINESS_INFO.brandName} (${BUSINESS_INFO.tagline})`,
          `Operating Location: ${BUSINESS_INFO.address}`,
          `WhatsApp & Phone Support: ${BUSINESS_INFO.phoneDisplay}`,
          `Official Support Email: ${BUSINESS_INFO.email}`,
          `Instagram Community: ${BUSINESS_INFO.instagramHandle}`,
          `Working Hours: ${BUSINESS_INFO.hours}`,
        ],
      },
      {
        heading: 'Response & Grievance Redressal',
        paragraphs: [
          'WhatsApp enquiries regarding active orders, video slot rescheduling, or unboxing videos are typically answered within 2–4 business hours during working hours. Formal email support queries receive a response within 24 business hours.',
        ],
      },
    ],
  },
  privacy: {
    key: 'privacy',
    route: '/privacy',
    title: 'Privacy Policy',
    subtitle: 'Transparent handling of personal information, plant photos & payment data',
    lastUpdated: 'Updated December 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [
          'When you book a ₹99 Live Video Checkup, request an Indore Home Mali visit, or place an organic store order, Mali India collects only the details strictly needed to fulfill your service: your full name, WhatsApp/phone number, email address (optional), delivery street address, city, 6-digit Indian pincode, and plant care notes.',
        ],
      },
      {
        heading: '2. Payment Gateway & UPI Security',
        paragraphs: [
          'Payments on Mali India are completed directly via verified Indian UPI / QR apps (PhonePe, GPay, Paytm, or BHIM UPI) or authorized payment gateway partners when enabled. Mali India never collects or stores your UPI PIN, bank login credentials, card numbers, or CVV on our servers.',
        ],
      },
      {
        heading: '3. Video Calls & Plant Media',
        paragraphs: [
          'Live video plant checkups are conducted for real-time plant diagnosis and are never recorded or published without your explicit written permission. We never sell, rent, or trade your phone number or address to third-party marketing agencies.',
        ],
      },
      {
        heading: '4. Data Access & Deletion Requests',
        paragraphs: [
          `You may request correction or deletion of your consultation or order contact records at any time by writing to ${BUSINESS_INFO.email} or messaging ${BUSINESS_INFO.phoneDisplay}.`,
        ],
      },
    ],
  },
  terms: {
    key: 'terms',
    route: '/terms',
    title: 'Terms & Conditions',
    subtitle: 'Governing Terms for Mali India Consultations, Indore Home Care & Organic Store Orders',
    lastUpdated: 'Updated December 2026',
    sections: [
      {
        heading: '1. Scope of Services & Pricing in INR (₹)',
        paragraphs: [
          'All consultancy fees (including the ₹99 Live Video Garden Checkup) and organic store product prices listed on Mali India are stated transparently in Indian Rupees (INR / ₹) inclusive of GST where applicable. Delivery charges vary fairly by destination State/City and parcel weight starting ₹39, and become ₹0 FREE All-India on orders of ₹699 or above—displayed transparently prior to checkout.',
        ],
      },
      {
        heading: '2. Botanical Advisory & Realistic Expectations',
        paragraphs: [
          'Plant recovery depends on local sunlight, ambient humidity, water quality, pot drainage, and timely execution of recommended organic practices. Mali India provides evidence-based organic horticultural guidance and authentic inputs, without making unrealistic overnight revival guarantees on severely rotted root systems.',
        ],
      },
      {
        heading: '3. Service Availability & Pincode Rules',
        paragraphs: [
          'Select large heavy pots, glass bowl arrangements (such as our 3-Tier Lucky Bamboo Bowl), and the 15-Day Home Gardener service are fulfilled exclusively within eligible Indore pincodes (452xxx). Hardy nursery plants in breathable Coco-Plug packs (including Holy Basil, Curry Leaf, Jasmine, Money Plant, Aloe Vera, etc.), Organic Compost, and Coco Peat ship across serviceable Indian pincodes.',
        ],
      },
      {
        heading: '4. Governing Law & Jurisdiction',
        paragraphs: [
          'These Terms & Conditions are governed by the laws of India. Any disputes arising out of transactions or services rendered by Mali India shall be subject to the exclusive jurisdiction of the competent courts in Indore, Madhya Pradesh, India.',
        ],
      },
    ],
  },
  'refund-shipping': {
    key: 'refund-shipping',
    route: '/refund-shipping',
    title: 'Refund, Cancellation & Shipping Policy',
    subtitle: 'Clear timelines for Video Consultations, Pan-India Courier Dispatch & Live Plant Care',
    lastUpdated: 'Updated December 2026',
    sections: [
      {
        heading: '1. ₹99 Live Video Consultation — Rescheduling & Cancellation',
        paragraphs: [
          'Life gets busy—you may reschedule your ₹99 Live Video Garden Checkup completely free of charge up to 4 hours prior to your confirmed appointment slot by contacting us on WhatsApp (+91 7610232411) or email (contact@maliindia.com).',
          'Cancellations requested at least 4 hours before the scheduled slot qualify for a full ₹99 refund. Missed calls without prior notice (no-show) may be rescheduled once at our discretion within 48 hours.',
        ],
      },
      {
        heading: '2. Pan-India Dispatch & Delivery Timeline',
        paragraphs: [
          'Organic Compost & Manures, Cold-Pressed Neem Oil, and Washed Coco Peat are packed securely in plastic-minimized kraft packaging and dispatched within 24–48 business hours. Standard Pan-India courier delivery takes 3–5 business days depending on your Indian pincode (Indore 452xxx orders arrive Same-Day / Next-Day).',
          'Shipping is complimentary All-India on all store orders of ₹699 or above (with the waived city delivery charge displayed clearly in cart & checkout); orders below ₹699 carry dynamic destination-based packaging & courier charges calculated automatically from your city, state, pincode, and weight.',
        ],
      },
      {
        heading: '3. Order Cancellation & Refund Timeline (5–7 Business Days)',
        paragraphs: [
          'Orders can be cancelled before dispatch confirmation for a 100% refund. Once an approved refund is initiated for a cancelled order, missed consultation, or verified damaged item, the amount is credited back to your original payment method (UPI, bank account, or card) within 5–7 business days.',
        ],
      },
      {
        heading: '4. Live Plant & Transit Damage Replacement Policy',
        paragraphs: [
          'To keep replacement verification fair and transparent, requests for damaged live plants, broken glass bowls, or leaked bottles must be raised within 24 hours of delivery strictly upon sharing a continuous, uncut unboxing video showing the sealed shipping label and the damaged item on WhatsApp (+91 7610232411) or email (contact@maliindia.com). Verified claims receive a free replacement dispatch or full refund.',
        ],
      },
    ],
  },
};
