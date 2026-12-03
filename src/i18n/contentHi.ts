import type {
  CareGuide,
  FaqItem,
  LegalDocKey,
  LegalDocument,
  SymptomDiagnosis,
  Testimonial,
} from '../types';
import type { Language } from './LanguageContext';
import { CLINIC_DIAGNOSES } from '../data/clinic';
import { FAQ_ITEMS, INDORE_SERVICE_AREAS, TESTIMONIALS } from '../data/community';
import { CARE_GUIDES } from '../data/guides';
import { BUSINESS_INFO, LEGAL_DOCUMENTS } from '../data/legal';

export const CLINIC_DIAGNOSES_HI: SymptomDiagnosis[] = [
  {
    key: 'yellowing',
    label: 'पत्तियां पीली पड़ना',
    sublabel: 'निचली पत्तियां झड़ना या हल्की नसें',
    rootCause:
      'अधिकतर जरूरत से ज्यादा पानी देने (जड़ों में हवा की कमी), नल के क्लोरीन/नमक के जमाव, या गमले की पुरानी मिट्टी में नाइट्रोजन व मैग्नीशियम की धीमी कमी के कारण होता है।',
    homeAction:
      'तब तक पानी रोक दें जब तक ऊपरी 2 इंच मिट्टी छूने पर सूखी न लगे। हवा जाने के लिए हल्की गुड़ाई करें, एक बार फिल्टर पानी से नमक बाहर बहाएं, और ऊपर से शुद्ध वर्मीकम्पोस्ट डालें।',
    warningNote:
      'तुरंत रासायनिक यूरिया न डालें—तनावग्रस्त जड़ें सिंथेटिक नमक से जल्दी जल सकती हैं।',
    recommendedProductId: 'vermicompost-neem-blend',
    bookingPreFill: 'पत्तियां पीली पड़ना / अधिक पानी या पोषण की कमी',
  },
  {
    key: 'no-flowers',
    label: 'फूल या फल न आना',
    sublabel: 'हरी पत्तियां हैं पर कलियां नहीं',
    rootCause:
      'कम धूप (गुलाब/गुड़हल/टमाटर के लिए 4 घंटे से कम सीधी धूप) या अधिक नाइट्रोजन वाली मिट्टी जो सिर्फ पत्तियां बढ़ाती है जबकि कलियां बनने के लिए पोटाश व फॉस्फोरस कम रहता है।',
    homeAction:
      'फूलदार गमलों को सुबह की 4–6 घंटे की सीधी धूप में रखें, बिना फूल वाली लंबी टहनियों को 5-पत्ती गांठ के ऊपर से काटें, और हर 15 दिन में पोटाश-युक्त जैविक बूस्टर डालें।',
    warningNote:
      'शाम के समय खिली कलियों पर ऊपर से पानी छिड़कने से बचें, इससे कली सड़न फंगस बढ़ता है।',
    recommendedProductId: 'rose-gudhal-booster',
    bookingPreFill: 'स्वस्थ पत्तियों के बावजूद फूल या फल न बनना',
  },
  {
    key: 'pests-fungus',
    label: 'कीड़े व सफेद फंगस',
    sublabel: 'मिलीबग, एफिड्स या चिपचिपी पत्तियां',
    rootCause:
      'रुकी हुई नमी और नई कोमल टहनियों पर सफेद रुई जैसे मिलीबग, माहू या पाउडरी फफूंदी पनपती है, जिन्हें अक्सर मीठे रस के लिए चींटियां तने पर चढ़ाती हैं।',
    homeAction:
      'सुबह सादे पानी की हल्की धार से सफेद गुच्छे धोएं। सूर्यास्त के बाद (कड़ी धूप में कभी नहीं) पत्तियों के नीचे और तने पर रीठा मिले कोल्ड-प्रेस्ड नीम तेल का छिड़काव करें।',
    warningNote:
      'प्रभावित पौधे को 7 दिनों तक अन्य स्वस्थ पौधों से अलग रखें और 5 दिन के अंतर से 3 बार स्प्रे दोहराएं।',
    recommendedProductId: 'cold-pressed-neem-oil',
    bookingPreFill: 'सफेद रुई जैसे कीड़े (मिलीबग), एफिड्स या सफेद फंगस',
  },
  {
    key: 'winter-indoor',
    label: 'सर्दी व इनडोर देखभाल',
    sublabel: 'धीमी बढ़वार, भूरे सिरे या मुरझाना',
    rootCause:
      'सर्दियों में छोटे दिन, खिड़की के पास ठंडी हवा और कम वाष्पीकरण के कारण जड़ें कम पानी सोखती हैं—गर्मियों जैसा पानी देने से जड़ गलन व पत्तियों के सिरे भूरे हो जाते हैं।',
    homeAction:
      'इनडोर पानी देने की आदत 40–50% कम करें, धूप अच्छे से सोखने हेतु महीने में एक बार गीले सूती कपड़े से पत्तियों की धूल पोंछें और लकी बैंबू में केवल सामान्य तापमान का आरओ पानी डालें।',
    warningNote:
      'जब तक नई कोपलें न निकलें, तेज सर्दी में भारी खाद देना रोक दें।',
    recommendedProductId: 'lucky-bamboo-glass-bowl',
    bookingPreFill: 'सर्दी में इनडोर पौधों की सुस्ती, भूरे सिरे या लकी बैंबू देखभाल',
  },
];

