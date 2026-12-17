import type { AppRoute } from '../types';
import type { Language } from './LanguageContext';

export interface UiDictionary {
  topStripPrefix: string;
  topStripHighlight: string;
  topStripSuffix: string;
  nav: Partial<Record<AppRoute, string>>;
  mobileNav: {
    home: string;
    plants: string;
    clinic: string;
    shop: string;
    bag: string;
  };
  bookCheckupCta: string;
  browseAllPlantsBtn: string;
  indoreClinicLabel: string;
  langToggleLabel: string;
  langToggleAria: string;
  langOptions: { code: Language; short: string; label: string }[];
  productCard: {
    organic: string;
    care: string;
    addToBag: string;
  };
  home: {
    heroPill: string;
    heroTitleStart: string;
    heroTitleHighlight: string;
    heroSub: string;
    searchPlaceholder: string;
    findPlantsBtn: string;
    popularLabel: string;
    explorePlantsBtn: string;
    bookVideoBtn: string;
    trustMetrics: { value: string; label: string }[];
    khaadBadge: string;
    khaadTitle: string;
    khaadDesc: string;
    khaadPoints: string[];
    khaadBtn: string;
    consultBadge: string;
    consultTitle: string;
    consultDesc: string;
    consultGrid: { title: string; desc: string }[];
    consultBtn: string;
    collectionEyebrow: string;
    collectionTitle: string;
    viewAllPlants: string;
    varietiesSuffix: string;
    favoritesEyebrow: string;
    favoritesTitle: string;
    allPlantsBtn: string;
    shopKhaadBtn: string;
    hubClinicBadge: string;
    hubClinicTitle: string;
    hubClinicDesc: string;
    hubClinicBtn: string;
    hubIndoreBadge: string;
    hubIndoreTitle: string;
    hubIndoreDesc: string;
    hubIndoreBtn: string;
    hubGuidesBadge: string;
    hubGuidesTitle: string;
    hubGuidesDesc: string;
    hubGuidesBtn: string;
    testimonialsTitle: string;
    ourStoryLink: string;
    needHelpPick: string;
    bookLiveCheckupLink: string;
    heroShowcase: {
      specimenBadge: string;
      captionTitle: string;
      captionSub: string;
      pills: [string, string, string];
      inspectBtn: string;
      bookBtn: string;
    };
  };
  plantsPage: {
    badgeSuffix: string;
    title: string;
    subtitle: string;
    showingPrefix: string;
    ofWord: string;
    plantsWord: string;
    searchPlaceholder: string;
    filtersBtn: string;
    sortPopular: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    quickFind: string;
    sunlightLabel: string;
    allSunlight: string;
    benefitLabel: string;
    allBenefits: string;
    deliveryLabel: string;
    deliveryAll: string;
    deliveryPanIndia: string;
    deliveryIndore: string;
    resetAll: string;
    showingMatchesPrefix: string;
    matchingPlants: string;
    loadWord: string;
    morePlantsWord: string;
    showAll: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFiltersBtn: string;
  };
  shopPage: {
    badge: string;
    title: string;
    subtitle: string;
    browseAllBtn: string;
    guaranteeBar: string;
    liveBannerBtn: string;
  };
  clinicPage: {
    badge: string;
    title: string;
    subtitle: string;
    assessmentTag: string;
    rootCauseHeading: string;
    homeActionHeading: string;
    bookCta: string;
    prefillPrefix: string;
    prefillSuffix: string;
    recommendedHeading: string;
    organicBadge: string;
    dosageCareBtn: string;
    addToBagBtn: string;
    calendarEyebrow: string;
    calendarTitle: string;
  };
  seasons: { season: string; tips: string[] }[];
  consult: {
    badge: string;
    title: string;
    modalTitle: string;
    modalSub: string;
    description: string;
    inclusions: string[];
    step1: string;
    step2: string;
    step3: string;
    categories: string[];
    categoryLabels: Record<string, string>;
    timeSlots: Record<string, string>;
    nameLabel: string;
    namePlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    issueLabel: string;
    issuePlaceholder: string;
    errCategory: string;
    errNameCity: string;
    errPhone: string;
    feeNote: string;
    reviewBtn: string;
    summaryTag: string;
    summaryTitle: string;
    plantParentLabel: string;
    whatsappLabel: string;
    selectedSlotLabel: string;
    categoriesLabel: string;
    focusLabel: string;
    reserveBtn: string;
    confirmWaBtn: string;
    editSlotBtn: string;
    reservedPill: string;
    reservedTitle: string;
    refLabel: string;
    reservedBody: string;
    sendGetUpiBtn: string;
    bookAnotherBtn: string;
    backHomeBtn: string;
  };
  indore: {
    badge: string;
    title: string;
    desc: string;
    bullets: string[];
    areasTitle: string;
    formTitle: string;
    localityLabel: string;
    spaceLabel: string;
    spaces: Record<string, string>;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    errMsg: string;
    submitBtn: string;
    refPrefix: string;
    successTitle: string;
    successDescPrefix: string;
    successDescSuffix: string;
    confirmWaBtn: string;
    anotherBtn: string;
  };
  guides: {
    badge: string;
    title: string;
    watchReels: string;
    fieldTip: string;
    addWord: string;
    bookCheckup: string;
    faqTitle: string;
  };
  legal: {
    sendMsgTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    reachLabel: string;
    reachPlaceholder: string;
    topicLabel: string;
    topics: string[];
    msgLabel: string;
    msgPlaceholder: string;
    errMsg: string;
    submitBtn: string;
    loggedPrefix: string;
    loggedNote: string;
    loggedHours: string;
    openWa: string;
    anotherMsg: string;
  };
  footer: {
    taglineCopy: string;
    exploreHeading: string;
    complianceHeading: string;
    deskHeading: string;
    whatsappDesk: string;
    rightsSuffix: string;
    bottomNote: string;
    siteLinks: Partial<Record<AppRoute, string>>;
    policyLinks: Partial<Record<AppRoute, string>>;
  };
  cart: {
    title: string;
    itemsSuffix: string;
    emptyFreeShip: string;
    unlockedFreeShip: string;
    addWord: string;
    moreForFree: string;
    emptyTitle: string;
    emptyDesc: string;
    browseBtn: string;
    subtotal: string;
    shipping: string;
    free: string;
    totalPayable: string;
    checkoutBtn: string;
  };
  checkout: {
    titleForm: string;
    titleDone: string;
    subForm: string;
    subDone: string;
    itemsInBag: string;
    subtotal: string;
    shippingWord: string;
    gstIncl: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    stateLabel: string;
    statePlaceholder: string;
    pinLabel: string;
    pinPlaceholder: string;
    indoreWarn: string;
    payModeLabel: string;
    payModes: readonly [string, string];
    courierNote: string;
    placeOrder: string;
    orderLogged: string;
    oneTapTitle: string;
    oneTapBody: string;
    deliveryAddress: string;
    itemsOrdered: string;
    sendWaPay: string;
    continueBtn: string;
    errName: string;
    errPhone: string;
    errAddr: string;
    errIndorePin: string;
  };
  productModal: {
    guarantee: string;
    gstIncl: string;
    idealPrefix: string;
    whatYouReceive: string;
    ingredientsHeading: string;
    addToBag: string;
    needHelp: string;
    bookOnlineSuffix: string;
    careGuideTitle: string;
    dosageChartTitle: string;
    colAspect: string;
    colPractice: string;
    colSchedule: string;
    pinTitle: string;
    pinPlaceholder: string;
    pinBtn: string;
  };
  toast: {
    addedPrefix: string;
    addedSuffix: string;
    viewCart: string;
  };
}

const LANG_OPTIONS: { code: Language; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'hi', short: 'हिं', label: 'हिंदी' },
  { code: 'hinglish', short: 'Hing', label: 'Hinglish' },
];

