import type {
  CareGuide,
  FaqItem,
  LegalDocKey,
  LegalDocument,
  SymptomDiagnosis,
} from '../types';
import type { Language } from './LanguageContext';
import { CLINIC_DIAGNOSES } from '../data/clinic';
import { FAQ_ITEMS, INDORE_SERVICE_AREAS } from '../data/community';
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
      'फूलदार गमलों को सुबह की 4–6 घंटे की सीधी धूप में रखें, बिना फूल वाली लंबी टहनियों को 5-पत्ती गांठ के ऊपर से काटें, और हर 15 दिन में 1:5 पतली शुद्ध सरसों खली या बोन मील जैविक खाद डालें।',
    warningNote:
      'शाम के समय खिली कलियों पर ऊपर से पानी छिड़कने से बचें, इससे कली सड़न फंगस बढ़ता है।',
    recommendedProductId: 'sarso-khali-1kg',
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
        heading: '2. हल्की गुड़ाई + 15-दिवसीय सरसों खली चक्र',
        detail:
          'मुख्य जड़ को छेड़े बिना गमले के किनारे की 1.5 इंच मिट्टी ढीली करें। हर 15 दिन में 1 चम्मच शुद्ध सरसों खली (या 1:5 पतली तरल सरसों खली चाय) मिलाएं।',
      },
      {
        heading: '3. थ्रिप्स व मिलीबग से शाम का नीम बचाव',
        detail:
          'नई कलियों पर रस चूसने वाले कीड़े रात में आते हैं। हर 14 दिन में शाम 6 बजे के बाद 3 मिली नीम तेल प्रति लीटर पानी से स्प्रे करें।',
      },
    ],
    proTip:
      'नमी के मौसम में सूखी सरसों खली सीधे मुख्य तने से सटाकर न डालें—हमेशा गमले के बाहरी किनारे पर डालकर हल्का पानी दें।',
    relatedProductId: 'sarso-khali-1kg',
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
    id: 'coco-peat-potting-mix',
    title: 'धुला कोकोपीट फुलाने व 50:30:20 मिट्टी बनाने की विधि',
    categoryLabel: 'मिट्टी व पॉटिंग मिक्स',
    readTime: '3 मिनट पढ़ें',
    seasonTag: 'रिपॉटिंग गाइड',
    summary:
      'जानें कैसे माली इंडिया का 1 किग्रा या 5 किग्रा लो-ईसी कोकोपीट ब्रिक पानी में 5 गुना फूलकर ~15 से 75 लीटर हल्की, भुरभुरी मिट्टी तैयार करता है।',
    illustration: 'vermicompost',
    steps: [
      {
        heading: '1. साफ पानी में 15–20 मिनट भिगोएं',
        detail:
          'टब या बड़ी बाल्टी में 1 किग्रा कोकोपीट ब्रिक रखकर 4.5–5 लीटर पानी डालें (5 किग्रा ब्लॉक हेतु 22–25 लीटर पानी)। 15–20 मिनट में यह फूलकर मुलायम फाइबर बन जाता है।',
      },
      {
        heading: '2. हाथ से मसलें व फालतू पानी निचोड़ें',
        detail:
          'फूले कोकोपीट को हाथों से अच्छी तरह भुरभुरा कर लें ताकि कोई सूखी गांठ न बचे, फिर हल्का पानी निचोड़कर मिट्टी में मिलाएं।',
      },
      {
        heading: '3. सुनहरा 50:30:20 गमला फॉर्मूला मिलाएं',
        detail:
          '50% बगीचे की मिट्टी + 30% शुद्ध वर्मीकम्पोस्ट व नीम खली + 20% धुला कोकोपीट मिलाएं—इससे मानसून में पानी नहीं जमता और गर्मी में जड़ें ठंडी रहती हैं।',
      },
    ],
    proTip:
      'अप्रैल–जून की लू में गमलों की ऊपरी सतह पर 1 इंच गीला कोकोपीट बिछाने से जड़ें झुलसती नहीं हैं।',
    relatedProductId: 'coco-peat-1kg-brick',
    bookingIssue: 'गमले की सख्त मिट्टी या कोकोपीट मिलाने की मात्रा',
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
      'आप अपने तय समय से 4 घंटे पहले तक व्हाट्सएप (+91 7610232411) या ईमेल (contact@maliindia.com) पर संदेश भेजकर एक बार बिल्कुल मुफ्त समय बदल सकते हैं। बुकिंग नॉन-रिफंडेबल है।',
  },
  {
    id: 'faq-6',
    question: 'शिपिंग चार्ज और रिटर्न / रिफंड नियम क्या हैं?',
    answer:
      'डिलीवरी चार्ज आपके शहर, राज्य व वजन के अनुसार ₹39 (इंदौर) से शुरू होता है और ₹699+ के सभी पैन-इंडिया ऑर्डर पर शिपिंग बिल्कुल मुफ़्त हो जाती है। जीवित पौधे व जैविक खाद नश्वर (perishable) कृषि उत्पाद होने के कारण किसी भी ऑर्डर पर रिटर्न, रिफंड या एक्सचेंज नहीं होता (सभी ऑर्डर फाइनल हैं; व्हाट्सएप पर देखभाल सहायता मुफ़्त मिलती है)।',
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
          '100% असली जैविक खाद व 175+ पौधे: बिना म्युनिसिपल कचरा व बिना यूरिया मिलावट वाली शुद्ध खाद, धुला कोकोपीट और कोको-प्लग पौधे।',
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
        heading: 'शिकायत अधिकारी (Grievance Officer — DPDP अधिनियम 2023)',
        paragraphs: [
          'भारत के डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम 2023 के तहत गोपनीयता, डेटा सुधार, डेटा हटाने व ऑर्डर शिकायतों के लिए नामित अधिकारी:',
        ],
        bullets: [
          `शिकायत अधिकारी (Grievance Officer): ${BUSINESS_INFO.grievanceOfficer} (माली इंडिया, इंदौर)`,
          `सीधा ईमेल: ${BUSINESS_INFO.email}`,
          `व्हाट्सएप व फोन: ${BUSINESS_INFO.phoneDisplay}`,
          `पता: ${BUSINESS_INFO.address}`,
          'उत्तर व समाधान समय: व्हाट्सएप ऑर्डर सहायता 2–4 कार्य घंटे में; औपचारिक गोपनीयता/शिकायत की पावती 24–72 कार्य घंटों में और समाधान 7–15 कार्यदिवसों के भीतर।',
        ],
      },
    ],
  },
  privacy: {
    key: 'privacy',
    route: '/privacy',
    title: 'गोपनीयता नीति (DPDP अनुपालित)',
    subtitle: 'व्यक्तिगत डेटा, उपयोग उद्देश्य, संग्रहण अवधि, सुरक्षा व आपके अधिकार',
    lastUpdated: 'अपडेटेड दिसंबर 2026',
    sections: [
      {
        heading: '1. हम कौन-सा डेटा लेते हैं और क्यों',
        paragraphs: [
          'माली इंडिया केवल आपकी स्पष्ट सहमति (बिना पहले से टिक किए गए बॉक्स के) से वही न्यूनतम विवरण लेता है जो आपकी सेवा पूरी करने के लिए जरूरी है:',
        ],
        bullets: [
          'स्टोर ऑर्डर व डिलीवरी: पूरा नाम, मोबाइल नंबर, डिलीवरी पता, शहर, 6-अंकीय पिनकोड व वैकल्पिक UPI UTR।',
          '₹99 वीडियो जांच व इंदौर होम विजिट: नाम, व्हाट्सएप/मोबाइल नंबर, क्षेत्र, समय स्लॉट व पौधों की समस्या।',
          'ग्राहक रिव्यू: नाम, शहर व अनुभव (सत्यापन हेतु लिया गया फोन नंबर व ऑर्डर आईडी कभी सार्वजनिक नहीं दिखता)।',
        ],
      },
      {
        heading: '2. डेटा कितने समय तक रखा जाता है',
        paragraphs: [
          'ऑर्डर, परामर्श व GST/वारंटी रिकॉर्ड अधिकतम 3 वर्षों तक (या लागू भारतीय टैक्स नियम अनुसार) सुरक्षित रखे जाते हैं, जब तक कि आप पहले हटाने का अनुरोध न करें। सुरक्षा व रेट-लिमिट लॉग स्वतः समाप्त हो जाते हैं।',
        ],
      },
      {
        heading: '3. डेटा किसके साथ साझा किया जाता है',
        paragraphs: [
          'माली इंडिया आपका नंबर या पता कभी किसी विज्ञापन कंपनी या थर्ड-पार्टी ब्रोकर को नहीं बेचता। डेटा केवल सेवा पूरा करने हेतु साझा होता है: भारतीय कूरियर पार्टनर्स (पार्सल डिलीवरी के लिए), सुरक्षित क्लाउड होस्टिंग (Cloudflare), और आपके द्वारा चुने गए UPI / WhatsApp माध्यम। हम कभी भी UPI पिन, बैंक लॉगिन या कार्ड CVV सेव नहीं करते।',
        ],
      },
      {
        heading: '4. कुकीज़ व ब्राउज़र स्टोरेज (कोई विज्ञापन ट्रैकर नहीं)',
        paragraphs: [
          'maliindia.com पर कोई थर्ड-पार्टी विज्ञापन पिक्सेल या ट्रैकिंग कुकी नहीं चलती। केवल आवश्यक ब्राउज़र स्टोरेज (आपका शॉपिंग बैग, चुनी गई भाषा, पिनकोड डिलीवरी रेट व अंतिम बुकिंग रसीद) उपयोग होती है, जिसे आप नीचे दिए बटन से 1 क्लिक में मिटा सकते हैं।',
        ],
      },
      {
        heading: '5. 18 वर्ष से कम उम्र (बच्चों का डेटा)',
        paragraphs: [
          'हमारी सेवाएं व चेकआउट 18+ आयु वर्ग के लिए हैं। 18 वर्ष से कम उम्र के उपयोगकर्ता केवल माता-पिता या अभिभावक की देखरेख व अनुमति से ही जानकारी साझा कर सकते हैं। बिना अनुमति प्राप्त किसी भी नाबालिग का डेटा अनुरोध मिलने पर तुरंत हटा दिया जाएगा।',
        ],
      },
      {
        heading: '6. डेटा सुरक्षा व ब्रीच सूचना (DPDP धारा 8(6))',
        paragraphs: [
          'संपूर्ण वेबसाइट HTTPS/TLS एन्क्रिप्शन, कड़े सुरक्षा हेडर और न्यूनतम एक्सेस नियंत्रण पर चलती है। किसी भी संभावित डेटा सुरक्षा उल्लंघन (breach) की स्थिति में प्रभावित उपयोगकर्ताओं व Data Protection Board of India को तुरंत सूचित किया जाएगा।',
        ],
      },
      {
        heading: '7. सहमति वापस लेना, सुधार व डेटा हटाने का अधिकार',
        paragraphs: [
          `जैसे सहमति देना आसान है, वैसे ही वापस लेना भी आसान है। आप कभी भी ${BUSINESS_INFO.email} पर ईमेल या ${BUSINESS_INFO.phoneDisplay} पर व्हाट्सएप (शिकायत अधिकारी: ${BUSINESS_INFO.grievanceOfficer}) करके अपना डेटा देखने, सुधारने, सहमति वापस लेने या रिकॉर्ड हटवाने का अनुरोध कर सकते हैं।`,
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
        heading: '1. पात्रता (18+ आयु) व सही विवरण',
        paragraphs: [
          'ऑर्डर करने, ₹99 जांच बुक करने या फॉर्म भरने वाले उपयोगकर्ता की आयु 18 वर्ष या उससे अधिक होनी चाहिए (या अभिभावक की अनुमति व देखरेख में हो), तथा दिया गया मोबाइल व डिलीवरी पता सही होना आवश्यक है।',
        ],
      },
      {
        heading: '2. सेवाएं व भारतीय रुपये (₹) में मूल्य',
        paragraphs: [
          'माली इंडिया पर सभी परामर्श शुल्क (₹99 लाइव वीडियो जांच सहित) और जैविक उत्पाद कीमतें भारतीय रुपये (₹) में टैक्स सहित स्पष्ट रूप से दिखाई गई हैं। शिपिंग शुल्क आपके शहर, राज्य व वजन के अनुसार (₹39 से शुरू) चेकआउट से पहले दिखता है और ₹699 या उससे ऊपर के सभी पैन-इंडिया ऑर्डर पर मुफ़्त हो जाता है।',
        ],
      },
      {
        heading: '3. बागवानी सलाह व यथार्थवादी देखभाल',
        paragraphs: [
          'पौधों का सुधार स्थानीय धूप, हवा, पानी की गुणवत्ता, ड्रेनेज और बताई गई जैविक देखभाल के सही पालन पर निर्भर करता है। माली इंडिया प्रमाणित जैविक सलाह व शुद्ध खाद देता है।',
        ],
      },
      {
        heading: '4. डिलीवरी क्षेत्र, शिकायत निवारण व न्यायिक क्षेत्र',
        paragraphs: [
          `बड़े गमले, कांच बाउल (लकी बैंबू बाउल) व इंदौर होम माली विजिट केवल इंदौर (452xxx) में उपलब्ध है। कोको-प्लग पौधे, असली जैविक खाद व धुला कोकोपीट पूरे भारत में भेजे जाते हैं। संचालन: ${BUSINESS_INFO.legalOperator}, ${BUSINESS_INFO.address} (${BUSINESS_INFO.email})। सभी विवाद इंदौर, मध्य प्रदेश न्यायालय के अधीन होंगे।`,
        ],
      },
    ],
  },
  'refund-shipping': {
    key: 'refund-shipping',
    route: '/refund-shipping',
    title: 'शिपिंग व नो-रिटर्न (अंतिम बिक्री) नीति',
    subtitle: 'जीवित पौधों व जैविक खाद हेतु स्पष्ट नो-रिटर्न/नो-एक्सचेंज और पैन-इंडिया शिपिंग नियम',
    lastUpdated: 'अपडेटेड दिसंबर 2026',
    sections: [
      {
        heading: '1. रिटर्न, रिफंड व एक्सचेंज नीति — कोई रिटर्न / एक्सचेंज नहीं',
        paragraphs: [
          'जीवित नर्सरी पौधों की नाजुक प्रकृति और शुद्ध जैविक खाद व तेलों की गुणवत्ता सुरक्षा के कारण, माली इंडिया किसी भी स्टोर उत्पाद या पौधे पर ऑर्डर/डिस्पैच के बाद रिटर्न, रिफंड या एक्सचेंज स्वीकार नहीं करता। कृपया चेकआउट से पहले पता व उत्पाद ध्यान से जांच लें — सभी बिक्री अंतिम (Final Sale) मानी जाती हैं।',
        ],
      },
      {
        heading: '2. पैन-इंडिया डिस्पैच व डिलीवरी समय',
        paragraphs: [
          'जैविक खाद, नीम तेल, धुला कोकोपीट व कोको-प्लग पौधे 1–2 कार्यदिवसों (24–48 कार्य घंटों, सोम–शनि) में इंदौर से डिस्पैच किए जाते हैं। मुख्य शहरों में कूरियर में 3–5 कार्यदिवस (दूरस्थ/पहाड़ी क्षेत्रों में 5–7 दिन, इंदौर 452xxx में सेम-डे/नेक्स्ट-डे) लगते हैं। ₹699+ के सभी पैन-इंडिया ऑर्डर पर शिपिंग मुफ़्त है।',
        ],
      },
      {
        heading: '3. कूरियर के बाद पौधे की देखभाल सहायता',
        paragraphs: [
          'यात्रा के दौरान पौधों की कुछ पत्तियाँ झुकना या झड़ना सामान्य प्रक्रिया है—यह रिटर्न या रिफंड के दायरे में नहीं आता। छाया और हल्के पानी से पौधे 3–5 दिन में संभल जाते हैं। किसी भी देखभाल सलाह के लिए व्हाट्सएप (+91 7610232411) पर मुफ़्त मार्गदर्शन पाएं।',
        ],
      },
      {
        heading: '4. ₹99 लाइव वीडियो परामर्श — रिशेड्यूल नियम',
        paragraphs: [
          '₹99 लाइव वीडियो जांच के समय से 4 घंटे पहले तक व्हाट्सएप (+91 7610232411) पर एक बार मुफ़्त समय बदला जा सकता है; परामर्श बुकिंग नॉन-रिफंडेबल है।',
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
      'Phool wale gamle ko subah 4–6 ghante ki dhoop me rakhein, bina phool wali lambi tahniyan 5-patti node ke upar se prune karein, aur har 15 din me 1:5 patli Pure Sarso Khali ya Bone Meal daalein.',
    warningNote:
      'Shaam ko khili kaliyon ke upar paani mat chhidkein — isse kali sadne wala fungus lagta hai.',
    recommendedProductId: 'sarso-khali-1kg',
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
        heading: '2. Halka Gudai + Har 15 Din me Sarso Khali Tea',
        detail:
          'Gamle ke kinare ki 1.5 inch mitti halka gudai karke 1 spoon Pure Sarso Khali (ya 1:5 dilute liquid Sarson Khali tea) mila dein.',
      },
      {
        heading: '3. Shaam Ko Neem Shield (Thrips & Mealybugs Se Bachav)',
        detail:
          'Nayi naram kaliyon par thrips aur aphids lagte hain — har 14 din me shaam 6 PM ke baad 3 ml pure Neem Oil / 1 L water spray karein.',
      },
    ],
    proTip:
      'Baarish ya nami wale dino me sookhi Sarson Khali seedhe tana ke paas mat daalein — hamesha gamle ke outer kinare par milayein.',
    relatedProductId: 'sarso-khali-1kg',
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
    id: 'coco-peat-potting-mix',
    title: 'Washed Coco Peat Bhigone & 50:30:20 Mitti Formula',
    categoryLabel: 'Mitti & Potting Mix',
    readTime: '3 min read',
    seasonTag: 'Repotting Essential',
    summary:
      'Jaanein kaise 1 kg ya 5 kg Mali India low-EC Coco Peat block paani me 5x phoolkar ~15 se 75 litre halki, hawaadar mitti banta hai.',
    illustration: 'vermicompost',
    steps: [
      {
        heading: '1. Saaf Paani Me 15–20 Min Bhigoyein',
        detail:
          'Tub ya badi baalti me 1 kg Coco Peat brick rakh kar 4.5–5 L paani daalein (5 kg block ke liye 22–25 L paani). 15–20 min me yeh phoolkar mulayam coir fiber ban jaata hai.',
      },
      {
        heading: '2. Haath Se Bhurbhura Karein & Extra Paani Nichodein',
        detail:
          'Phoolne ke baad haath se ache se masal lein taaki koi dry guthli na rahe, phir tapakta extra paani nichod kar mitti me milayein.',
      },
      {
        heading: '3. Golden 50:30:20 Gamla Ratio Mix Banayein',
        detail:
          '50% garden mitti + 30% Pure Vermicompost & Neem Khali + 20% washed Coco Peat milayein — isse baarish me paani nahi rukta aur garmi me jadein thandi rehti hain.',
      },
    ],
    proTip:
      'Tezz April–June ki loo me gamle ki upari mitti par 1 inch geela coco peat bichaane se jadein garmi se bachti hain.',
    relatedProductId: 'coco-peat-1kg-brick',
    bookingIssue: 'Gamle ki sakht mitti ya coco peat ratio guidance',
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
      'Appointment time se 4 ghante pehle tak WhatsApp (+91 7610232411) par message karke aap bilkul free ek baar time change kar sakte hain. Consultation booking non-refundable hoti hai.',
  },
  {
    id: 'faq-6',
    question: 'Shipping charge aur return / refund policy kya hai?',
    answer:
      'Delivery charge aapke City, State aur weight ke hisab se calculate hota hai (₹39 se start) — aur ₹699+ ke sabhi All-India orders par delivery bilkul FREE ho jaati hai. Live plants aur organic khaad perishable items hone ki wajah se kisi bhi product par Return, Refund ya Exchange nahi hota (All Sales Final • WhatsApp par free plant care help hamesha milti hai).',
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
          '100% Asli Zero-Kachra Khaad & 175+ Paudhe: Pure gobar vermicompost, cold-pressed neem oil, washed coco peat & breathable coco-plug plants.',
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