export const CARE_GUIDES_HI: CareGuide[] = [
  {
    id: 'lucky-bamboo-care',
    title: 'लकी बैंबू सर्दी व पानी देखभाल',
    categoryLabel: 'इनडोर हाइड्रोपोनिक्स',
    readTime: '3 मिनट पढ़ें',
    seasonTag: 'सभी मौसम गाइड',
    summary:
      'क्यों 1 इंच आरओ पानी, साफ सफेद कंकड़ और बिना सीधी धूप वाली रोशनी लकी बैंबू को साल भर हरा रखती है।',
    illustration: 'lucky-bamboo',
    steps: [
      {
        heading: '1. 1-इंच आरओ पानी नियम अपनाएं',
        detail:
          'डंठलों को कभी आधे तक नल के पानी में न डुबोएं। कंकड़ों के ऊपर केवल 1 इंच फिल्टर या आरओ पानी रखें—नल के क्लोरीन से पत्तियों के सिरे भूरे पड़ते हैं।',
      },
      {
        heading: '2. हर 10–14 दिन में कंकड़ धोएं',
        detail:
          'रुके पानी में काई की पतली परत जम जाती है। डंठल निकालकर कांच बाउल व कंकड़ सादे पानी से धोएं (साबुन न लगाएं) और ताजा आरओ पानी भरें।',
      },
      {
        heading: '3. सर्दी में स्थान व पत्तियों की सफाई',
        detail:
          'दिसंबर–फरवरी में ठंडी खिड़की या एसी की सीधी हवा से दूर रखें। हर 15 दिन में पत्तियों की धूल हल्के गीले कपड़े से साफ करें।',
      },
    ],
    proTip:
      'यदि कोई एक डंठल नीचे से पीला व नरम हो जाए तो उसे तुरंत निकाल दें ताकि बैक्टीरियल सड़न दूसरे स्वस्थ डंठलों में न फैले।',
    relatedProductId: 'lucky-bamboo-glass-bowl',
    bookingIssue: 'लकी बैंबू पीला पड़ना या सर्दी में पानी की देखभाल',
  },
  {
    id: 'rose-hibiscus-formula',
    title: 'गुलाब व गुड़हल जैविक फूल फॉर्मूला',
    categoryLabel: 'बालकनी फूल',
    readTime: '4 मिनट पढ़ें',
    seasonTag: 'फ्लावरिंग चक्र',
    summary:
      'कलियां गिरना रोकने के लिए केले के छिलके के पोटाश, सरसों खली व सही प्रूनिंग का 15-दिवसीय इंदौर जैविक नियम।',
    illustration: 'rose-booster',
    steps: [
      {
        heading: '1. बाहर बढ़ती गांठ के ऊपर साफ कटाई',
        detail:
          'खाद देने से पहले सूखे फूल और सूखी टहनियों को सैनिटाइज्ड प्रूनर से 45° कोण पर काटें ताकि पौधे की ऊर्जा नई फूल वाली टहनियों में लगे।',
      },
      {
        heading: '2. हल्की गुड़ाई + 15-दिवसीय पोटाश चक्र',
        detail:
          'मुख्य जड़ को छेड़े बिना गमले के किनारे की 1.5 इंच मिट्टी ढीली करें। हर 15 दिन में 2 चम्मच गुलाब व गुड़हल फ्लावरिंग बूस्टर मिलाएं।',
      },
      {
        heading: '3. थ्रिप्स व मिलीबग से शाम का नीम बचाव',
        detail:
          'नई कलियों पर रस चूसने वाले कीड़े रात में आते हैं। हर 14 दिन में शाम 6 बजे के बाद 3 मिली नीम तेल प्रति लीटर पानी से स्प्रे करें।',
      },
    ],
    proTip:
      'नमी के मौसम में सूखी सरसों खली सीधे मुख्य तने से सटाकर न डालें—हमेशा गमले के बाहरी किनारे पर डालकर हल्का पानी दें।',
    relatedProductId: 'rose-gudhal-booster',
    bookingIssue: 'गुलाब या गुड़हल में कली गिरना / फूल न आना',
  },
  {
    id: 'tulsi-curry-leaf-revival',
    title: 'तुलसी व मीठी नीम पुनर्जीवन गाइड',
    categoryLabel: 'पवित्र व रसोई हर्ब्स',
    readTime: '4 मिनट पढ़ें',
    seasonTag: 'रिकवरी प्रोटोकॉल',
    summary:
      'सूखती या ठूंठ हो रही तुलसी और धीमी बढ़ती मीठी नीम (कड़ी पत्ता) को पिंचिंग, गुड़ाई और जैविक देखभाल से फिर घना बनाएं।',
    illustration: 'vermicompost',
    steps: [
      {
        heading: '1. तुलसी की मंजरी समय पर तोड़ें',
        detail:
          'तुलसी पर लंबी मंजरी (बीज की डंडी) पकने पर पौधा जीवन चक्र पूरा मानकर पत्तियां कम कर देता है। कोमल पत्तियों के ऊपर से सिरों को हल्का पिंच करें।',
      },
      {
        heading: '2. ड्रेनेज जांचें व पुरानी मिट्टी पोषित करें',
        detail:
          'सख्त चिकनी मिट्टी जड़ों का दम घोंटती है। गमले के नीचे का छेद जांचें, ऊपरी परत हल्की ढीली करें और 150 ग्राम शुद्ध वर्मीकम्पोस्ट व नीम खली डालें।',
      },
      {
        heading: '3. कड़ी पत्ता के लिए पतली खट्टी छाछ',
        detail:
          'यदि मीठी नीम की पत्तियां रुक गई हैं तो महीने में 1 बार 1 भाग खट्टी सादी छाछ में 10 भाग पानी मिलाकर जड़ों में दें।',
      },
    ],
    proTip:
      'सर्दी की पाले वाली रातों में सूर्यास्त के बाद बालकनी की तुलसी पर हल्का सूती कपड़ा ढकें और सुबह धूप निकलने पर हटा दें।',
    relatedProductId: 'vermicompost-neem-blend',
    bookingIssue: 'तुलसी सूखना या कड़ी पत्ता (मीठी नीम) पीला पड़ना',
  },
  {
    id: 'balcony-microgreens-7-days',
    title: '7 दिनों में बालकनी माइक्रोग्रीन्स',
    categoryLabel: 'रसोई विंडोसिल',
    readTime: '3 मिनट पढ़ें',
    seasonTag: 'शुरुआती गाइड',
    summary:
      'धुले कोकोपीट और बिना रसायन वाले देसी बीजों से 7 दिन में मेथी, राई, मूली व मूंग के ताजे माइक्रोग्रीन्स उगाएं।',
    illustration: 'microgreens',
    steps: [
      {
        heading: '1. लो-ईसी कोकोपीट बराबर बिछाएं',
        detail:
          'कोकोपीट ब्लॉक को सादे पानी में फुलाकर ट्रे में 1.5 सेमी मोटी समतल परत बिछाएं और हथेली से हल्का दबाएं।',
      },
      {
        heading: '2. घनी बुवाई + 72-घंटे ब्लैकआउट',
        detail:
          'देसी बीजों को बराबर फैलाएं, हल्का स्प्रे करें और 2–3 दिन दूसरी ट्रे से ढककर हल्का वजन रखें ताकि जड़ें मजबूत पकड़ बना लें।',
      },
      {
        heading: '3. छनी रोशनी व 7वें दिन कटाई',
        detail:
          'अंकुर ~2 सेमी उठने पर ढक्कन हटाकर उजली छनी रोशनी में रखें। 48 घंटे में पत्तियां गहरी हरी हो जाएंगी—7 से 9 दिन में जड़ के ऊपर से काट लें।',
      },
    ],
    proTip:
      'अंकुर बड़े होने के बाद पत्तियों पर ऊपर से पानी न डालें—ट्रे के किनारे से हल्की सिंचाई करें ताकि फंगस न लगे।',
    relatedProductId: 'microgreens-starter-kit',
    bookingIssue: 'माइक्रोग्रीन्स में फंगस बनाम रूट हेयर या बुवाई मदद',
  },
];

