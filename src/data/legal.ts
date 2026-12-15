import type { LegalDocKey, LegalDocument } from '../types';

export const BUSINESS_INFO = {
  brandName: 'Mali India',
  legalOperator: 'Prashant Shrivastava (Proprietor, Mali India)',
  grievanceOfficer: 'Prashant Shrivastava',
  tagline: 'Plant Care & Gardening Consultancy',
  address: 'Vijay Nagar, Indore, Madhya Pradesh 452010, India',
  email: 'contact@maliindia.com',
  phoneDisplay: '+91 7610232411',
  whatsappDigits: '917610232411',
  instagramHandle: '@mali_india777',
  instagramUrl: 'https://www.instagram.com/mali_india777/',
  hours: 'Mon–Sat, 9:00 AM – 7:00 PM IST',
  grievanceSla: 'Acknowledgement within 24–72 business hours; resolution within 7–15 business days',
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
        heading: 'Grievance Officer & DPDP Redressal',
        paragraphs: [
          'In accordance with the Digital Personal Data Protection (DPDP) Act, 2023 and Consumer Protection guidelines, all support, privacy, data-deletion, and grievance complaints are handled by our designated officer:',
        ],
        bullets: [
          `Grievance Officer Name: ${BUSINESS_INFO.grievanceOfficer} (${BUSINESS_INFO.legalOperator})`,
          `Direct Grievance Email: ${BUSINESS_INFO.email}`,
          `WhatsApp & Phone Helpline: ${BUSINESS_INFO.phoneDisplay}`,
          `Registered Address: ${BUSINESS_INFO.address}`,
          `Response & Resolution Timeline: WhatsApp order queries answered in 2–4 business hours; formal privacy/grievance complaints acknowledged within 24–72 business hours and resolved within 7–15 business days.`,
        ],
      },
    ],
  },
  privacy: {
    key: 'privacy',
    route: '/privacy',
    title: 'Privacy Policy',
    subtitle:
      'Transparent compliance with India’s DPDP Act, 2023 — what we collect, retention, storage & your rights',
    lastUpdated: 'Updated December 2026 (DPDP Act Compliant)',
    sections: [
      {
        heading: '1. What Personal Data We Collect & Why',
        paragraphs: [
          'Mali India collects only the minimum personal information required to fulfill the exact service you request, strictly after your explicit opt-in consent (zero pre-ticked consent boxes):',
        ],
        bullets: [
          'Store Orders & Pan-India Courier Dispatch: Full name, 10-digit Indian mobile number, delivery street address, city, 6-digit pincode, order items, and optional UPI UTR payment reference.',
          '₹99 Plant Clinic Video Consultations & Indore Home Visits: Name, mobile/WhatsApp number, city/Indore area, selected time slot, and plant symptom notes.',
          'Verified Customer Reviews & Enquiries: Display name, city, review text, optional phone/order ID (phone & order ID are used strictly for purchase verification and never shown publicly).',
        ],
      },
      {
        heading: '2. How Long We Keep Your Data (Retention Period)',
        paragraphs: [
          'We do not hoard personal data indefinitely:',
        ],
        bullets: [
          'Order, consultation & tax/warranty records: Retained for up to 3 years (or as required by applicable Indian accounting/GST laws), unless you request earlier erasure where legally permitted.',
          'Short-term API rate-limit & security abuse protection logs on our edge server automatically expire and purge.',
          'Browser-saved convenience data (shopping bag, language choice, pincode lookup cache, latest booking receipt) stays solely on your own device and can be cleared in 1 tap below.',
        ],
      },
      {
        heading: '3. Who We Share Data With (Strict Need-Only Basis)',
        paragraphs: [
          'Mali India NEVER sells, rents, auctions, or trades your phone number, address, or photos to third-party telemarketers, data brokers, or ad networks. Information is shared strictly with essential service processors:',
        ],
        bullets: [
          'Courier & Logistics Partners (India Post / Pan-India parcel couriers): Recipient name, delivery address & phone number strictly to deliver your parcel.',
          'Cloud Infrastructure (Cloudflare Workers & D1 database): Encrypted transport and database hosting.',
          'Payments & Messaging You Initiate: UPI apps (PhonePe, GPay, Paytm, BHIM) and WhatsApp chats opened directly by you. Mali India never collects or stores UPI PINs, bank logins, card numbers, or CVV.',
        ],
      },
      {
        heading: '4. Cookies, Pixels & Essential Browser Storage',
        paragraphs: [
          'maliindia.com currently runs ZERO third-party advertising pixels (no Meta Pixel, no ad-retargeting cookies, no third-party ad trackers).',
          'We use essential browser localStorage strictly to keep your shopping bag, chosen language (English/Hindi/Hinglish), pincode delivery quote, and latest consultation booking receipt working seamlessly without forcing logins. You can wipe all saved browser preferences anytime using the 1-click tool below.',
        ],
      },
      {
        heading: '5. Live Video Calls & Customer Media',
        paragraphs: [
          'Live video plant checkups are conducted for real-time plant diagnosis and are never recorded or published without your separate written permission.',
        ],
      },
      {
        heading: '6. Children’s Privacy (Under 18 Years)',
        paragraphs: [
          'Mali India’s store checkout, plant clinic bookings, and forms are intended for individuals aged 18 years and older. Visitors under 18 may place orders or submit personal details only with verifiable parent or legal guardian supervision and consent. If we learn personal data of a minor was submitted without parental consent, contact our Grievance Officer and it will be erased promptly.',
        ],
      },
      {
        heading: '7. Data Security & Breach Notification Commitment',
        paragraphs: [
          'All traffic on maliindia.com is enforced over HTTPS/TLS encryption with strict Content Security Policy (CSP), HSTS headers, sanitized server inputs, and authenticated access controls.',
          'In the unlikely event of a personal data breach, Mali India will promptly notify affected users and the Data Protection Board of India in accordance with Section 8(6) of the Digital Personal Data Protection Act, 2023 and applicable rules.',
        ],
      },
      {
        heading: '8. Your DPDP Rights: Withdraw Consent, Correct or Delete Data',
        paragraphs: [
          `Withdrawing consent is as simple as giving it. Under India’s DPDP Act, you have the right to access a summary of your data, request correction/updating, withdraw consent for communications/processing, or request complete deletion of your contact/booking/order records anytime by emailing ${BUSINESS_INFO.email} or messaging ${BUSINESS_INFO.phoneDisplay} (Attn: Grievance Officer — ${BUSINESS_INFO.grievanceOfficer}).`,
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
        heading: '1. Eligibility (18+ Years) & Accurate Information',
        paragraphs: [
          'By placing an order, booking a ₹99 consultation, or submitting an enquiry on maliindia.com, you confirm that you are at least 18 years old (or transacting under parent/guardian supervision and consent) and that the name, mobile number, and delivery address provided are accurate.',
        ],
      },
      {
        heading: '2. Scope of Services & Pricing in INR (₹)',
        paragraphs: [
          'All consultancy fees (including the ₹99 Live Video Garden Checkup) and organic store product prices listed on Mali India are stated transparently in Indian Rupees (INR / ₹) inclusive of GST where applicable. Delivery charges vary fairly by destination State/City and parcel weight starting ₹39, and become ₹0 FREE All-India on orders of ₹699 or above—displayed transparently prior to checkout. See our Refund, Cancellation & Shipping Policy (/refund-shipping) for complete dispatch & replacement rules.',
        ],
      },
      {
        heading: '3. Botanical Advisory & Realistic Expectations',
        paragraphs: [
          'Plant recovery depends on local sunlight, ambient humidity, water quality, pot drainage, and timely execution of recommended organic practices. Mali India provides evidence-based organic horticultural guidance and authentic inputs, without making unrealistic overnight revival guarantees on severely rotted root systems.',
        ],
      },
      {
        heading: '4. Service Availability & Pincode Rules',
        paragraphs: [
          'Select large heavy pots, glass bowl arrangements (such as our 3-Tier Lucky Bamboo Bowl), and Indore home gardener visits are fulfilled exclusively within eligible Indore pincodes (452xxx). Hardy nursery plants in breathable Coco-Plug packs (including Holy Basil, Curry Leaf, Jasmine, Money Plant, Aloe Vera, etc.), Organic Compost, and Coco Peat ship across serviceable Indian pincodes.',
        ],
      },
      {
        heading: '5. Governing Law, Grievance Desk & Jurisdiction',
        paragraphs: [
          `Operated by ${BUSINESS_INFO.legalOperator} from ${BUSINESS_INFO.address}. Customer grievances may be directed to ${BUSINESS_INFO.grievanceOfficer} at ${BUSINESS_INFO.email} or ${BUSINESS_INFO.phoneDisplay}. These Terms & Conditions are governed by the laws of India, subject to the exclusive jurisdiction of the competent courts in Indore, Madhya Pradesh, India.`,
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
