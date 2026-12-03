import type { FaqItem, Testimonial } from '../types';

export const INDORE_SERVICE_AREAS = [
  'Vijay Nagar',
  'Palasia (New & Old)',
  'Saket Nagar',
  'AB Road & Bypass Township',
  'Scheme 78 & Mahalaxmi Nagar',
  'Bicholi Mardana & Kanadia Road',
  'Bhawarkua / LIG / Geeta Bhawan',
  'Other Indore Area (452xxx)',
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya Joshi',
    location: 'Vijay Nagar, Indore',
    serviceUsed: 'Indore Home Gardener • 15-Day Care',
    quote:
      'Our terrace roses and curry leaf plant were struggling every monsoon. Mali India switched our soil completely to pure vermicompost and neem cake—within three weeks new red shoots and buds came back naturally.',
  },
  {
    id: 't2',
    name: 'Rohan Deshmukh',
    location: 'Kothrud, Pune',
    serviceUsed: '₹99 Live Video Checkup',
    quote:
      'In a 15-minute video call they spotted hard-water salt buildup on my Lucky Bamboo and overwatering in my Monstera pot. Simple home steps saved ₹3,000 worth of indoor plants without buying fancy chemical sprays.',
  },
  {
    id: 't3',
    name: 'Meera & Vivek Kulkarni',
    location: 'Indiranagar, Bengaluru',
    serviceUsed: 'Microgreens Kit + Heirloom Seeds',
    quote:
      'The Balcony Microgreens Kit had clear 7-day instructions and untreated fenugreek and mustard seeds that sprouted evenly on Day 2. Clean packaging and zero odour.',
  },
  {
    id: 't4',
    name: 'Priya Patidar',
    location: 'Saket Nagar, Indore',
    serviceUsed: '₹99 Checkup + Neem Oil & Booster',
    quote:
      'My hibiscus had stubborn white mealybugs for months. Cold-pressed neem oil at dusk plus the 15-day Hibiscus booster completely cleared them and brought back bright blooms.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What happens during the ₹99 Live Video Garden Checkup?',
    answer:
      'You get a focused 15-minute 1-on-1 video session via WhatsApp Video or Google Meet with a Mali India plant specialist. You walk us through your balcony, indoor pots, or terrace plants on camera; we diagnose soil moisture, drainage, pests, and light exposure live, then send a written chemical-free care & watering schedule on WhatsApp.',
  },
  {
    id: 'faq-2',
    question: 'Do you guarantee 100% chemical-free products and remedies?',
    answer:
      'Yes. Everything we recommend and sell—from Pure Vermicompost & Neem Cake to Cold-Pressed Neem Oil and Heirloom Vegetable Seeds—is completely free of synthetic urea, DAP, NPK salts, and chemical pesticides, making them safe around children, pets, and kitchen edibles.',
  },
  {
    id: 'faq-3',
    question: 'Which areas in Indore do you cover for the 15-Day Home Gardener service?',
    answer:
      'Our trained gardening team currently serves Vijay Nagar, Palasia, Saket Nagar, Mahalaxmi Nagar, Scheme 78, Bicholi Mardana, Kanadia Road, Bypass townships, and surrounding 452xxx neighbourhoods in Indore.',
  },
  {
    id: 'faq-4',
    question: 'Do you deliver live Indian plants outside Indore?',
    answer:
      'Yes! Over 95+ hardy Indian plants (including Holy Basil, Curry Leaf, Jasmine, Butterfly Pea, Pothos, Snake Plant, Jade, and Aloe Vera) ship Pan-India in ventilated moisture-balanced Coco-Plug eco packs within 3–5 business days. Fragile glass-bowl specimens (like our 3-Tier Lucky Bamboo Bowl) and tall 8" grafted fruit tubs deliver exclusively via Same-Day / Next-Day hand delivery inside Indore (452xxx).',
  },
  {
    id: 'faq-5',
    question: 'What if I need to reschedule my ₹99 consultation slot?',
    answer:
      'You can reschedule your ₹99 Live Video Checkup once completely free of charge up to 4 hours before your scheduled time slot simply by messaging our team on WhatsApp (+91 7610232411) or emailing contact@maliindia.in.',
  },
  {
    id: 'faq-6',
    question: 'How does shipping & damaged plant replacement work?',
    answer:
      'Pan-India orders above ₹499 qualify for free shipping (₹59 flat packaging & shipping below ₹499). For Indore live-plant deliveries or transit damage on kits, please share a continuous, uncut unboxing video within 24 hours of delivery so we can arrange a free replacement or 5–7 business day refund to your original payment method.',
  },
];