export const TESTIMONIALS_HI: Testimonial[] = [
  {
    id: 't1',
    name: 'अनन्या जोशी',
    location: 'विजय नगर, इंदौर',
    serviceUsed: 'इंदौर होम माली • 15-दिवसीय सेवा',
    quote:
      'हमारे टेरेस के गुलाब और कड़ी पत्ता हर मानसून में खराब हो जाते थे। माली इंडिया ने पूरी मिट्टी वर्मीकम्पोस्ट और नीम खली पर शिफ्ट की—तीन हफ्तों में नई लाल कोपलें व कलियां आ गईं।',
  },
  {
    id: 't2',
    name: 'रोहन देशमुख',
    location: 'कोथरूड, पुणे',
    serviceUsed: '₹99 लाइव वीडियो जांच',
    quote:
      '15 मिनट की वीडियो कॉल में उन्होंने मेरे लकी बैंबू में खारे पानी की समस्या और मॉन्स्टेरा में ओवरवॉटरिंग तुरंत पकड़ ली। बिना महंगे केमिकल के मेरे पौधे बच गए।',
  },
  {
    id: 't3',
    name: 'मीरा व विवेक कुलकर्णी',
    location: 'इंदिरानगर, बेंगलुरु',
    serviceUsed: 'माइक्रोग्रीन्स किट + देसी बीज',
    quote:
      'बालकनी माइक्रोग्रीन्स किट में 7-दिन की साफ विधि और शुद्ध देसी मेथी-राई बीज थे जो दूसरे दिन ही अंकुरित हो गए। पैकिंग बिल्कुल साफ और बिना बदबू की थी।',
  },
  {
    id: 't4',
    name: 'प्रिया पाटीदार',
    location: 'साकेत नगर, इंदौर',
    serviceUsed: '₹99 जांच + नीम तेल व बूस्टर',
    quote:
      'मेरे गुड़हल पर महीनों से सफेद मिलीबग थे। शाम को कोल्ड-प्रेस्ड नीम तेल और 15-दिन वाले गुड़हल बूस्टर से कीड़े पूरी तरह गायब हो गए और बड़े फूल खिले।',
  },
];

export const FAQ_ITEMS_HI: FaqItem[] = [
  {
    id: 'faq-1',
    question: '₹99 लाइव वीडियो गार्डन चेकअप में क्या-क्या बताया जाता है?',
    answer:
      'आपको माली इंडिया विशेषज्ञ के साथ व्हाट्सएप वीडियो या गूगल मीट पर 15 मिनट का 1-ऑन-1 लाइव सत्र मिलता है। आप कैमरे पर अपने गमले दिखाते हैं; हम मिट्टी की नमी, ड्रेनेज, कीड़े व धूप देखकर बताते हैं कि समस्या क्यों हो रही है, क्या करें, क्या न करें और कैसे ठीक करें—साथ में व्हाट्सएप पर लिखित शेड्यूल भी भेजते हैं।',
  },
  {
    id: 'faq-2',
    question: 'क्या आपकी खाद और उत्पाद सच में 100% असली और कचरा-रहित होते हैं?',
    answer:
      'जी हां। हमारी वर्मीकम्पोस्ट, नीम खली, बोन मील और कोल्ड-प्रेस्ड नीम तेल में कोई म्युनिसिपल कचरा, कोयला-रंग या नकली यूरिया/डीएपी मिलावट नहीं होती। ये बच्चों, पालतू जानवरों और खाने योग्य किचन हर्ब्स के लिए पूरी तरह सुरक्षित हैं।',
  },
  {
    id: 'faq-3',
    question: 'इंदौर में 15-दिवसीय होम माली सेवा किन इलाकों में उपलब्ध है?',
    answer:
      'हमारी प्रशिक्षित टीम अभी विजय नगर, पलासिया, साकेत नगर, महालक्ष्मी नगर, स्कीम 78, बिचौली मर्दाना, कनाड़िया रोड, बायपास टाउनशिप और आसपास के 452xxx क्षेत्रों में सेवा देती है।',
  },
  {
    id: 'faq-4',
    question: 'क्या इंदौर से बाहर पूरे भारत में जीवित पौधे भेजे जाते हैं?',
    answer:
      'जी हां! 95+ मजबूत भारतीय पौधे (तुलसी, मीठी नीम, मोगरा, अपराजिता, मनी प्लांट, स्नेक प्लांट, जेड, एलोवेरा आदि) हवादार कोको-प्लग पैक में पूरे भारत में 3–5 दिन में डिलीवर होते हैं। नाजुक कांच बाउल (लकी बैंबू बाउल) व बड़े 8" फलदार गमले केवल इंदौर (452xxx) में सेम-डे डिलीवर होते हैं।',
  },
  {
    id: 'faq-5',
    question: 'यदि मुझे अपना ₹99 वीडियो कॉल समय बदलना हो तो क्या करें?',
    answer:
      'आप अपने तय समय से 4 घंटे पहले तक व्हाट्सएप (+91 7610232411) या ईमेल (contact@maliindia.in) पर संदेश भेजकर एक बार बिल्कुल मुफ्त समय बदल सकते हैं।',
  },
  {
    id: 'faq-6',
    question: 'शिपिंग चार्ज और क्षतिग्रस्त पौधे का रिप्लेसमेंट कैसे होता है?',
    answer:
      '₹499 से ऊपर के सभी ऑर्डर पर शिपिंग मुफ्त है (₹499 या कम पर ₹59 पैकिंग व कूरियर शुल्क)। यदि कोई पौधा या बोतल रास्ते में क्षतिग्रस्त मिले, तो डिलीवरी के 24 घंटे के भीतर बिना काटा गया (uncut) अनबॉक्सिंग वीडियो भेजें—हम फ्री रिप्लेसमेंट या 5–7 कार्यदिवस में रिफंड देते हैं।',
  },
];