export const UI_TEXT: Record<Language, UiDictionary> = {
  en: {
    topStripPrefix: '100% Chemical-Free Nursery & Compost •',
    topStripHighlight: '175+ Indian Home Plants',
    topStripSuffix: '• Free Shipping Above ₹699 • Vijay Nagar, Indore',
    nav: {
      '/': 'Home',
      '/plants': '175+ Plants',
      '/shop': 'Organic Store',
      '/clinic': 'Plant Clinic',
      '/consult': 'Consult (₹99)',
      '/indore-care': 'Indore Home Care',
      '/guides': 'Care Guides',
      '/about': 'About',
    },
    mobileNav: {
      home: 'Home',
      plants: 'Plants',
      clinic: 'Clinic',
      shop: 'Store',
      bag: 'Bag',
    },
    bookCheckupCta: 'Book ₹99 Checkup',
    browseAllPlantsBtn: 'Browse 175+ Indian Plants',
    indoreClinicLabel: 'Indore Clinic:',
    langToggleLabel: 'English',
    langToggleAria: 'Select website language',
    langOptions: LANG_OPTIONS,
    productCard: {
      organic: 'Organic',
      care: 'Care',
      addToBag: 'Add to Bag',
    },
    home: {
      heroPill: 'Indore Courtyard Nursery • 175+ Indian Plants',
      heroTitleStart: 'Pure Indian Plants,',
      heroTitleHighlight: 'Organic Care.',
      heroSub:
        'From sacred Holy Basil & Curry Leaf to 175+ balcony and indoor plants, 100% pure zero-filler organic compost, and ₹99 1-on-1 live video plant diagnosis across India.',
      searchPlaceholder: 'Search 175+ plants (Holy Basil, Curry Leaf, Jasmine...)',
      findPlantsBtn: 'Find Plants',
      popularLabel: 'Popular:',
      explorePlantsBtn: 'Explore 175+ Indian Plants',
      bookVideoBtn: 'Book ₹99 Video Checkup',
      trustMetrics: [
        { value: '175+', label: 'Indian Home Plants' },
        { value: '100% Pure', label: 'Zero-Filler Organic Compost' },
        { value: '₹99 Online', label: 'Pan-India Plant Clinic' },
        { value: '72.7K+', label: 'Plant Parents Trust Us' },
      ],
      khaadBadge: 'Real Organic Compost • Zero-Filler Guarantee',
      khaadTitle: '100% Pure Organic Compost & Manures — Zero Waste Fillers',
      khaadDesc:
        'Commercial charcoal-dyed sawdust and urban waste compost silently burn delicate roots. Mali India crafts 100% pure, fine-sieved cow-dung vermicompost, cold-pressed neem cake, and steamed bone meal.',
      khaadPoints: [
        'Zero municipal waste, city sludge, or artificial black dye',
        'Zero synthetic urea, DAP, or chemical growth hormones',
        'Pan-India 3–5 day dispatch in moisture-sealed kraft pouches',
      ],
      khaadBtn: 'Shop Organic Compost & Fertilizers',
      consultBadge: 'All-India Online Consultation • Just ₹99',
      consultTitle: 'What to Do, What to Avoid, Why & How — Explained Live',
      consultDesc:
        'From anywhere in India, show your plants on a 15-minute 1-on-1 live video call at just ₹99 and get clear organic solutions tailored to your pots and local climate.',
      consultGrid: [
        { title: 'Why (Root Cause)', desc: 'Pinpoint water, soil, sunlight, or pest triggers' },
        { title: 'What to Do (Action)', desc: 'Exact organic compost, neem, and pruning steps' },
        { title: 'What to Avoid', desc: 'Common watering & soil mistakes that dry pots' },
        { title: 'How (Schedule)', desc: 'Written WhatsApp watering & feeding timetable' },
      ],
      consultBtn: 'Book ₹99 Online Consultation',
      collectionEyebrow: 'Curated For Every Home',
      collectionTitle: 'Browse by Courtyard Collection',
      viewAllPlants: 'View all 175+ plants',
      varietiesSuffix: 'varieties →',
      favoritesEyebrow: 'Most Loved Across India',
      favoritesTitle: 'Home Garden Favorites & Pure Compost',
      allPlantsBtn: 'All 175+ Plants',
      shopKhaadBtn: 'Organic Compost & Kits',
      hubClinicBadge: 'Interactive Plant Clinic',
      hubClinicTitle: 'What Is Your Plant Telling You?',
      hubClinicDesc:
        'Diagnose yellowing leaves, bud drop, mealybugs, or winter indoor stress with immediate home steps and ₹99 live specialist video calls.',
      hubClinicBtn: 'Open Plant Clinic',
      hubIndoreBadge: 'Indore Home Gardener Service',
      hubIndoreTitle: '15-Day Scheduled Care in Indore',
      hubIndoreDesc:
        'Hands-on pruning, soil aeration, pure vermicompost feeding & seasonal balcony setups across Vijay Nagar, Palasia, Saket & Bypass.',
      hubIndoreBtn: 'Explore Indore Service',
      hubGuidesBadge: 'Care Journal & Guides',
      hubGuidesTitle: 'Seasonal Botanical Protocols',
      hubGuidesDesc:
        'Step-by-step organic formulas for Lucky Bamboo, Heritage Roses, Holy Basil, Curry Leaf, and Washed Coco Peat potting mix.',
      hubGuidesBtn: 'Read Care Guides',
      testimonialsTitle: 'Trusted by Indian Plant Parents',
      ourStoryLink: 'Our Indore Story →',
      needHelpPick: 'Need help selecting the right balcony plants?',
      bookLiveCheckupLink: 'Book a ₹99 Live Checkup',
      heroShowcase: {
        specimenBadge: 'Signature 3-Tier Lucky Bamboo Bowl',
        captionTitle: 'Indoor Vastu & Clean-Water Centerpiece',
        captionSub: '19 healthy emerald stalks in ribbed glass bowl with river pebbles',
        pills: ['East / Desk Ideal', 'Bright Indirect Light', '1-Inch RO Water'],
        inspectBtn: 'Inspect Care & Price',
        bookBtn: '₹99 Care Help',
      },
    },
    plantsPage: {
      badgeSuffix: 'Authentic Indian Home Plants',
      title: 'Indian Home Nursery & Sacred Courtyard Plants',
      subtitle:
        'Filter by category, sunlight, or purpose. Hardy Coco-Plug plants ship Pan-India; heavy courtyard pots and glass bowls deliver Same-Day in Indore.',
      showingPrefix: 'Showing',
      ofWord: 'of',
      plantsWord: 'plants',
      searchPlaceholder: 'Search Holy Basil, Curry Leaf, Jasmine, Rose, Indoor, Vastu...',
      filtersBtn: 'Filters',
      sortPopular: 'Sort: Popular',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      quickFind: 'Quick Find:',
      sunlightLabel: 'Sunlight Condition',
      allSunlight: 'All Sunlight Types',
      benefitLabel: 'Benefit / Purpose',
      allBenefits: 'All Benefits (Vastu, Herbal...)',
      deliveryLabel: 'Delivery Availability',
      deliveryAll: 'All Plants (Pan-India + Indore)',
      deliveryPanIndia: 'Pan-India Coco-Plug Shipping',
      deliveryIndore: 'Indore Same-Day Large Pots / Bowls',
      resetAll: 'Reset All',
      showingMatchesPrefix: 'Showing',
      matchingPlants: 'matching Indian plants',
      loadWord: 'Load',
      morePlantsWord: 'More Plants',
      showAll: 'Show All',
      emptyTitle: 'No plants matched those exact filters',
      emptyDesc:
        'Try searching a broader term like “Basil”, “Neem”, or clear active sunlight and tag filters.',
      resetFiltersBtn: 'Reset Search & Filters',
    },
    shopPage: {
      badge: '100% Organic Botanical Store',
      title: 'Pure Organic Compost, Neem Oil & Coco Peat Store',
      subtitle:
        'Small-batch organic nutrition crafted for potted gardens and kitchen balconies. Complimentary Pan-India courier above ₹699.',
      browseAllBtn: 'Browse All 175+ Live Plants',
      guaranteeBar:
        '100% Pure Organic Compost (Zero Waste Fillers / Zero Synthetic Urea) • Dispatched within 24–48 hrs across India',
      liveBannerBtn: 'Viewing 4 featured — See all 175+ Live Plants →',
    },
    clinicPage: {
      badge: 'Mali India Interactive Plant Clinic',
      title: 'What Is Your Plant Telling You?',
      subtitle:
        'Select your plant symptom below for an evidence-based organic root-cause analysis, safe home remedies, and instant ₹99 live video checkup booking.',
      assessmentTag: 'Organic Clinic Assessment',
      rootCauseHeading: 'Likely Root Cause',
      homeActionHeading: 'Immediate Chemical-Free Home Action',
      bookCta: 'Book ₹99 Live Video Diagnosis',
      prefillPrefix: 'Pre-fills',
      prefillSuffix: 'on your booking form',
      recommendedHeading: 'Clinic Recommended Solution',
      organicBadge: '100% Organic',
      dosageCareBtn: 'Dosage & Care',
      addToBagBtn: 'Add to Bag',
      calendarEyebrow: 'Indian Climate Calendar',
      calendarTitle: 'Seasonal Care Across Summer, Monsoon & Winter',
    },
    seasons: [
      {
        season: 'Summer Heat (Mar–Jun)',
        tips: [
          'Shift Holy Basil, Pothos & Ferns under 50% shade net or morning-only sun',
          'Mulch container tops with dry leaves or coco peat to protect surface roots from heat',
          'Water early 6–8 AM or after 6 PM; never wet foliage under harsh noon glare',
        ],
      },
      {
        season: 'Monsoon Humidity (Jul–Sep)',
        tips: [
          'Clear pot drainage holes promptly and remove water-trapping saucers outdoors',
          'Mix a spoon of pure neem cake into topsoil every 20 days to prevent fungal root rot',
          'Ideal humid window for softwood pruning of Jasmine, Hibiscus & Curry Leaf',
        ],
      },
      {
        season: 'Winter Chill (Nov–Feb)',
        tips: [
          'Cut indoor watering by 40%—always feel top 2 inches of soil before watering',
          'Shield outdoor Holy Basil with breathable muslin cloth during chilly nights',
          'Feed Roses, Chrysanthemums & winter annuals with diluted Sarso Khali & vermicompost',
        ],
      },
    ],
    consult: {
      badge: 'Pan-India Video Clinic',
      title: 'Live Video Garden Checkup',
      modalTitle: '₹99 Live Video Garden Checkup',
      modalSub: '15-minute 1-on-1 visual diagnosis (Why, What to Do, What to Avoid & How) • Pan-India',
      description:
        'From any city in India, book a 1-on-1 live video consultation at ₹99. Our specialist evaluates your real plants on camera and explains the exact organic fix — What to Do, What to Avoid, Why it happens & How to schedule care.',
      inclusions: [
        '15-min live camera diagnosis: pinpointing why leaves yellow or buds drop',
        'Do’s & Don’ts checklist: exact organic compost, neem oil & soil ratios',
        'Personal schedule: written seasonal watering, sunlight & pruning chart via WhatsApp',
        'Free 1-time slot rescheduling up to 4 hours prior to appointment',
      ],
      step1: '1. Select Plant Categories',
      step2: '2. Select Date',
      step3: '3. Time Slot (IST)',
      categories: ['Indoor', 'Flowering', 'Fruit Trees', 'Vegetables', 'Sacred / Vastu'],
      categoryLabels: {
        Indoor: 'Indoor Plants',
        Flowering: 'Flowering Plants',
        'Fruit Trees': 'Fruit Plants',
        Vegetables: 'Kitchen Vegetables',
        'Sacred / Vastu': 'Tulsi & Vastu Plants',
      },
      timeSlots: {
        'Morning 9–11 AM': 'Morning 9–11 AM',
        'Afternoon 3–5 PM': 'Afternoon 3–5 PM',
        'Evening 6–8 PM': 'Evening 6–8 PM',
      },
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g., Aarav Sharma',
      cityLabel: 'City *',
      cityPlaceholder: 'Indore / Mumbai / Jaipur',
      phoneLabel: 'WhatsApp Number *',
      phonePlaceholder: '10-digit mobile number',
      issueLabel: 'Plant Symptoms / Questions (Optional)',
      issuePlaceholder: 'e.g., Holy Basil drying out, Curry Leaf white pests, or balcony planning',
      errCategory: 'Please select at least one plant category.',
      errNameCity: 'Please enter your name and city.',
      errPhone: 'Please enter a valid 10-digit WhatsApp number.',
      feeNote: 'Consultation fee ₹99 only • Free reschedule up to 4 hrs prior',
      reviewBtn: 'Review ₹99 Slot',
      summaryTag: 'Appointment Summary',
      summaryTitle: '15-Min Live Video Diagnosis',
      plantParentLabel: 'Resident',
      whatsappLabel: 'WhatsApp Number',
      selectedSlotLabel: 'Selected Slot',
      categoriesLabel: 'Categories',
      focusLabel: 'Diagnosis Focus',
      reserveBtn: 'Reserve ₹99 Slot & Request UPI Link',
      confirmWaBtn: 'Confirm Directly on WhatsApp',
      editSlotBtn: 'Edit slot or details',
      reservedPill: 'Slot Request Reserved • Fee ₹99',
      reservedTitle: 'Send Slot on WhatsApp to Receive ₹99 UPI Link',
      refLabel: 'Reference ID:',
      reservedBody:
        'Tap below to message our Indore Plant Clinic on WhatsApp (+91 7610232411) to receive your ₹99 UPI link. On the call we cover What to Do, What to Avoid, Why & How step-by-step.',
      sendGetUpiBtn: 'Send Booking & Get ₹99 UPI Link',
      bookAnotherBtn: 'Book Another Slot',
      backHomeBtn: 'Back to Mali India',
    },
    indore: {
      badge: 'Indore Exclusive • 15-Day Recurring Visits',
      title: 'Indore Home Gardener Service',
      desc: 'Trusted by 200+ homes across Indore. Our trained botanical specialists visit twice monthly so your balconies, kitchen gardens, and lawns flourish organically.',
      bullets: [
        'Scheduled bi-monthly visits (every 15 days) with consistent specialist care',
        'Gentle soil aeration, deadheading & precision 45° pruning',
        'Pure Vermicompost + Neem Cake nutrition & sunset organic pest protection',
        'Seasonal vegetables, Holy Basil, Curry Leaf & ornamental pot maintenance',
      ],
      areasTitle: 'Covered Indore Neighbourhoods (452xxx)',
      formTitle: 'Request an Indore Home Visit',
      localityLabel: 'Select Your Indore Locality',
      spaceLabel: 'Garden Space Size',
      spaces: { Balcony: 'Balcony', Terrace: 'Terrace', Lawn: 'Lawn' },
      nameLabel: 'Resident Name *',
      namePlaceholder: 'Your full name',
      phoneLabel: 'WhatsApp / Phone *',
      phonePlaceholder: '10-digit Indore mobile',
      notesLabel: 'Approximate Pot Count / Goals (Optional)',
      notesPlaceholder: 'e.g., 30 terrace pots, looking for 15-day organic maintenance',
      errMsg: 'Please enter your name and valid 10-digit Indore mobile number.',
      submitBtn: 'Submit Indore Visit Request',
      refPrefix: 'Request Reference:',
      successTitle: 'Indore Home Visit Request Ready',
      successDescPrefix: 'Tap below to confirm your',
      successDescSuffix: 'visit window on WhatsApp (+91 7610232411).',
      confirmWaBtn: 'Confirm on WhatsApp',
      anotherBtn: 'Submit Another Request',
    },
    guides: {
      badge: 'Care Journal & Protocols',
      title: 'Practical Indian Home Gardening Guides',
      watchReels: 'Watch Reels on',
      fieldTip: 'Clinic Field Tip:',
      addWord: 'Add',
      bookCheckup: 'Book ₹99 Live Checkup',
      faqTitle: 'Frequently Asked Questions',
    },
    legal: {
      sendMsgTitle: 'Send a Direct Message to Our Indore Desk',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Full name',
      reachLabel: 'Phone or Email *',
      reachPlaceholder: '+91 mobile or email',
      topicLabel: 'Topic',
      topics: [
        '₹99 Consultation / Plant Clinic',
        '175+ Live Plants Order Enquiry',
        'Indore Home Gardener Service',
        'Slot Reschedule / Order Care Support',
      ],
      msgLabel: 'Message *',
      msgPlaceholder: 'Order ID, plant question, or Indore locality...',
      errMsg: 'Please enter your name, phone/email, and enquiry message.',
      submitBtn: 'Submit Enquiry',
      loggedPrefix: 'Enquiry Logged',
      loggedNote: 'Thank you,',
      loggedHours: 'Our Indore desk responds during',
      openWa: 'Open in WhatsApp',
      anotherMsg: 'Send Another Message',
    },
    footer: {
      taglineCopy:
        'Indore’s 100% organic gardening consultancy, digital Plant Clinic, and nursery of 175+ Indian home plants. Pure soil stewardship with zero synthetic chemicals.',
      exploreHeading: 'Explore Pages',
      complianceHeading: 'Compliance Pages',
      deskHeading: 'Indore Plant Clinic Desk',
      whatsappDesk: 'WhatsApp Desk',
      rightsSuffix: 'Indore, Madhya Pradesh, India.',
      bottomNote: 'All prices in INR (₹) • Transparent UPI & Payment Links Ready',
      siteLinks: {
        '/': 'Home Courtyard',
        '/plants': '175+ Indian Plants Nursery',
        '/shop': 'Organic Compost, Khaad & Coco Peat',
        '/clinic': 'Interactive Plant Clinic',
        '/consult': 'Book ₹99 Video Checkup',
        '/indore-care': 'Indore Home Gardener Service',
        '/guides': 'Care Journal & FAQs',
        '/track': 'Track Your Order',
      },
      policyLinks: {
        '/about': 'About Us',
        '/contact': 'Contact Us',
        '/privacy': 'Privacy Policy',
        '/terms': 'Terms & Conditions',
        '/refund-shipping': 'Refund, Cancellation & Shipping Policy',
      },
    },
    cart: {
      title: 'Your Botanical Bag',
      itemsSuffix: 'item(s) • 100% Organic',
      emptyFreeShip: 'Free Pan-India shipping on orders above ₹699',
      unlockedFreeShip: 'Unlocked: Free Pan-India Shipping!',
      addWord: 'Add',
      moreForFree: 'more for Free Shipping (above ₹699)',
      emptyTitle: 'Your Botanical Bag Is Empty',
      emptyDesc:
        'Explore our 175+ Indian home plants, pure vermicompost, neem & sarso khali, cold-pressed neem oil, and coco peat.',
      browseBtn: 'Browse 175+ Plants & Store',
      subtotal: 'Subtotal (GST inclusive)',
      shipping: 'Eco Packaging & Shipping',
      free: 'FREE',
      totalPayable: 'Total Payable',
      checkoutBtn: 'Proceed to Checkout',
    },
    checkout: {
      titleForm: 'Secure Organic Store Checkout',
      titleDone: 'Order Logged',
      subForm: 'Transparent INR (₹) pricing • Dispatched from Vijay Nagar, Indore',
      subDone: 'Thank you for choosing chemical-free gardening with Mali India',
      itemsInBag: 'Item(s) in Bag',
      subtotal: 'Subtotal',
      shippingWord: 'Shipping',
      gstIncl: '(GST incl.)',
      nameLabel: 'Full Name *',
      namePlaceholder: 'Receiver full name',
      phoneLabel: 'Mobile / WhatsApp Number *',
      phonePlaceholder: '10-digit Indian number',
      addressLabel: 'Flat / House No., Building & Street Address *',
      addressPlaceholder: 'House / Flat no., Society, Landmark',
      cityLabel: 'City *',
      cityPlaceholder: 'e.g., Indore',
      stateLabel: 'State *',
      statePlaceholder: 'e.g., Madhya Pradesh',
      pinLabel: '6-Digit Pincode *',
      pinPlaceholder: 'e.g., 452010',
      indoreWarn: 'Indore-exclusive pots and glass bowls require an Indore (452xxx) pincode.',
      payModeLabel: 'Select Payment Mode',
      payModes: ['Pay via UPI QR / PhonePe / GPay', 'Confirm Order on WhatsApp'],
      courierNote: '3–5 day Pan-India courier • All sales final (No returns/exchanges)',
      placeOrder: 'Place Order',
      orderLogged: 'Order Logged',
      oneTapTitle: 'One Tap Left: Send Order & Screenshot on WhatsApp',
      oneTapBody:
        'Pay via QR / UPI ID above and tap below to send your pre-filled order summary & payment screenshot on WhatsApp.',
      deliveryAddress: 'Delivery Address',
      itemsOrdered: 'Items Ordered',
      sendWaPay: 'Send Order & Screenshot on WhatsApp',
      continueBtn: 'Continue Exploring',
      errName: 'Please enter your full name.',
      errPhone: 'Please enter a valid 10-digit mobile / WhatsApp number.',
      errAddr: 'Please complete your street address, city, and state.',
      errIndorePin:
        'Your bag contains an Indore-exclusive specimen (Glass Bowl or Heavy 8" Pot), delivered within Indore (452xxx). Hardy Coco-Plug plants, Organic Compost, Khaad & Coco Peat ship Pan-India.',
    },
    productModal: {
      guarantee: '100% Chemical-Free Guarantee',
      gstIncl: '(GST incl.)',
      idealPrefix: 'Ideal:',
      whatYouReceive: 'What You Receive',
      ingredientsHeading: 'Pure Ingredients & Contents',
      addToBag: 'Add to Bag',
      needHelp: 'Need help with',
      bookOnlineSuffix: '? Book ₹99 Online Checkup →',
      careGuideTitle: 'Care & Organic Feeding Guide',
      dosageChartTitle: '“How & When to Use” Dosage Chart',
      colAspect: 'Aspect / Pot Size',
      colPractice: 'Recommended Practice',
      colSchedule: 'Schedule',
      pinTitle: 'Check Indian Pincode Delivery Timeline',
      pinPlaceholder: 'Enter 6-digit pincode (e.g. 452010 or 411038)',
      pinBtn: 'Check Delivery',
    },
    toast: {
      addedPrefix: 'Added',
      addedSuffix: 'to bag',
      viewCart: 'View Cart',
    },
  },
  hi: {
    topStripPrefix: '100% रसायन-मुक्त नर्सरी व खाद •',
    topStripHighlight: '175+ भारतीय पौधे',
    topStripSuffix: '• ₹699 से ऊपर मुफ्त शिपिंग • विजय नगर, इंदौर',
    nav: {
      '/': 'होम',
      '/plants': '175+ पौधे',
      '/shop': 'जैविक स्टोर',
      '/clinic': 'प्लांट क्लिनिक',
      '/consult': 'परामर्श (₹99)',
      '/indore-care': 'इंदौर माली',
      '/guides': 'देखभाल गाइड',
      '/about': 'हमारे बारे में',
    },
    mobileNav: {
      home: 'होम',
      plants: 'पौधे',
      clinic: 'क्लिनिक',
      shop: 'स्टोर',
      bag: 'बैग',
    },
    bookCheckupCta: '₹99 जांच बुक करें',
    browseAllPlantsBtn: '175+ भारतीय पौधे देखें',
    indoreClinicLabel: 'इंदौर क्लिनिक:',
    langToggleLabel: 'हिंदी',
    langToggleAria: 'वेबसाइट की भाषा चुनें',
    langOptions: LANG_OPTIONS,
    productCard: {
      organic: 'जैविक',
      care: 'देखभाल',
      addToBag: 'बैग में जोड़ें',
    },
    home: {
      heroPill: 'इंदौर की आंगन नर्सरी • 175+ भारतीय पौधे',
      heroTitleStart: 'शुद्ध भारतीय पौधे,',
      heroTitleHighlight: 'जैविक देखभाल।',
      heroSub:
        'पवित्र रामा तुलसी व मीठी नीम से लेकर 175+ बालकनी व आंगन के पौधे, 100% असली बिना-कचरा खाद, और पूरे भारत में सिर्फ ₹99 में 1-ऑन-1 लाइव वीडियो जांच।',
      searchPlaceholder: '175+ पौधे खोजें (तुलसी, कड़ी पत्ता, मोगरा...)',
      findPlantsBtn: 'पौधे खोजें',
      popularLabel: 'प्रमुख:',
      explorePlantsBtn: '175+ भारतीय पौधे देखें',
      bookVideoBtn: '₹99 वीडियो जांच बुक करें',
      trustMetrics: [
        { value: '175+', label: 'भारतीय घरेलू पौधे' },
        { value: '100% असली', label: 'बिना-कचरा शुद्ध खाद' },
        { value: '₹99 ऑनलाइन', label: 'पैन-इंडिया प्लांट क्लिनिक' },
        { value: '72.7K+', label: 'पौधा-प्रेमियों का भरोसा' },
      ],
      khaadBadge: 'असली जैविक खाद • शून्य कचरा गारंटी',
      khaadTitle: 'असली खाद, कोई कचरा या नकली मिलावट नहीं',
      khaadDesc:
        'बाजार में मिलने वाली सस्ती काली रंगी बुरादा या म्युनिसिपल कचरे की खाद पौधों की जड़ें जला देती है। माली इंडिया देता है 100% शुद्ध, छना हुआ केंचुआ वर्मीकम्पोस्ट, कोल्ड-प्रेस्ड नीम खली व असली बोन मील।',
      khaadPoints: [
        'कोई म्युनिसिपल कचरा या कोयला-रंग मिलावट नहीं',
        'शून्य रासायनिक यूरिया, डीएपी या सिंथेटिक हार्मोन',
        'पूरे भारत में 3–5 दिन में नमी-सील्ड क्राफ्ट पैक डिलीवरी',
      ],
      khaadBtn: 'असली जैविक खाद व उर्वरक देखें',
      consultBadge: 'ऑल-इंडिया ऑनलाइन परामर्श • मात्र ₹99',
      consultTitle: 'क्या करें, क्या न करें, क्यों और कैसे — सब लाइव समझें',
      consultDesc:
        'भारत के किसी भी शहर से सिर्फ ₹99 में 15 मिनट की 1-ऑन-1 लाइव वीडियो कॉल पर अपने हर पौधे की समस्या दिखाएं और सटीक जैविक समाधान पाएं।',
      consultGrid: [
        { title: 'क्यों (मूल कारण)', desc: 'पानी, मिट्टी, धूप या कीड़ों की असली वजह' },
        { title: 'क्या करें (सही कदम)', desc: 'सटीक जैविक खाद, नीम व प्रूनिंग उपाय' },
        { title: 'क्या न करें (सावधानी)', desc: 'वे गलतियां जो पौधे को सुखा देती हैं' },
        { title: 'कैसे (शेड्यूल)', desc: 'व्हाट्सएप पर लिखित पानी व खाद चार्ट' },
      ],
      consultBtn: '₹99 ऑनलाइन परामर्श बुक करें',
      collectionEyebrow: 'भारतीय घरों के लिए विशेष चयन',
      collectionTitle: 'भारतीय आंगन कलेक्शन के अनुसार चुनें',
      viewAllPlants: 'सभी 175+ पौधे देखें',
      varietiesSuffix: 'किस्में →',
      favoritesEyebrow: 'पूरे भारत में सबसे लोकप्रिय',
      favoritesTitle: 'पसंदीदा घरेलू पौधे व असली जैविक खाद',
      allPlantsBtn: 'सभी 175+ पौधे',
      shopKhaadBtn: 'जैविक खाद व किट',
      hubClinicBadge: 'प्लांट क्लिनिक जांच',
      hubClinicTitle: 'आपका पौधा क्या बता रहा है?',
      hubClinicDesc:
        'पीली पत्तियों, कली गिरने, मिलीबग या सर्दी के तनाव का तुरंत घरेलू जैविक समाधान व ₹99 लाइव विशेषज्ञ कॉल पाएं।',
      hubClinicBtn: 'प्लांट क्लिनिक खोलें',
      hubIndoreBadge: 'इंदौर होम माली',
      hubIndoreTitle: 'इंदौर में 15-दिवसीय नियमित देखभाल',
      hubIndoreDesc:
        'विजय नगर, पलासिया, साकेत व बायपास क्षेत्रों में प्रूनिंग, गुड़ाई, जैविक खाद व किचन गार्डन सेटअप सेवा।',
      hubIndoreBtn: 'इंदौर सेवा देखें',
      hubGuidesBadge: 'देखभाल जर्नल व गाइड',
      hubGuidesTitle: 'मौसमी भारतीय देखभाल नियम',
      hubGuidesDesc:
        'लकी बैंबू, देसी गुलाब, तुलसी, कड़ी पत्ता और धुले कोकोपीट से मिट्टी बनाने के आसान जैविक तरीके।',
      hubGuidesBtn: 'देखभाल गाइड पढ़ें',
      testimonialsTitle: 'भारतीय पौधा-प्रेमियों का भरोसा',
      ourStoryLink: 'हमारी इंदौर कहानी →',
      needHelpPick: 'बालकनी के लिए सही पौधे चुनने में मदद चाहिए?',
      bookLiveCheckupLink: '₹99 लाइव जांच बुक करें',
      heroShowcase: {
        specimenBadge: 'सिग्नेचर 3-लेयर लकी बैंबू बाउल',
        captionTitle: 'इनडोर वास्तु व ताज़ा हरियाली सेंटरपीस',
        captionSub: 'नदी कंकड़ व आरओ पानी के साथ 19 स्वस्थ हरे डंठलों वाला कांच बाउल',
        pills: ['पूर्व / स्टडी डेस्क उपयुक्त', 'छनी हुई रोशनी', '1-इंच आरओ पानी नियम'],
        inspectBtn: 'देखभाल व कीमत देखें',
        bookBtn: '₹99 सहायता',
      },
    },
    plantsPage: {
      badgeSuffix: 'प्रमाणित भारतीय घरेलू पौधे',
      title: 'भारतीय गृह नर्सरी व पवित्र आंगन पौधे',
      subtitle:
        'हिंदी या अंग्रेज़ी नाम से खोजें (तुलसी, मीठी नीम, कड़ी पत्ता, पारिजात, मोगरा)। मजबूत कोको-प्लग पौधे पूरे भारत में जाते हैं; बड़े व कांच बाउल पौधे इंदौर में सेम-डे डिलीवर होते हैं।',
      showingPrefix: 'दिख रहे हैं',
      ofWord: 'में से',
      plantsWord: 'पौधे',
      searchPlaceholder: 'खोजें: तुलसी, मीठी नीम, अपराजिता, गुलाब, इनडोर, वास्तु...',
      filtersBtn: 'फ़िल्टर',
      sortPopular: 'क्रम: लोकप्रिय',
      sortPriceAsc: 'कीमत: कम से अधिक',
      sortPriceDesc: 'कीमत: अधिक से कम',
      quickFind: 'त्वरित खोज:',
      sunlightLabel: 'धूप की आवश्यकता',
      allSunlight: 'सभी धूप प्रकार',
      benefitLabel: 'लाभ / उपयोग',
      allBenefits: 'सभी लाभ (वास्तु, औषधीय...)',
      deliveryLabel: 'डिलीवरी उपलब्धता',
      deliveryAll: 'सभी पौधे (पैन-इंडिया + इंदौर)',
      deliveryPanIndia: 'पैन-इंडिया कोको-प्लग शिपिंग',
      deliveryIndore: 'इंदौर सेम-डे बड़े गमले / बाउल',
      resetAll: 'रीसेट करें',
      showingMatchesPrefix: 'दिख रहे हैं',
      matchingPlants: 'भारतीय पौधे',
      loadWord: 'और',
      morePlantsWord: 'पौधे देखें',
      showAll: 'सभी दिखाएं',
      emptyTitle: 'इन फ़िल्टरों से कोई पौधा नहीं मिला',
      emptyDesc:
        'कृपया “Tulsi”, “Neem” जैसा सामान्य शब्द खोजें या सक्रिय धूप/टैग फ़िल्टर हटाएं।',
      resetFiltersBtn: 'खोज व फ़िल्टर रीसेट करें',
    },
    shopPage: {
      badge: '100% जैविक औषधालय स्टोर',
      title: 'असली जैविक खाद, नीम तेल व कोकोपीट स्टोर',
      subtitle:
        'भारतीय गमलों व किचन गार्डन के लिए छोटे बैच में तैयार शुद्ध जैविक पोषण। ₹699 से ऊपर मुफ्त पैन-इंडिया डिलीवरी।',
      browseAllBtn: 'सभी 175+ जीवित भारतीय पौधे देखें',
      guaranteeBar:
        '100% असली जैविक खाद (शून्य कचरा / शून्य यूरिया मिलावट) • 24–48 घंटे में पैन-इंडिया डिस्पैच (₹699 से ऊपर शिपिंग मुफ्त)',
      liveBannerBtn: '4 प्रमुख पौधे दिख रहे हैं — सभी 175+ पौधे देखें →',
    },
    clinicPage: {
      badge: 'माली इंडिया इंटरैक्टिव प्लांट क्लिनिक',
      title: 'आपका पौधा क्या बता रहा है?',
      subtitle:
        'नीचे अपने पौधे के लक्षण पर टैप करें—तुरंत वैज्ञानिक जैविक कारण, घरेलू रसायन-मुक्त उपाय और ₹99 लाइव वीडियो जांच बुक करने का विकल्प पाएं।',
      assessmentTag: 'जैविक क्लिनिक जांच',
      rootCauseHeading: 'संभावित मूल कारण (क्यों हो रहा है)',
      homeActionHeading: 'तुरंत रसायन-मुक्त घरेलू उपाय (क्या करें)',
      bookCta: '₹99 लाइव वीडियो जांच बुक करें',
      prefillPrefix: 'आपके बुकिंग फॉर्म में',
      prefillSuffix: 'पहले से भर जाएगा',
      recommendedHeading: 'क्लिनिक द्वारा सुझाया उत्पाद',
      organicBadge: '100% जैविक',
      dosageCareBtn: 'मात्रा व देखभाल',
      addToBagBtn: 'बैग में जोड़ें',
      calendarEyebrow: 'भारतीय मौसम कैलेंडर',
      calendarTitle: 'गर्मी, बारिश और सर्दी में मौसमी देखभाल',
    },
    seasons: [
      {
        season: 'गर्मी (मार्च–जून)',
        tips: [
          'तुलसी, मनी प्लांट व फर्न को 50% ग्रीन शेड नेट या सिर्फ सुबह की धूप में रखें',
          'दोपहर की गर्मी से जड़ें बचाने के लिए गमले पर सूखी पत्तियों या कोकोपीट की मल्चिंग करें',
          'पानी सुबह 6–8 बजे या शाम 6 बजे के बाद दें; तेज धूप में पत्तियां न भिगोएं',
        ],
      },
      {
        season: 'बारिश (जुलाई–सितंबर)',
        tips: [
          'गमलों के नीचे के ड्रेनेज छेद खोलें और बाहर रखे गमलों के नीचे से प्लेट हटा दें',
          'जड़ फंगस रोकने हेतु हर 20 दिन में मिट्टी में 1 चम्मच शुद्ध नीम खली मिलाएं',
          'मोगरा, गुड़हल व कड़ी पत्ता की हल्की प्रूनिंग के लिए यह सबसे उत्तम समय है',
        ],
      },
      {
        season: 'सर्दी (नवंबर–फरवरी)',
        tips: [
          'इनडोर पानी 40% कम करें—ऊपरी 2 इंच मिट्टी सूखी लगने पर ही पानी दें',
          'कड़ाके की ठंड वाली रातों में बाहर की तुलसी पर हल्का सूती कपड़ा ढकें',
          'गुलाब, गुलदाउदी व पिटुनिया को हर 15 दिन में पतली सरसों खली व वर्मीकम्पोस्ट दें',
        ],
      },
    ],
    consult: {
      badge: 'पैन-इंडिया वीडियो क्लिनिक',
      title: 'लाइव वीडियो गार्डन चेकअप',
      modalTitle: '₹99 लाइव वीडियो गार्डन चेकअप',
      modalSub: '15 मिनट की 1-ऑन-1 लाइव जांच (क्या करें, क्या न करें, क्यों और कैसे) • पैन-इंडिया',
      description:
        'भारत के किसी भी कोने से ₹99 में 1-ऑन-1 लाइव वीडियो जांच बुक करें। हम आपके हर पौधे की समस्या का पूरा समाधान बताते हैं — क्या करें, क्या न करें, क्यों हो रहा है और कैसे ठीक करें।',
      inclusions: [
        '15 मिनट लाइव कैमरा जांच: पत्तियां पीली क्यों पड़ रही हैं या कलियां क्यों गिर रही हैं',
        'क्या करें व क्या न करें: सटीक जैविक खाद, नीम व मिट्टी की सावधानियां',
        'कैसे ठीक करें: व्हाट्सएप पर लिखित मौसमी पानी, धूप व छंटाई शेड्यूल',
        'कॉल से 4 घंटे पहले तक 1 बार बिल्कुल मुफ्त समय बदलने की सुविधा',
      ],
      step1: '1. पौधों की श्रेणी चुनें',
      step2: '2. तारीख चुनें',
      step3: '3. समय स्लॉट (IST)',
      categories: ['Indoor', 'Flowering', 'Fruit Trees', 'Vegetables', 'Sacred / Vastu'],
      categoryLabels: {
        Indoor: 'इनडोर पौधे',
        Flowering: 'फूल वाले पौधे',
        'Fruit Trees': 'फलों के पौधे',
        Vegetables: 'सब्जियां',
        'Sacred / Vastu': 'तुलसी व वास्तु पौधे',
      },
      timeSlots: {
        'Morning 9–11 AM': 'सुबह 9–11 बजे',
        'Afternoon 3–5 PM': 'दोपहर 3–5 बजे',
        'Evening 6–8 PM': 'शाम 6–8 बजे',
      },
      nameLabel: 'आपका नाम *',
      namePlaceholder: 'जैसे: आरव शर्मा',
      cityLabel: 'शहर *',
      cityPlaceholder: 'इंदौर / मुंबई / जयपुर',
      phoneLabel: 'व्हाट्सएप नंबर *',
      phonePlaceholder: '10-अंकीय मोबाइल नंबर',
      issueLabel: 'पौधों की समस्या / प्रश्न (वैकल्पिक)',
      issuePlaceholder: 'जैसे: तुलसी सूख रही है, मीठी नीम पर सफेद धब्बे, या बालकनी सेटअप',
      errCategory: 'कृपया कम से कम एक पौधे की श्रेणी चुनें।',
      errNameCity: 'कृपया अपना नाम और शहर दर्ज करें।',
      errPhone: 'कृपया सही 10-अंकीय व्हाट्सएप नंबर दर्ज करें।',
      feeNote: 'शुल्क मात्र ₹99 • 4 घंटे पहले तक मुफ्त समय बदलाव',
      reviewBtn: '₹99 स्लॉट देखें',
      summaryTag: 'बुकिंग सारांश',
      summaryTitle: '15-मिनट लाइव वीडियो निदान',
      plantParentLabel: 'पौधा-प्रेमी',
      whatsappLabel: 'व्हाट्सएप नंबर',
      selectedSlotLabel: 'चुना हुआ समय',
      categoriesLabel: 'श्रेणियां',
      focusLabel: 'जांच का विषय',
      reserveBtn: '₹99 स्लॉट बुक कर यूपीआई लिंक पाएं',
      confirmWaBtn: 'सीधे व्हाट्सएप पर कन्फर्म करें',
      editSlotBtn: 'समय या विवरण बदलें',
      reservedPill: 'स्लॉट अनुरोध आरक्षित • शुल्क ₹99',
      reservedTitle: '₹99 यूपीआई लिंक पाने के लिए व्हाट्सएप पर भेजें',
      refLabel: 'रेफरेंस आईडी:',
      reservedBody:
        'नीचे टैप करके हमारे इंदौर प्लांट क्लिनिक (+91 7610232411) को व्हाट्सएप संदेश भेजें ताकि ₹99 यूपीआई लिंक मिले। कॉल में हम क्या करें, क्या न करें, क्यों और कैसे विस्तार से समझाएंगे।',
      sendGetUpiBtn: 'बुकिंग भेजें व ₹99 यूपीआई लिंक पाएं',
      bookAnotherBtn: 'दूसरा स्लॉट बुक करें',
      backHomeBtn: 'माली इंडिया होम पर जाएं',
    },
    indore: {
      badge: 'इंदौर विशेष • 15-दिवसीय नियमित देखभाल',
      title: 'इंदौर होम माली सेवा',
      desc: 'इंदौर के 200+ घरों का भरोसा। हमारे प्रशिक्षित जैविक माली महीने में दो बार आकर आपकी बालकनी, किचन गार्डन और लॉन को बिना केमिकल के हरा-भरा रखते हैं।',
      bullets: [
        'हर 15 दिन में नियमित विजिट व विशेषज्ञ देखभाल',
        'मिट्टी की गुड़ाई, सूखे फूल हटाना और वैज्ञानिक 45° छंटाई',
        'शुद्ध वर्मीकम्पोस्ट + नीम खली पोषण और शाम का जैविक नीम छिड़काव',
        'मौसमी सब्जियां, तुलसी, कड़ी पत्ता व फूलों के गमलों का सेटअप',
      ],
      areasTitle: 'इंदौर सेवा क्षेत्र (452xxx)',
      formTitle: 'इंदौर होम विजिट बुक करें',
      localityLabel: 'अपना इंदौर क्षेत्र चुनें',
      spaceLabel: 'गार्डन का प्रकार',
      spaces: { Balcony: 'बालकनी', Terrace: 'छत (टेरेस)', Lawn: 'लॉन' },
      nameLabel: 'निवासी का नाम *',
      namePlaceholder: 'आपका पूरा नाम',
      phoneLabel: 'व्हाट्सएप / मोबाइल *',
      phonePlaceholder: '10-अंकीय इंदौर मोबाइल',
      notesLabel: 'लगभग गमलों की संख्या / आवश्यकता (वैकल्पिक)',
      notesPlaceholder: 'जैसे: 30 छत गमले, नई तुलसी व कड़ी पत्ता और 15-दिवसीय देखभाल',
      errMsg: 'कृपया अपना नाम और सही 10-अंकीय इंदौर मोबाइल नंबर लिखें।',
      submitBtn: 'इंदौर विजिट अनुरोध भेजें',
      refPrefix: 'अनुरोध संख्या:',
      successTitle: 'इंदौर होम माली अनुरोध तैयार है',
      successDescPrefix: 'नीचे टैप करके अपना',
      successDescSuffix: 'विजिट समय व्हाट्सएप (+91 7610232411) पर कन्फर्म करें।',
      confirmWaBtn: 'व्हाट्सएप पर कन्फर्म करें',
      anotherBtn: 'एक और अनुरोध भेजें',
    },
    guides: {
      badge: 'देखभाल जर्नल व क्लिनिक नियम',
      title: 'व्यावहारिक भारतीय बागवानी गाइड',
      watchReels: 'रील्स देखें:',
      fieldTip: 'क्लिनिक टिप:',
      addWord: 'जोड़ें:',
      bookCheckup: '₹99 लाइव जांच बुक करें',
      faqTitle: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
    },
    legal: {
      sendMsgTitle: 'हमारे इंदौर डेस्क को सीधा संदेश भेजें',
      nameLabel: 'आपका नाम *',
      namePlaceholder: 'पूरा नाम',
      reachLabel: 'फोन या ईमेल *',
      reachPlaceholder: '+91 मोबाइल या ईमेल',
      topicLabel: 'विषय',
      topics: [
        '₹99 परामर्श / प्लांट क्लिनिक',
        '175+ जीवित पौधे ऑर्डर पूछताछ',
        'इंदौर होम माली सेवा',
        'स्लॉट रिशेड्यूल / ऑर्डर केयर सहायता',
      ],
      msgLabel: 'संदेश *',
      msgPlaceholder: 'ऑर्डर आईडी, पौधे की समस्या या इंदौर क्षेत्र लिखें...',
      errMsg: 'कृपया अपना नाम, फोन/ईमेल और संदेश दर्ज करें।',
      submitBtn: 'संदेश भेजें',
      loggedPrefix: 'संदेश दर्ज हुआ',
      loggedNote: 'धन्यवाद,',
      loggedHours: 'हमारा इंदौर डेस्क इस समय उत्तर देता है:',
      openWa: 'व्हाट्सएप पर खोलें',
      anotherMsg: 'नया संदेश भेजें',
    },
    footer: {
      taglineCopy:
        'इंदौर की 100% जैविक बागवानी कंसल्टेंसी, डिजिटल प्लांट क्लिनिक व 175+ भारतीय घरेलू पौधों की नर्सरी। शून्य सिंथेटिक केमिकल के साथ शुद्ध मिट्टी देखभाल।',
      exploreHeading: 'सभी पेज देखें',
      complianceHeading: 'नीतियां व नियम',
      deskHeading: 'इंदौर प्लांट क्लिनिक डेस्क',
      whatsappDesk: 'व्हाट्सएप डेस्क',
      rightsSuffix: 'इंदौर, मध्य प्रदेश, भारत।',
      bottomNote: 'सभी मूल्य भारतीय रुपये (₹) में • सुरक्षित यूपीआई व पेमेंट गेटवे रेडी',
      siteLinks: {
        '/': 'होम आंगन',
        '/plants': '175+ भारतीय पौधे नर्सरी',
        '/shop': 'असली जैविक खाद व कोकोपीट',
        '/clinic': 'इंटरैक्टिव प्लांट क्लिनिक',
        '/consult': '₹99 वीडियो जांच बुक करें',
        '/indore-care': 'इंदौर होम माली सेवा',
        '/guides': 'देखभाल गाइड व FAQ',
        '/track': 'अपना ऑर्डर ट्रैक करें',
      },
      policyLinks: {
        '/about': 'हमारे बारे में',
        '/contact': 'संपर्क करें',
        '/privacy': 'गोपनीयता नीति',
        '/terms': 'नियम व शर्तें',
        '/refund-shipping': 'रिफंड, कैंसिलेशन व शिपिंग नीति',
      },
    },
    cart: {
      title: 'आपका बैग',
      itemsSuffix: 'आइटम • 100% जैविक',
      emptyFreeShip: '₹699 से ऊपर के ऑर्डर पर मुफ्त पैन-इंडिया शिपिंग',
      unlockedFreeShip: 'अनलॉक: मुफ्त पैन-इंडिया शिपिंग!',
      addWord: 'सिर्फ',
      moreForFree: 'और जोड़ें मुफ्त शिपिंग के लिए (₹699+ पर)',
      emptyTitle: 'आपका बैग अभी खाली है',
      emptyDesc:
        'हमारे 175+ भारतीय घरेलू पौधे, असली वर्मीकम्पोस्ट, सरसों-नीम खली, नीम तेल व कोकोपीट देखें।',
      browseBtn: '175+ पौधे व स्टोर देखें',
      subtotal: 'उप-योग (GST सहित)',
      shipping: 'इको पैकिंग व शिपिंग',
      free: 'मुफ्त',
      totalPayable: 'कुल देय राशि',
      checkoutBtn: 'चेकआउट पर जाएं',
    },
    checkout: {
      titleForm: 'सुरक्षित जैविक स्टोर चेकआउट',
      titleDone: 'ऑर्डर दर्ज हुआ',
      subForm: 'पारदर्शी INR (₹) मूल्य • विजय नगर, इंदौर से डिस्पैच',
      subDone: 'माली इंडिया के साथ रसायन-मुक्त बागवानी चुनने के लिए धन्यवाद',
      itemsInBag: 'बैग में आइटम',
      subtotal: 'उप-योग',
      shippingWord: 'शिपिंग',
      gstIncl: '(GST सहित)',
      nameLabel: 'पूरा नाम *',
      namePlaceholder: 'प्राप्तकर्ता का पूरा नाम',
      phoneLabel: 'मोबाइल / व्हाट्सएप नंबर *',
      phonePlaceholder: '10-अंकीय भारतीय नंबर',
      addressLabel: 'मकान / फ्लैट नंबर, कॉलोनी व पूरा पता *',
      addressPlaceholder: 'मकान नंबर, सोसायटी, नजदीकी लैंडमार्क',
      cityLabel: 'शहर *',
      cityPlaceholder: 'जैसे: इंदौर',
      stateLabel: 'राज्य *',
      statePlaceholder: 'जैसे: मध्य प्रदेश',
      pinLabel: '6-अंकीय पिनकोड *',
      pinPlaceholder: 'जैसे: 452010',
      indoreWarn: 'इंदौर-विशेष गमले/कांच बाउल के लिए इंदौर (452xxx) पिनकोड आवश्यक है।',
      payModeLabel: 'भुगतान का तरीका चुनें',
      payModes: ['UPI QR / PhonePe / GPay से पे करें', 'व्हाट्सएप पर ऑर्डर कन्फर्म करें'],
      courierNote: '3–5 दिन पैन-इंडिया कूरियर • नो-रिटर्न / अंतिम बिक्री नीति',
      placeOrder: 'ऑर्डर दर्ज करें',
      orderLogged: 'ऑर्डर संख्या',
      oneTapTitle: 'अंतिम चरण: इंदौर डेस्क को व्हाट्सएप भेजें',
      oneTapBody:
        'ऊपर दिए QR या UPI ID से भुगतान करें और नीचे व्हाट्सएप बटन दबाकर अपना ऑर्डर व पेमेंट स्क्रीनशॉट भेजें।',
      deliveryAddress: 'डिलीवरी पता',
      itemsOrdered: 'ऑर्डर किए गए आइटम',
      sendWaPay: 'व्हाट्सएप पर ऑर्डर व स्क्रीनशॉट भेजें',
      continueBtn: 'और पौधे देखें',
      errName: 'कृपया अपना पूरा नाम लिखें।',
      errPhone: 'कृपया सही 10-अंकीय मोबाइल / व्हाट्सएप नंबर लिखें।',
      errAddr: 'कृपया पूरा पता, शहर और राज्य भरें।',
      errIndorePin:
        'आपके बैग में इंदौर-विशेष आइटम (जैसे कांच बाउल या बड़ा 8" गमला) है, जो केवल इंदौर (452xxx) में जाता है। कोको-प्लग पौधे, जैविक खाद व कोकोपीट पूरे भारत में डिलीवर होते हैं।',
    },
    productModal: {
      guarantee: '100% रसायन-मुक्त गारंटी',
      gstIncl: '(GST सहित)',
      idealPrefix: 'उपयुक्त:',
      whatYouReceive: 'आपको क्या मिलेगा',
      ingredientsHeading: 'शुद्ध सामग्री व विवरण',
      addToBag: 'बैग में जोड़ें',
      needHelp: 'क्या आपको',
      bookOnlineSuffix: ' के बारे में मदद चाहिए? ₹99 ऑनलाइन जांच बुक करें →',
      careGuideTitle: 'देखभाल व जैविक खाद गाइड',
      dosageChartTitle: '“कैसे और कब उपयोग करें” मात्रा चार्ट',
      colAspect: 'पौधा / गमला आकार',
      colPractice: 'सही विधि व मात्रा',
      colSchedule: 'अंतराल',
      pinTitle: 'भारतीय पिनकोड डिलीवरी समय जांचें',
      pinPlaceholder: '6-अंकीय पिनकोड लिखें (जैसे 452010 या 411038)',
      pinBtn: 'डिलीवरी जांचें',
    },
    toast: {
      addedPrefix: 'बैग में जुड़ा:',
      addedSuffix: '',
      viewCart: 'बैग देखें',
    },
  },
  hinglish: {
    topStripPrefix: '100% Organic Nursery & Asli Khaad •',
    topStripHighlight: '175+ Indian Paudhe',
    topStripSuffix: '• ₹699+ Free Shipping • Vijay Nagar, Indore',
    nav: {
      '/': 'Home',
      '/plants': '175+ Paudhe',
      '/shop': 'Organic Store',
      '/clinic': 'Plant Clinic',
      '/consult': 'Consult (₹99)',
      '/indore-care': 'Indore Mali',
      '/guides': 'Care Guides',
      '/about': 'About',
    },
    mobileNav: {
      home: 'Home',
      plants: 'Paudhe',
      clinic: 'Clinic',
      shop: 'Store',
      bag: 'Bag',
    },
    bookCheckupCta: '₹99 Checkup Book Karein',
    browseAllPlantsBtn: '175+ Indian Paudhe Dekhein',
    indoreClinicLabel: 'Indore Clinic:',
    langToggleLabel: 'Hinglish',
    langToggleAria: 'Website language badlein',
    langOptions: LANG_OPTIONS,
    productCard: {
      organic: 'Organic',
      care: 'Care Tips',
      addToBag: 'Bag Me Daalein',
    },
    home: {
      heroPill: 'Indore Ki Aangan Nursery • 175+ Indian Paudhe',
      heroTitleStart: 'Shuddh Desi Paudhe,',
      heroTitleHighlight: 'Asli Organic Care.',
      heroSub:
        'Shubh Rama Tulsi aur Meethi Neem se lekar 175+ balcony & aangan plants, 100% asli zero-kachra khaad, aur pure India me sirf ₹99 me 1-on-1 live video plant checkup.',
      searchPlaceholder: '175+ paudhe khojein (Tulsi, Kadi Patta, Mogra...)',
      findPlantsBtn: 'Khojein',
      popularLabel: 'Trending:',
      explorePlantsBtn: '175+ Indian Paudhe Dekhein',
      bookVideoBtn: '₹99 Video Checkup Book Karein',
      trustMetrics: [
        { value: '175+', label: 'Indian Ghar Ke Paudhe' },
        { value: '100% Asli', label: 'Zero-Kachra Organic Khaad' },
        { value: '₹99 Online', label: 'All-India Plant Clinic' },
        { value: '72.7K+', label: 'Insta Parivaar (@mali_india777)' },
      ],
      khaadBadge: 'Asli Organic Khaad • Zero Kachra Guarantee',
      khaadTitle: 'Asli Gobar & Neem Khaad — Koi Kachra Ya Fake Filler Nahi',
      khaadDesc:
        'Bazaar me milne wali sasti kaali rangi lakdi-bhusi ya city kachra compost paudhon ki jadein jala deti hai. Mali India deta hai 100% pure, chhana hua kechua vermicompost, kachchi ghani neem khali & asli bone meal.',
      khaadPoints: [
        'Zero municipal kachra, zero black charcoal colour',
        'Zero chemical Urea, DAP, ya fake growth hormone',
        'Pure India me 3–5 din me sealed kraft pouch delivery',
      ],
      khaadBtn: 'Asli Organic Khaad & Fertilizers Dekhein',
      consultBadge: 'All-India Online Consultation • Sirf ₹99',
      consultTitle: 'Kya Kare, Kya Na Kare, Kyu Aur Kaise — Sab Live Samjhein',
      consultDesc:
        'India ke kisi bhi shehar se sirf ₹99 me 15-min live video call par apne paudhe dikhayein — Didi aur Mali Bhaiya team se har problem ka pakka organic solution paayein.',
      consultGrid: [
        { title: 'Kyu (Root Cause)', desc: 'Paani, mitti, dhoop ya keedon ki asli wajah' },
        { title: 'Kya Kare (Action)', desc: 'Sahi asli khaad, neem oil aur pruning steps' },
        { title: 'Kya Na Kare (Avoid)', desc: 'Aisi galtiyan jo chupchap gamle sukha deti hain' },
        { title: 'Kaise (Schedule)', desc: 'WhatsApp par written paani aur khaad chart' },
      ],
      consultBtn: '₹99 Online Consultation Book Karein',
      collectionEyebrow: 'Har Indian Ghar Ke Liye',
      collectionTitle: 'Aangan Collection Ke Hisab Se Chunein',
      viewAllPlants: 'Sabhi 175+ paudhe dekhein',
      varietiesSuffix: 'varieties →',
      favoritesEyebrow: 'Pure India Me Sabse Loved',
      favoritesTitle: 'Ghar Ke Favourite Paudhe & Asli Khaad',
      allPlantsBtn: 'Sabhi 175+ Paudhe',
      shopKhaadBtn: 'Asli Khaad & Kits',
      hubClinicBadge: 'Plant Clinic Triage',
      hubClinicTitle: 'Aapka Paudha Kya Bata Raha Hai?',
      hubClinicDesc:
        'Peeli pattiyan, kali girna, safed mealybug ya sardi ki dikkat ka turant gharelu upay aur ₹99 live video call paayein.',
      hubClinicBtn: 'Plant Clinic Kholein',
      hubIndoreBadge: 'Indore Home Mali',
      hubIndoreTitle: 'Indore Me Har 15 Din Mali Visit',
      hubIndoreDesc:
        'Vijay Nagar, Palasia, Saket & Bypass areas me pruning, gudai, asli khaad aur balcony garden setup.',
      hubIndoreBtn: 'Indore Service Dekhein',
      hubGuidesBadge: 'Care Journal & Nuskhe',
      hubGuidesTitle: 'Mausami Indian Care Guides',
      hubGuidesDesc:
        'Lucky Bamboo, Desi Gulab, Tulsi Ji, Meethi Neem aur Washed Coco Peat 50:30:20 mitti ke pakke organic nuskhe.',
      hubGuidesBtn: 'Care Guides Padhein',
      testimonialsTitle: 'Indians Ka Bharosa • Real Reviews',
      ourStoryLink: 'Hamari Indore Kahani →',
      needHelpPick: 'Balcony ke liye sahi paudhe chunne me help chahiye?',
      bookLiveCheckupLink: '₹99 Live Checkup Book Karein',
      heroShowcase: {
        specimenBadge: 'Signature 3-Layer Lucky Bamboo Bowl',
        captionTitle: 'Indoor Vastu & Clean-Water Centerpiece',
        captionSub: 'Safed nadi kankad & RO water me 19 healthy hari sticks',
        pills: ['East / Work Desk Best', 'Bright Indoor Light', '1-Inch RO Water'],
        inspectBtn: 'Care & Price Dekhein',
        bookBtn: '₹99 Care Help',
      },
    },
    plantsPage: {
      badgeSuffix: 'Asli Indian Ghar Ke Paudhe',
      title: 'Desi Home Nursery & Shubh Aangan Paudhe',
      subtitle:
        'Hindi ya English naam se khojein (Tulsi, Meethi Neem, Kadi Patta, Parijat, Mogra). Strong Coco-Plug paudhe pure India jaate hain; bade pots Indore me Same-Day milte hain.',
      showingPrefix: 'Dikha rahe hain',
      ofWord: 'me se',
      plantsWord: 'paudhe',
      searchPlaceholder: 'Search Tulsi, Meethi Neem, Aparajita, Gulab, Indoor, Vastu...',
      filtersBtn: 'Filters',
      sortPopular: 'Sort: Popular',
      sortPriceAsc: 'Price: Kam Se Zyada',
      sortPriceDesc: 'Price: Zyada Se Kam',
      quickFind: 'Jaldi Khojein:',
      sunlightLabel: 'Dhoop Ki Zaroorat',
      allSunlight: 'Sabhi Dhoop Types',
      benefitLabel: 'Fayda / Use',
      allBenefits: 'Sabhi Fayde (Vastu, Aushadhi...)',
      deliveryLabel: 'Delivery Option',
      deliveryAll: 'Sabhi Paudhe (Pan-India + Indore)',
      deliveryPanIndia: 'Pan-India Coco-Plug Shipping',
      deliveryIndore: 'Indore Same-Day Bade Gamle / Bowls',
      resetAll: 'Reset Karein',
      showingMatchesPrefix: 'Mil rahe hain',
      matchingPlants: 'matching Indian paudhe',
      loadWord: 'Aur',
      morePlantsWord: 'Paudhe Dekhein',
      showAll: 'Sabhi Dikhayein',
      emptyTitle: 'Is filter me koi paudha nahi mila',
      emptyDesc:
        'Kripya “Tulsi”, “Neem” jaisa naam search karein ya active filters reset karein.',
      resetFiltersBtn: 'Search & Filters Reset Karein',
    },
    shopPage: {
      badge: '100% Organic Store',
      title: 'Asli Gobar/Neem Khaad, Neem Oil & Coco Peat Store',
      subtitle:
        'Ghar ke gamlon aur kitchen balcony ke liye small-batch zero-kachra poshan. ₹699+ par Pan-India free courier.',
      browseAllBtn: 'Sabhi 175+ Live Paudhe Dekhein',
      guaranteeBar:
        '100% Asli Organic Khaad (Zero Kachra / Zero Urea) • 24–48 hrs me Pan-India dispatch (₹699+ Free shipping)',
      liveBannerBtn: '4 popular paudhe — Sabhi 175+ Live Paudhe dekhein →',
    },
    clinicPage: {
      badge: 'Mali India Interactive Plant Clinic',
      title: 'Aapka Paudha Kya Bata Raha Hai?',
      subtitle:
        'Niche paudhe ki dikkat chunein — turant jaanein dikkat KYU ho rahi hai, KYA gharelu upay karein aur ₹99 live video checkup book karein.',
      assessmentTag: 'Organic Clinic Check',
      rootCauseHeading: 'Asli Wajah (Kyu Ho Raha Hai)',
      homeActionHeading: 'Turant Gharelu Organic Upay (Kya Karein)',
      bookCta: '₹99 Live Video Checkup Book Karein',
      prefillPrefix: 'Booking form me',
      prefillSuffix: 'apne aap bhar jaayega',
      recommendedHeading: 'Clinic Ki Sahi Sifarish',
      organicBadge: '100% Organic',
      dosageCareBtn: 'Matra & Care',
      addToBagBtn: 'Bag Me Daalein',
      calendarEyebrow: 'Indian Mausam Guide',
      calendarTitle: 'Garmi, Baarish & Sardi Me Sahi Care',
    },
    seasons: [
      {
        season: 'Garmi / Loo (Mar–Jun)',
        tips: [
          'Tulsi, Money Plant aur Ferns ko 50% green shade net ya subah ki dhoop me rakhein',
          'Dopahar ki tapish se jadon ko bachane ke liye upar sukhe patte / coco-peat mulch dalein',
          'Paani subah 6–8 AM ya shaam 6 PM ke baad hi dein; tez dhoop me patte na bhigoyein',
        ],
      },
      {
        season: 'Baarish / Monsoon (Jul–Sep)',
        tips: [
          'Gamle ke niche ka drainage hole kholein aur bahar ke gamlon ki plate hata dein',
          'Har 20 din me mitti me 1 spoon pure Neem Khali milayein taaki root rot na ho',
          'Mogra, Gudhal aur Kadi Patta ki soft pruning ke liye best mausam hai',
        ],
      },
      {
        season: 'Sardi / Kohra (Nov–Feb)',
        tips: [
          'Indoor paani 40% kam karein — mitti upar 2 inch sookhi ho tabhi paani dein',
          'Tez sardi ki raat me bahar ki Tulsi par patla suuti kapda dhak dein',
          'Gulab, Guldaudi aur Petunia ko har 15 din me patli Sarso Khali & Vermicompost dein',
        ],
      },
    ],
    consult: {
      badge: 'Pan-India Video Clinic',
      title: 'Live Video Garden Checkup',
      modalTitle: '₹99 Live Video Garden Checkup',
      modalSub: '15-minute 1-on-1 video call (Kya Kare, Kya Na Kare, Kyu aur Kaise) • All-India',
      description:
        'India ke kisi bhi city se sirf ₹99 me 1-on-1 live video checkup book karein. Camera par apne paudhe dikhayein aur paayein har problem ka pakka organic ilaj.',
      inclusions: [
        '15-min live video diagnosis: pattiyan peeli kyu aur kaliyan kyu gir rahi hain',
        'Kya Kare & Kya Na Kare: sahi asli khaad, neem aur mitti ka anupat',
        'Kaise Thik Kare: WhatsApp par written seasonal paani aur khaad chart',
        'Call se 4 ghante pehle tak 1 baar bilkul free reschedule facility',
      ],
      step1: '1. Paudhon Ki Category Chunein',
      step2: '2. Date Chunein',
      step3: '3. Time Slot (IST)',
      categories: ['Indoor', 'Flowering', 'Fruit Trees', 'Vegetables', 'Sacred / Vastu'],
      categoryLabels: {
        Indoor: 'Indoor Paudhe',
        Flowering: 'Phool Wale Paudhe',
        'Fruit Trees': 'Phal Wale Paudhe',
        Vegetables: 'Ghar Ki Sabzi',
        'Sacred / Vastu': 'Tulsi & Vastu Plants',
      },
      timeSlots: {
        'Morning 9–11 AM': 'Subah 9–11 AM',
        'Afternoon 3–5 PM': 'Dopahar 3–5 PM',
        'Evening 6–8 PM': 'Shaam 6–8 PM',
      },
      nameLabel: 'Aapka Naam *',
      namePlaceholder: 'Jaise: Aarav Sharma',
      cityLabel: 'Shehar (City) *',
      cityPlaceholder: 'Indore / Mumbai / Jaipur',
      phoneLabel: 'WhatsApp Number *',
      phonePlaceholder: '10-digit mobile number',
      issueLabel: 'Paudhe Ki Problem / Sawal (Optional)',
      issuePlaceholder: 'Jaise: Tulsi sookh rahi hai, Kadi Patta par safed keede, ya balcony setup',
      errCategory: 'Kripya kam se kam ek plant category chunein.',
      errNameCity: 'Kripya apna naam aur shehar likhein.',
      errPhone: 'Kripya sahi 10-digit WhatsApp number daalein.',
      feeNote: 'Fee sirf ₹99 • 4 ghante pehle tak free reschedule',
      reviewBtn: '₹99 Slot Review Karein',
      summaryTag: 'Appointment Summary',
      summaryTitle: '15-Min Live Video Diagnosis',
      plantParentLabel: 'Plant Parent',
      whatsappLabel: 'WhatsApp Number',
      selectedSlotLabel: 'Selected Slot',
      categoriesLabel: 'Categories',
      focusLabel: 'Checkup Topic',
      reserveBtn: '₹99 Slot Reserve Karein & UPI Link Paayein',
      confirmWaBtn: 'Seedhe WhatsApp Par Confirm Karein',
      editSlotBtn: 'Time ya details change karein',
      reservedPill: 'Slot Request Reserved • Fee ₹99',
      reservedTitle: '₹99 UPI Link Ke Liye WhatsApp Par Bhejein',
      refLabel: 'Reference ID:',
      reservedBody:
        'Niche click karke Indore Plant Clinic (+91 7610232411) ko message bhejein taaki ₹99 UPI payment link mile. Call par hum Kya Kare, Kya Na Kare, Kyu & Kaise detail me batayenge.',
      sendGetUpiBtn: 'Booking Bhejein & ₹99 UPI Link Paayein',
      bookAnotherBtn: 'Dusra Slot Book Karein',
      backHomeBtn: 'Mali India Home Par Jaayein',
    },
    indore: {
      badge: 'Indore Exclusive • 15-Day Home Visit',
      title: 'Indore Home Mali Service',
      desc: 'Indore ke 200+ gharon ka bharosa. Hamare trained organic mali mahine me 2 baar aakar aapki balcony, terrace aur lawn ko bina chemical hara-bhara rakhte hain.',
      bullets: [
        'Har 15 din me fixed schedule par trained specialist visit',
        'Halka gudai, sookhe phool hatana & 45° scientific pruning',
        'Asli Vermicompost + Neem Khali feeding & shaam ko Neem spray',
        'Seasonal sabzi, Tulsi, Kadi Patta aur phool gamlon ka pura setup',
      ],
      areasTitle: 'Indore Service Areas (452xxx)',
      formTitle: 'Indore Home Visit Request Karein',
      localityLabel: 'Apna Indore Area Chunein',
      spaceLabel: 'Garden Size',
      spaces: { Balcony: 'Balcony', Terrace: 'Terrace (Chhat)', Lawn: 'Lawn' },
      nameLabel: 'Aapka Naam *',
      namePlaceholder: 'Pura naam likhein',
      phoneLabel: 'WhatsApp / Mobile *',
      phonePlaceholder: '10-digit Indore mobile',
      notesLabel: 'Gamle Kitne Hain / Zaroorat (Optional)',
      notesPlaceholder: 'Jaise: 30 terrace gamle, Tulsi & Kadi Patta + 15-din service chahiye',
      errMsg: 'Kripya apna naam aur 10-digit Indore mobile number likhein.',
      submitBtn: 'Indore Visit Request Bhejein',
      refPrefix: 'Request ID:',
      successTitle: 'Indore Home Mali Request Taiyar Hai',
      successDescPrefix: 'Niche tap karke apna',
      successDescSuffix: 'visit time WhatsApp (+91 7610232411) par confirm karein.',
      confirmWaBtn: 'WhatsApp Par Confirm Karein',
      anotherBtn: 'Nayi Request Bhejein',
    },
    guides: {
      badge: 'Care Journal & Desi Nuskhe',
      title: 'Practical Indian Baghbani Guides',
      watchReels: 'Reels Dekhein:',
      fieldTip: 'Clinic Tip:',
      addWord: 'Add Karein:',
      bookCheckup: '₹99 Live Checkup Book Karein',
      faqTitle: 'Aksar Puche Jaane Wale Sawal (FAQ)',
    },
    legal: {
      sendMsgTitle: 'Indore Desk Ko Seedha Message Bhejein',
      nameLabel: 'Aapka Naam *',
      namePlaceholder: 'Full name',
      reachLabel: 'Phone ya Email *',
      reachPlaceholder: '+91 mobile ya email',
      topicLabel: 'Vishay (Topic)',
      topics: [
        '₹99 Consultation / Plant Clinic',
        '175+ Live Plants Order Enquiry',
        'Indore Home Mali Service',
        'Slot Reschedule / Order Care Help',
      ],
      msgLabel: 'Message *',
      msgPlaceholder: 'Order ID, plant question ya Indore locality likhein...',
      errMsg: 'Kripya apna naam, phone/email aur message bhar dein.',
      submitBtn: 'Message Bhejein',
      loggedPrefix: 'Message Save Hua',
      loggedNote: 'Dhanyawad,',
      loggedHours: 'Hamari Indore team reply karti hai:',
      openWa: 'WhatsApp Par Kholein',
      anotherMsg: 'Naya Message Bhejein',
    },
    footer: {
      taglineCopy:
        'Indore ki 100% organic gardening consultancy, digital Plant Clinic & 175+ Indian home plants nursery — bina chemical aur zero kachra ke.',
      exploreHeading: 'Sabhi Pages',
      complianceHeading: 'Policies & Rules',
      deskHeading: 'Indore Plant Clinic Desk',
      whatsappDesk: 'WhatsApp Desk',
      rightsSuffix: 'Indore, Madhya Pradesh, India.',
      bottomNote: 'Sabhi prices INR (₹) me • Safe UPI & Payment Links Ready',
      siteLinks: {
        '/': 'Home Aangan',
        '/plants': '175+ Indian Paudhe Nursery',
        '/shop': 'Asli Organic Khaad & Coco Peat',
        '/clinic': 'Interactive Plant Clinic',
        '/consult': 'Book ₹99 Video Checkup',
        '/indore-care': 'Indore Home Mali Service',
        '/guides': 'Care Guides & FAQs',
        '/track': 'Apna Order Track Karein',
      },
      policyLinks: {
        '/about': 'About Us',
        '/contact': 'Contact Us',
        '/privacy': 'Privacy Policy',
        '/terms': 'Terms & Conditions',
        '/refund-shipping': 'Refund, Cancellation & Shipping',
      },
    },
    cart: {
      title: 'Aapka Botanical Bag',
      itemsSuffix: 'item(s) • 100% Organic',
      emptyFreeShip: '₹699+ orders par pure India me FREE shipping',
      unlockedFreeShip: 'Unlocked: Free Pan-India Shipping!',
      addWord: 'Sirf',
      moreForFree: 'aur daalein FREE shipping ke liye (₹699+)',
      emptyTitle: 'Aapka Bag Abhi Khaali Hai',
      emptyDesc:
        'Hamare 175+ Indian paudhe, Asli Vermicompost, Sarso-Neem Khali, Cold-Pressed Neem Oil aur Coco Peat dekhein.',
      browseBtn: '175+ Paudhe & Store Dekhein',
      subtotal: 'Subtotal (GST incl.)',
      shipping: 'Eco Packing & Shipping',
      free: 'FREE',
      totalPayable: 'Total Payable',
      checkoutBtn: 'Checkout Par Jaayein',
    },
    checkout: {
      titleForm: 'Safe Organic Store Checkout',
      titleDone: 'Order Save Hua',
      subForm: 'Clear INR (₹) pricing • Vijay Nagar, Indore se dispatch',
      subDone: 'Mali India ke saath chemical-free baghbani chunne ke liye shukriya',
      itemsInBag: 'Bag Me Items',
      subtotal: 'Subtotal',
      shippingWord: 'Shipping',
      gstIncl: '(GST incl.)',
      nameLabel: 'Full Name *',
      namePlaceholder: 'Receiver ka pura naam',
      phoneLabel: 'Mobile / WhatsApp Number *',
      phonePlaceholder: '10-digit Indian number',
      addressLabel: 'Flat / House No., Society & Pura Address *',
      addressPlaceholder: 'House no., Colony, Landmark',
      cityLabel: 'City *',
      cityPlaceholder: 'Jaise: Indore',
      stateLabel: 'State *',
      statePlaceholder: 'Jaise: Madhya Pradesh',
      pinLabel: '6-Digit Pincode *',
      pinPlaceholder: 'Jaise: 452010',
      indoreWarn: 'Indore-exclusive bowls / 8" gamle sirf Indore (452xxx) me deliver hote hain.',
      payModeLabel: 'Payment Mode Chunein',
      payModes: ['UPI QR / PhonePe / GPay se Pay Karein', 'WhatsApp par Order Confirm karein'],
      courierNote: '3–5 din Pan-India courier • All sales final (No return/exchange)',
      placeOrder: 'Order Confirm Karein',
      orderLogged: 'Order ID',
      oneTapTitle: 'Last Step: Indore Desk Ko WhatsApp Bhejein',
      oneTapBody:
        'Upar QR ya UPI ID se pay karein aur niche WhatsApp button dabakar apna order & payment screenshot bhej dein.',
      deliveryAddress: 'Delivery Address',
      itemsOrdered: 'Ordered Items',
      sendWaPay: 'WhatsApp Par Order & Screenshot Bhejein',
      continueBtn: 'Aur Paudhe Dekhein',
      errName: 'Kripya apna pura naam likhein.',
      errPhone: 'Kripya sahi 10-digit mobile / WhatsApp number likhein.',
      errAddr: 'Kripya address, city aur state pura bharein.',
      errIndorePin:
        'Aapke bag me Indore-exclusive item (jaise Glass Bowl ya 8" Pot) hai jo sirf Indore (452xxx) me jata hai. Coco-Plug paudhe, Asli Khaad & Coco Peat pure India me deliver hote hain.',
    },
    productModal: {
      guarantee: '100% Chemical-Free Guarantee',
      gstIncl: '(GST incl.)',
      idealPrefix: 'Best Jagah:',
      whatYouReceive: 'Aapko Kya Milega',
      ingredientsHeading: 'Asli Samagri & Details',
      addToBag: 'Bag Me Daalein',
      needHelp: 'Kya aapko',
      bookOnlineSuffix: ' ke baare me help chahiye? ₹99 Video Checkup Book Karein →',
      careGuideTitle: 'Care & Organic Khaad Guide',
      dosageChartTitle: '“Kab Aur Kitna Daalein” Dosage Chart',
      colAspect: 'Gamla Size / Type',
      colPractice: 'Sahi Matra & Tarika',
      colSchedule: 'Kitne Din Me',
      pinTitle: 'Apna Pincode Check Karein',
      pinPlaceholder: '6-digit pincode daalein (e.g. 452010 or 411038)',
      pinBtn: 'Delivery Check',
    },
    toast: {
      addedPrefix: 'Bag me joda gaya:',
      addedSuffix: '',
      viewCart: 'Bag Dekhein',
    },
  },
};