export const INDORE_SERVICE_AREAS_HI = [
  'विजय नगर',
  'पलासिया (न्यू व ओल्ड)',
  'साकेत नगर',
  'एबी रोड व बायपास टाउनशिप',
  'स्कीम 78 व महालक्ष्मी नगर',
  'बिचौली मर्दाना व कनाड़िया रोड',
  'भंवरकुआं / एलआईजी / गीता भवन',
  'अन्य इंदौर क्षेत्र (452xxx)',
];

export const LEGAL_DOCUMENTS_HI: Record<LegalDocKey, LegalDocument> = {
  about: {
    key: 'about',
    route: '/about',
    title: 'माली इंडिया के बारे में',
    subtitle: 'इंदौर से शुरू हुआ 100% जैविक प्लांट केयर, प्लांट क्लिनिक व गार्डनिंग परामर्श',
    lastUpdated: 'प्रभावी 2026',
    sections: [
      {
        heading: 'हमारी कहानी व शुद्ध जैविक मिशन',
        paragraphs: [
          'माली इंडिया की शुरुआत इंदौर, मध्य प्रदेश से एक स्पष्ट विश्वास के साथ हुई: भारतीय घरों के पौधों को स्वस्थ रखने के लिए रासायनिक खाद, जहरीले कीटनाशक या नकली कचरे वाली खाद की जरूरत नहीं है।',
          'विजय नगर, पलासिया और साकेत नगर की बालकनियों से शुरू होकर आज हम पूरे भारत में 72.7K+ पौधा-प्रेमियों को डिजिटल प्लांट क्लिनिक और इंदौर में 200+ घरों को सीधी सेवा दे रहे हैं।',
        ],
      },
      {
        heading: 'हम आपकी कैसे मदद करते हैं',
        paragraphs: [
          'हम पारंपरिक भारतीय बागवानी ज्ञान को व्यावहारिक विज्ञान के साथ जोड़ते हैं—भारतीय धूप, खारे पानी, मानसून नमी और अपार्टमेंट बालकनियों के अनुसार।',
        ],
        bullets: [
          'पैन-इंडिया ₹99 लाइव वीडियो जांच: 15 मिनट की 1-ऑन-1 कॉल में क्या करें, क्या न करें, क्यों और कैसे का पूरा समाधान।',
          '100% असली जैविक खाद व 140+ पौधे: बिना म्युनिसिपल कचरा व बिना यूरिया मिलावट वाली शुद्ध खाद, देसी बीज और कोको-प्लग पौधे।',
          'इंदौर 15-दिवसीय होम माली सेवा: महीने में दो बार प्रशिक्षित माली द्वारा छंटाई, गुड़ाई व जैविक पोषण।',
        ],
      },
      {
        heading: 'संचालन विवरण व पारदर्शिता',
        paragraphs: [
          `माली इंडिया का संचालन ${BUSINESS_INFO.address} से होता है। सभी परामर्श शुल्क (₹99) और स्टोर मूल्य भारतीय रुपये (₹) में पारदर्शी रूप से प्रदर्शित हैं।`,
        ],
      },
    ],
  },
  contact: {
    key: 'contact',
    route: '/contact',
    title: 'संपर्क करें',
    subtitle: 'वीडियो परामर्श, इंदौर होम माली विजिट व पैन-इंडिया ऑर्डर सहायता',
    lastUpdated: 'सोम–शनि, सुबह 9:00 – शाम 7:00 IST',
    sections: [
      {
        heading: 'आधिकारिक संपर्क विवरण',
        paragraphs: ['नीचे दिए गए किसी भी प्रमाणित माध्यम से हमारे इंदौर प्लांट क्लिनिक डेस्क से जुड़ें:'],
        bullets: [
          `व्यवसाय का नाम: ${BUSINESS_INFO.brandName} (प्लांट केयर व गार्डनिंग कंसल्टेंसी)`,
          `स्थान: ${BUSINESS_INFO.address}`,
          `व्हाट्सएप व फोन सहायता: ${BUSINESS_INFO.phoneDisplay}`,
          `आधिकारिक ईमेल: ${BUSINESS_INFO.email}`,
          `इंस्टाग्राम कम्युनिटी: ${BUSINESS_INFO.instagramHandle}`,
          `कार्य समय: सोम–शनि, सुबह 9:00 बजे – शाम 7:00 बजे IST`,
        ],
      },
      {
        heading: 'सहायता व उत्तर समय',
        paragraphs: [
          'ऑर्डर, स्लॉट बदलाव या अनबॉक्सिंग वीडियो से जुड़े व्हाट्सएप संदेशों का उत्तर कार्य समय में 2–4 घंटे के भीतर दिया जाता है। ईमेल पूछताछ का उत्तर 24 कार्य घंटों में मिलता है।',
        ],
      },
    ],
  },
  privacy: {
    key: 'privacy',
    route: '/privacy',
    title: 'गोपनीयता नीति',
    subtitle: 'व्यक्तिगत जानकारी, पौधों के फोटो व भुगतान डेटा की सुरक्षित गोपनीयता',
    lastUpdated: 'अपडेटेड दिसंबर 2026',
    sections: [
      {
        heading: '1. हम कौन-सी जानकारी लेते हैं',
        paragraphs: [
          '₹99 वीडियो जांच बुक करने, इंदौर होम माली विजिट अनुरोध या ऑर्डर करने पर माली इंडिया केवल सेवा पूरी करने हेतु आवश्यक विवरण (नाम, व्हाट्सएप/मोबाइल नंबर, डिलीवरी पता, शहर, 6-अंकीय पिनकोड व पौधों की जानकारी) प्राप्त करता है।',
        ],
      },
      {
        heading: '2. भुगतान व यूपीआई सुरक्षा',
        paragraphs: [
          'ऑनलाइन यूपीआई, डेबिट/क्रेडिट कार्ड या नेट बैंकिंग भुगतान PCI-DSS प्रमाणित भारतीय पेमेंट गेटवे के माध्यम से ही होते हैं। माली इंडिया कभी भी आपका कार्ड नंबर, सीवीवी या यूपीआई पिन सेव नहीं करता।',
        ],
      },
      {
        heading: '3. वीडियो कॉल व डेटा अधिकार',
        paragraphs: [
          'लाइव वीडियो प्लांट जांच केवल निदान के लिए होती है और आपकी लिखित अनुमति के बिना रिकॉर्ड या प्रकाशित नहीं की जाती। जानकारी हटाने या सुधारने हेतु contact@maliindia.in पर संपर्क करें।',
        ],
      },
    ],
  },
  terms: {
    key: 'terms',
    route: '/terms',
    title: 'नियम व शर्तें',
    subtitle: 'माली इंडिया परामर्श, इंदौर होम केयर व पैन-इंडिया ऑर्डर की शर्तें',
    lastUpdated: 'अपडेटेड दिसंबर 2026',
    sections: [
      {
        heading: '1. सेवाएं व भारतीय रुपये (₹) में मूल्य',
        paragraphs: [
          'माली इंडिया पर सभी परामर्श शुल्क (₹99 लाइव वीडियो जांच सहित) और जैविक उत्पाद कीमतें भारतीय रुपये (₹) में टैक्स सहित स्पष्ट रूप से दिखाई गई हैं। शिपिंग शुल्क (₹499 से कम पर ₹59; ₹499 से ऊपर मुफ्त) चेकआउट से पहले दिखता है।',
        ],
      },
      {
        heading: '2. बागवानी सलाह व यथार्थवादी देखभाल',
        paragraphs: [
          'पौधों का सुधार स्थानीय धूप, हवा, पानी की गुणवत्ता, ड्रेनेज और बताई गई जैविक देखभाल के सही पालन पर निर्भर करता है। माली इंडिया प्रमाणित जैविक सलाह व शुद्ध खाद देता है।',
        ],
      },
      {
        heading: '3. डिलीवरी क्षेत्र व न्यायिक क्षेत्र',
        paragraphs: [
          'बड़े गमले, कांच बाउल (लकी बैंबू बाउल) व 15-दिवसीय होम माली सेवा केवल इंदौर (452xxx) में उपलब्ध है। कोको-प्लग पौधे, असली जैविक खाद, देसी बीज व औज़ार पूरे भारत में भेजे जाते हैं। सभी विवाद इंदौर, मध्य प्रदेश न्यायालय के अधीन होंगे।',
        ],
      },
    ],
  },
  'refund-shipping': {
    key: 'refund-shipping',
    route: '/refund-shipping',
    title: 'रिफंड, कैंसिलेशन व शिपिंग नीति',
    subtitle: 'वीडियो परामर्श, पैन-इंडिया कूरियर व जीवित पौधों की स्पष्ट समय-सीमा',
    lastUpdated: 'अपडेटेड दिसंबर 2026',
    sections: [
      {
        heading: '1. ₹99 लाइव वीडियो परामर्श — रिशेड्यूल व कैंसिलेशन',
        paragraphs: [
          'आप अपनी तय कॉल से 4 घंटे पहले तक व्हाट्सएप (+91 7610232411) या ईमेल (contact@maliindia.in) पर एक बार बिल्कुल मुफ्त समय बदल सकते हैं। 4 घंटे पहले तक रद्द करने पर ₹99 पूरा रिफंड मिलता है।',
        ],
      },
      {
        heading: '2. पैन-इंडिया डिस्पैच व डिलीवरी समय',
        paragraphs: [
          'जैविक खाद, नीम तेल, माइक्रोग्रीन्स किट, देसी बीज व कोको-प्लग पौधे 24–48 कार्य घंटों में इंदौर से डिस्पैच किए जाते हैं। पैन-इंडिया कूरियर में 3–5 कार्यदिवस लगते हैं (इंदौर 452xxx में सेम-डे/नेक्स्ट-डे)। ₹499 से ऊपर शिपिंग मुफ्त है।',
        ],
      },
      {
        heading: '3. रिफंड समय-सीमा (5–7 कार्यदिवस) व अनबॉक्सिंग नियम',
        paragraphs: [
          'स्वीकृत रिफंड 5–7 कार्यदिवसों में मूल भुगतान माध्यम में वापस किया जाता है। क्षतिग्रस्त पौधे, कांच बाउल या लीक हुई बोतल के मुफ्त रिप्लेसमेंट हेतु डिलीवरी के 24 घंटे के भीतर बिना कटा (uncut) अनबॉक्सिंग वीडियो +91 7610232411 पर साझा करना अनिवार्य है।',
        ],
      },
    ],
  },
};


export const CLINIC_DIAGNOSES_HINGLISH: SymptomDiagnosis[] = [
  {
    key: 'yellowing',
    label: 'Pattiyan Peeli Padna',
    sublabel: 'Niche ki pattiyan girna ya halka peela rang',
    rootCause:
      'Zyadatar overwatering (jadon me hawa na milna), tap-water ke khare namak, ya purani mitti me nitrogen & magnesium ki kami ki wajah se hota hai.',
    homeAction:
      'Jab tak upar ki 2 inch mitti sookhi na lage paani rok dein. Halka gudai karke jadon ko hawa dein, ek baar RO water se flush karein aur upar se Asli Vermicompost & Neem Khali daalein.',
    warningNote:
      'Turant chemical urea bilkul na daalein — kamzor jadein synthetic salt se turant jal jaati hain.',
    recommendedProductId: 'vermicompost-neem-blend',
    bookingPreFill: 'Pattiyan peeli pad rahi hain / overwatering ya poshan ki kami',
  },
  {
    key: 'no-flowers',
    label: 'Phool Ya Phal Na Aana',
    sublabel: 'Hare patte to hain par kaliyan zero hain',
    rootCause:
      'Kam dhoop (Gulab/Gudhal/Tamatar ko 4 ghante se kam direct sun) ya aisi mitti jisme nitrogen zyada ho par kaliyan banne ke liye Potash & Phosphorus kam ho.',
    homeAction:
      'Phool wale gamle ko subah 4–6 ghante ki dhoop me rakhein, bina phool wali lambi tahniyan 5-patti node ke upar se prune karein, aur har 15 din me Potash-rich Flowering Booster daalein.',
    warningNote:
      'Shaam ko khili kaliyon ke upar paani mat chhidkein — isse kali sadne wala fungus lagta hai.',
    recommendedProductId: 'rose-gudhal-booster',
    bookingPreFill: 'Haryali to hai par phool ya phal nahi aa rahe',
  },
  {
    key: 'pests-fungus',
    label: 'Keede & Safed Fungus',
    sublabel: 'Mealybug, chepa ya chipchipi pattiyan',
    rootCause:
      'Ruki hui nami aur nayi naram kaliyon par safed rui jaise mealybugs, aphids ya powdery mildew lagte hain — jinhe aksar cheentiyan paudhe par chadhaati hain.',
    homeAction:
      'Subah plain paani ki tez dhaar se safed keede dho dein. Shaam 6 PM ke baad (tez dhoop me bilkul nahi) pattiyon ke niche Cold-Pressed Neem Oil + Reetha liquid ka spray karein.',
    warningNote:
      'Infected paudhe ko 7 din alag rakhein aur har 5 din me 3 baar neem spray repeat karein.',
    recommendedProductId: 'cold-pressed-neem-oil',
    bookingPreFill: 'Safed rui jaise mealybugs, aphids ya fungus attack',
  },
  {
    key: 'winter-indoor',
    label: 'Sardi & Indoor Care',
    sublabel: 'Slow growth, brown tips ya murjhana',
    rootCause:
      'Sardi me kam dhoop aur thandi hawa ki wajah se paudhe paani kam peete hain — garmi jaisa roz paani dene se jadein sadne lagti hain aur leaves ke tips brown padte hain.',
    homeAction:
      'Indoor paani 40–50% kam kar dein, mahine me ek baar geela kapda lekar leaves saaf karein aur Lucky Bamboo me hamesha room-temperature RO water hi daalein.',
    warningNote:
      'Jab tak nayi pattiyan na niklein, tez sardi me heavy khaad dena band rakhein.',
    recommendedProductId: 'lucky-bamboo-glass-bowl',
    bookingPreFill: 'Sardi me indoor paudhon ki susti ya Lucky Bamboo brown tips',
  },
];

export const CARE_GUIDES_HINGLISH: CareGuide[] = [
  {
    id: 'lucky-bamboo-care',
    title: 'Lucky Bamboo Paani & Sardi Care Guide',
    categoryLabel: 'Indoor Vastu Hydroponics',
    readTime: '3 min read',
    seasonTag: 'All-Season Guide',
    summary:
      'Kyon sirf 1 inch RO water, saaf safed kankad aur bina tez dhoop wali roshni Lucky Bamboo ko saal bhar hara rakhti hai.',
    illustration: 'lucky-bamboo',
    steps: [
      {
        heading: '1. Sirf 1-Inch RO Water Rule Apnayein',
        detail:
          'Dandiyan aadhe tak nal ke paani me bilkul na duboyein. Kankad ke upar sirf 1 inch RO ya filtered paani rakhein — tap water ke chlorine se leaves ke tips brown ho jaate hain.',
      },
      {
        heading: '2. Har 10–14 Din me Kankad & Bowl Saaf Karein',
        detail:
          'Ruke paani me hara kai (algae) jam sakta hai. Bamboo nikaal kar glass bowl aur safed patthar saade paani se dho lein (bina sabun ke) aur fresh RO water bharein.',
      },
      {
        heading: '3. Sardi me AC Vent aur Thandi Khidki Se Door Rakhein',
        detail:
          'December–February me seedhi thandi hawa se bachayein aur har 15 din me pattiyon ki dhool geela mulayam kapda pher kar saaf karein.',
      },
    ],
    proTip:
      'Agar koi ek stick niche se peeli aur naram pad jaaye to use turant nikaal kar alag kar dein taaki baaki healthy sticks me bacterial rot na phaile.',
    relatedProductId: 'lucky-bamboo-glass-bowl',
    bookingIssue: 'Lucky Bamboo peela padna ya sardi me care',
  },
  {
    id: 'rose-hibiscus-formula',
    title: 'Gulab & Gudhal Bhar-Bhar Ke Phool Formula',
    categoryLabel: 'Balcony Phool',
    readTime: '4 min read',
    seasonTag: 'Flowering Rhythm',
    summary:
      'Kaliyan girna rokne aur bade phool paane ke liye kele ke chhilke, Sarson Khali aur sahi pruning ka 15-day Indore organic nuskha.',
    illustration: 'rose-booster',
    steps: [
      {
        heading: '1. Sookhe Phool & Uljhi Tahniyon Ki 45° Cutting',
        detail:
          'Khaad dene se pehle purane murjhaye phool aur dry sticks ko saaf bypass cutter se 45° angle par kaat dein taaki nayi flowering shoots niklein.',
      },
      {
        heading: '2. Halka Gudai + Har 15 Din me Potash Booster',
        detail:
          'Gamle ke kinare ki 1.5 inch mitti halka gudai karke 2 spoon Rose & Gudhal Flowering Booster (Banana peel potash + Sarson khali) mila dein.',
      },
      {
        heading: '3. Shaam Ko Neem Shield (Thrips & Mealybugs Se Bachav)',
        detail:
          'Nayi naram kaliyon par thrips aur aphids lagte hain — har 14 din me shaam 6 PM ke baad 3 ml pure Neem Oil / 1 L water spray karein.',
      },
    ],
    proTip:
      'Baarish ya nami wale dino me sookhi Sarson Khali seedhe tana ke paas mat daalein — hamesha gamle ke outer kinare par milayein.',
    relatedProductId: 'rose-gudhal-booster',
    bookingIssue: 'Gulab ya Gudhal me kali girna ya phool kam aana',
  },
  {
    id: 'tulsi-curry-leaf-revival',
    title: 'Tulsi Ji & Meethi Neem (Kadi Patta) Revival Guide',
    categoryLabel: 'Sacred & Kitchen Herbs',
    readTime: '4 min read',
    seasonTag: 'Revival Protocol',
    summary:
      'Sookh rahi Tulsi aur slow-growing Meethi Neem (Kadi Patta) ko manjari pinching, gudai aur khatti chhachh + vermicompost se wapas ghana banayein.',
    illustration: 'vermicompost',
    steps: [
      {
        heading: '1. Tulsi Ji Ki Manjari (Beej Dandi) Time Par Pinch Karein',
        detail:
          'Tulsi par manjari pakne lage to paudha pattiyan banana kam kar deta hai. Naram pattiyon ke upar se manjari pinch kar dein to guchhedar growth hogi.',
      },
      {
        heading: '2. Drainage Check & Asli Vermicompost Top-Up',
        detail:
          'Tight mitti me jadein saans nahi le paatin. Bottom drain hole check karein, upari mitti halka gudai karein aur 150 g Pure Vermicompost & Neem Khali daalein.',
      },
      {
        heading: '3. Meethi Neem Ke Liye Mahine me Ek Baar Khatti Chhachh',
        detail:
          'Agar Kadi Patta ki nayi leaves ruk gayi hain, to 1 cup purani khatti chhachh ko 10 cup paani me mila kar mahine me ek baar jadon me dein.',
      },
    ],
    proTip:
      'Sardi ki raat me khuli balcony ki Tulsi par shaam ko patla suuti kapda (muslin) daal dein aur subah dhoop nikalne par hata lein.',
    relatedProductId: 'vermicompost-neem-blend',
    bookingIssue: 'Tulsi sookh rahi hai ya Meethi Neem grow nahi ho raha',
  },
  {
    id: 'balcony-microgreens-7-days',
    title: '7 Din me Rasoi Balcony Microgreens Kaise Ugayein',
    categoryLabel: 'Edible Windowsill',
    readTime: '3 min read',
    seasonTag: 'Beginner Friendly',
    summary:
      'Bina mitti aur bina chemical ke sirf coco peat aur untreated desi beej se 7 din me Methi, Rai, Mooli aur Moong ugaayein.',
    illustration: 'microgreens',
    steps: [
      {
        heading: '1. Washed Coco Peat Smoothly Spread Karein',
        detail:
          'Coco peat block ko plain water me bhigokar tray me 1.5 cm ki barabar layer bicha dein aur haath se halka press karein.',
      },
      {
        heading: '2. Barabar Beej Failayein + 3 Din Blackout Cover',
        detail:
          'Methi ya Rai beej ek upar ek pile kiye bina evenly chhidkein, spray karein aur 2–3 din dusre tray se dhak dein taaki jadein neeche pakad banayein.',
      },
      {
        heading: '3. Indirect Dhoop & Day 7–9 Harvest',
        detail:
          'Sprouts ~2 cm uthne par cover hata kar khidki ki bright roshni me rakhein — 2 din me pattiyan hari ho jayengi, phir Day 7–9 par kainchi se kaat lein.',
      },
    ],
    proTip:
      'Bade sprouts ke upar seedhe paani na daalein — hamesha tray ke kinare se halke haath se paani dein taaki white fungal mold na lage.',
    relatedProductId: 'microgreens-starter-kit',
    bookingIssue: 'Microgreens me safed root-hair vs fungus confusion',
  },
];

export const TESTIMONIALS_HINGLISH: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya Joshi',
    location: 'Vijay Nagar, Indore',
    serviceUsed: 'Indore Home Mali • 15-Day Care',
    quote:
      'Hamare chhat ke Gulab aur Kadi Patta har barish me kharab ho jaate the. Mali India ne puri mitti Asli Vermicompost & Neem Khali par shift ki — teen hafte me nayi laal koplon aur kaliyon se bhar gaye.',
  },
  {
    id: 't2',
    name: 'Rohan Deshmukh',
    location: 'Kothrud, Pune',
    serviceUsed: '₹99 Live Video Checkup',
    quote:
      'Sirf 15 min ki video call me unhone mere Lucky Bamboo me tap-water namak aur Monstera me overwatering pakad li. Bina kisi mehenge chemical ke ₹3,000 ke indoor plants bach gaye.',
  },
  {
    id: 't3',
    name: 'Meera & Vivek Kulkarni',
    location: 'Indiranagar, Bengaluru',
    serviceUsed: 'Microgreens Kit + Desi Beej',
    quote:
      'Balcony Microgreens Kit ki 7-day guide aur untreated Methi-Rai ke beej dusre hi din sprout ho gaye. Packaging bilkul saaf aur zero badboo wali thi.',
  },
  {
    id: 't4',
    name: 'Priya Patidar',
    location: 'Saket Nagar, Indore',
    serviceUsed: '₹99 Checkup + Neem Oil & Booster',
    quote:
      'Mere Gudhal par mahinon se safed mealybugs lage the. Shaam ko Cold-Pressed Neem Oil aur 15-day Gudhal booster se saare keede saaf hokar bade phool aaye.',
  },
];

export const FAQ_ITEMS_HINGLISH: FaqItem[] = [
  {
    id: 'faq-1',
    question: '₹99 Live Video Checkup me kya kya bataya jaata hai?',
    answer:
      'Aapko Mali India expert ke saath WhatsApp Video ya Google Meet par 15-minute ka 1-on-1 live session milta hai. Aap camera par apne paudhe dikhate hain; hum live dekhkar batate hain ki dikkat KYU ho rahi hai, KYA KAREIN, KYA NA KAREIN aur KAISE thik karein — saath me WhatsApp par written watering/khaad chart bhi bhejte hain.',
  },
  {
    id: 'faq-2',
    question: 'Kya aapki khaad sach me 100% asli aur zero-kachra hoti hai?',
    answer:
      'Haan bilkul! Hamari Vermicompost, Neem Khali, Bone Meal aur Cold-Pressed Neem Oil me koi municipal kachra, charcoal rang ya chemical Urea/DAP nahi hota — bachon, pets aur rasoi ke paudhon ke liye bilkul safe hai.',
  },
  {
    id: 'faq-3',
    question: 'Indore me 15-Day Home Mali service kin areas me milti hai?',
    answer:
      'Abhi hamari team Vijay Nagar, Palasia, Saket Nagar, Mahalaxmi Nagar, Scheme 78, Bicholi Mardana, Kanadia Road, Bypass townships aur aas-paas ke 452xxx areas me serve karti hai.',
  },
  {
    id: 'faq-4',
    question: 'Kya Indore ke bahar pure India me live plants deliver hote hain?',
    answer:
      'Haan! 95+ hardy Indian paudhe (Tulsi, Meethi Neem/Kadi Patta, Mogra, Aparajita, Money Plant, Snake Plant, Jade, Aloe Vera) ventilated Coco-Plug pack me pure India me 3–5 din me pahunchte hain. Kaanch ka Lucky Bamboo Bowl aur bade 8" gamle sirf Indore (452xxx) me Same-Day milte hain.',
  },
  {
    id: 'faq-5',
    question: 'Agar mujhe apna ₹99 video slot reschedule karna ho to?',
    answer:
      'Appointment time se 4 ghante pehle tak WhatsApp (+91 7610232411) par message karke aap bilkul free ek baar time change kar sakte hain.',
  },
  {
    id: 'faq-6',
    question: 'Shipping charge aur damaged plant replacement rule kya hai?',
    answer:
      '₹499 se upar sabhi orders par shipping FREE hai (₹499 ya kam par ₹59 flat packing/courier fee). Agar raaste me koi plant ya bottle damage ho, to 24 ghante ke andar uncut unboxing video bhej dein — aapko free replacement ya 5–7 din me refund mil jaayega.',
  },
];

export const INDORE_SERVICE_AREAS_HINGLISH = [
  'Vijay Nagar',
  'Palasia (New & Old)',
  'Saket Nagar',
  'AB Road & Bypass Township',
  'Scheme 78 & Mahalaxmi Nagar',
  'Bicholi Mardana & Kanadia Road',
  'Bhawarkua / LIG / Geeta Bhawan',
  'Other Indore Area (452xxx)',
];

export const LEGAL_DOCUMENTS_HINGLISH: Record<LegalDocKey, LegalDocument> = {
  ...LEGAL_DOCUMENTS,
  about: {
    key: 'about',
    route: '/about',
    title: 'Mali India Ke Baare Me',
    subtitle: 'Indore se shuru hua 100% Organic Plant Care, Plant Clinic & Home Gardening Consultancy',
    lastUpdated: 'Effective 2026',
    sections: [
      {
        heading: 'Hamari Kahani & Asli Organic Mission',
        paragraphs: [
          'Mali India ki shuruat Indore, MP se ek pakke bharose ke saath hui: ghar ke paudhon ko hara rakhne ke liye mehenge chemicals, fake charcoal compost ya municipal kachra khaad ki zaroorat nahi hoti.',
          'Vijay Nagar, Palasia aur Saket Nagar ke 200+ gharon me direct garden care dete hue aaj @mali_india777 family 72.7K+ se zyada plant lovers tak pure India aur bahar pahunch chuki hai.',
        ],
      },
      {
        heading: 'Hum Pure India Ki Help Kaise Karte Hain',
        paragraphs: [
          'Hum purane Bhartiya desh-desi bagwani gyan ko practical container science ke saath jodte hain — Indian dhoop, khare paani, monsoon aur balcony spaces ke hisab se.',
        ],
        bullets: [
          'Pan-India ₹99 Live Video Checkup: 15-min live video par Kya Karein, Kya Na Karein, Kyu & Kaise — pura samadhan WhatsApp chart ke saath.',
          '100% Asli Zero-Kachra Khaad & 140+ Paudhe: Pure gobar vermicompost, cold-pressed neem oil, desi beej & breathable coco-plug plants.',
          'Indore 15-Day Home Mali Visits: Har 15 din me trained gardener dwara pruning, gudai aur organic poshan.',
        ],
      },
    ],
  },
};

export function getClinicDiagnoses(lang: Language): SymptomDiagnosis[] {
  if (lang === 'hi') return CLINIC_DIAGNOSES_HI;
  if (lang === 'hinglish') return CLINIC_DIAGNOSES_HINGLISH;
  return CLINIC_DIAGNOSES;
}

export function getCareGuides(lang: Language): CareGuide[] {
  if (lang === 'hi') return CARE_GUIDES_HI;
  if (lang === 'hinglish') return CARE_GUIDES_HINGLISH;
  return CARE_GUIDES;
}

export function getTestimonials(lang: Language): Testimonial[] {
  if (lang === 'hi') return TESTIMONIALS_HI;
  if (lang === 'hinglish') return TESTIMONIALS_HINGLISH;
  return TESTIMONIALS;
}

export function getFaqItems(lang: Language): FaqItem[] {
  if (lang === 'hi') return FAQ_ITEMS_HI;
  if (lang === 'hinglish') return FAQ_ITEMS_HINGLISH;
  return FAQ_ITEMS;
}

export function getIndoreServiceAreas(lang: Language): string[] {
  if (lang === 'hi') return INDORE_SERVICE_AREAS_HI;
  if (lang === 'hinglish') return INDORE_SERVICE_AREAS_HINGLISH;
  return INDORE_SERVICE_AREAS;
}

export function getLegalDocument(docKey: LegalDocKey, lang: Language): LegalDocument {
  if (lang === 'hi') return LEGAL_DOCUMENTS_HI[docKey];
  if (lang === 'hinglish') return LEGAL_DOCUMENTS_HINGLISH[docKey];
  return LEGAL_DOCUMENTS[docKey];
}
