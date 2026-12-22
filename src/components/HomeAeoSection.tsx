import React from 'react';
import { BookOpen, ChevronDown, HelpCircle, Table2 } from 'lucide-react';
import { FAQ_ITEMS } from '../data/community';
import { useLanguage, type Language } from '../i18n/LanguageContext';

const AEO_COPY: Record<
  Language,
  {
    eyebrow: string;
    tableTitle: string;
    tableSub: string;
    headers: [string, string, string, string];
    rows: Array<[string, string, string, string]>;
    glossaryTitle: string;
    glossary: Array<{ term: string; def: string }>;
    faqTitle: string;
    faqSub: string;
    faqs: Array<{ id: string; q: string; a: string }>;
    updatedLabel: string;
  }
> = {
  en: {
    eyebrow: 'Quick Answers & Care Guide',
    tableTitle: 'Which Mali India Service or Product Fits Your Garden?',
    tableSub: 'Compare organic khaad, live plants, video consultations, and Indore home visits at a glance.',
    headers: ['Offering', 'Price (INR)', 'Delivery / Coverage', 'Best For'],
    rows: [
      ['Pure Organic Khaad & Combos', '₹149 – ₹699+', 'Pan-India 3–5 days (Free ₹699+)', 'Flowering, indoor growth & pest prevention'],
      ['Live Indian Nursery Plants', '₹79 – ₹1,500', '95+ Pan-India; fragile in Indore', 'Balcony, puja, Vastu & air-purifying setups'],
      ['1-on-1 Live Video Plant Clinic', '₹99 / 15 min', 'All India (WhatsApp / Meet)', 'Yellow leaves, mealybugs, bud drop & soil mix'],
      ['Indore Home Gardener Visit', 'From ₹199', 'Indore 452xxx (Same/Next-Day)', '15-day or monthly pruning, repotting & setup'],
    ],
    glossaryTitle: 'Key Organic Gardening Terms Explained',
    glossary: [
      {
        term: 'Vermicompost',
        def: 'Vermicompost is a dark, odourless organic soil conditioner made from cow dung processed by earthworms. It feeds potted plants slowly with humus and beneficial microbes without burning roots.',
      },
      {
        term: 'Neem Khali (Neem Cake)',
        def: 'Neem Khali is a dry organic residue left after cold-pressing neem seeds. It improves soil nutrition while naturally deterring root nematodes, fungus gnats, and soil-borne pests.',
      },
      {
        term: 'Sarso Khali (Mustard Cake)',
        def: 'Sarso Khali is a nutrient-rich organic mustard oilcake (approx. 4-1-1 NPK) soaked in water to make liquid bloom tonic for roses, hibiscus (gudhal), mogra, and seasonal flowers.',
      },
      {
        term: 'Cold-Pressed Neem Oil',
        def: 'Cold-Pressed Neem Oil is an unrefined botanical extract diluted with water and mild soap to spray on leaves. It helps control mealybugs, aphids, mites, and whiteflies safely at home.',
      },
    ],
    faqTitle: 'Frequently Asked Questions About Plants, Khaad & Delivery',
    faqSub: 'Direct answers on ₹99 consultations, chemical-free fertilizers, Indore visits, and Pan-India shipping.',
    faqs: FAQ_ITEMS.map((item) => ({ id: item.id, q: item.question, a: item.answer })),
    updatedLabel: 'Last updated Dec 22, 2026',
  },
  hi: {
    eyebrow: 'त्वरित उत्तर व केयर गाइड',
    tableTitle: 'आपके गार्डन के लिए कौन-सी Mali India सेवा सही है?',
    tableSub: 'ऑर्गेनिक खाद, लाइव पौधे, ₹99 वीडियो परामर्श और इंदौर होम माली विजिट की आसान तुलना।',
    headers: ['सेवा / उत्पाद', 'कीमत (INR)', 'डिलीवरी / क्षेत्र', 'किसके लिए सही'],
    rows: [
      ['शुद्ध ऑर्गेनिक खाद व कॉम्बो', '₹149 – ₹699+', 'पैन-इंडिया 3–5 दिन (₹699+ पर फ्री)', 'फूल, इनडोर ग्रोथ और कीट नियंत्रण'],
      ['लाइव भारतीय नर्सरी पौधे', '₹79 – ₹1,500', '95+ पैन-इंडिया; नाज़ुक पौधे इंदौर', 'बालकनी, पूजा, वास्तु और इनडोर सेटअप'],
      ['1-ऑन-1 लाइव वीडियो प्लांट क्लिनिक', '₹99 / 15 मिनट', 'पूरा भारत (WhatsApp / Meet)', 'पीले पत्ते, मिलीबग, कली झड़ना व मिट्टी समस्या'],
      ['इंदौर होम माली विजिट', '₹199 से शुरू', 'इंदौर 452xxx (सेम/नेक्स्ट-डे)', '15-दिन या मासिक छंटाई, रिपॉटिंग व देखभाल'],
    ],
    glossaryTitle: 'ज़रूरी ऑर्गेनिक गार्डनिंग खादों का परिचय',
    glossary: [
      {
        term: 'वर्मीकम्पोस्ट (Vermicompost)',
        def: 'वर्मीकम्पोस्ट केंचुओं से तैयार शुद्ध, गंधरहित जैविक खाद है। यह गमलों की मिट्टी में नमी और लाभदायक सूक्ष्मजीव बढ़ाती है और जड़ों को बिना जलाए पौधों को संतुलित पोषण देती है।',
      },
      {
        term: 'नीम खली (Neem Cake)',
        def: 'नीम खली कोल्ड-प्रेस नीम के बीजों का सूखा जैविक अंश है। यह मिट्टी को पोषण देने के साथ दीमक, फंगस और जड़ों के कीटों से प्राकृतिक सुरक्षा देती है।',
      },
      {
        term: 'सरसों खली (Mustard Cake)',
        def: 'सरसों खली एक प्राकृतिक 4-1-1 NPK जैविक खाद है, जिसे पानी में भिगोकर गुलाब, गुड़हल, मोगरा और मौसमी फूलों के लिए असरदार लिक्विड टॉनिक बनाया जाता है।',
      },
      {
        term: 'कोल्ड-प्रेस्ड नीम ऑयल',
        def: 'कोल्ड-प्रेस्ड नीम ऑयल शुद्ध वनस्पति अर्क है, जिसे पानी और हल्के साबुन में मिलाकर पत्तियों पर स्प्रे करने से मिलीबग, माहू और सफेद मक्खी से सुरक्षित राहत मिलती है।',
      },
    ],
    faqTitle: 'पौधों, खाद और डिलीवरी से जुड़े आम सवाल',
    faqSub: '₹99 वीडियो चेकअप, केमिकल-फ्री खाद, इंदौर माली विजिट और पैन-इंडिया शिपिंग के सीधे जवाब।',
    faqs: [
      {
        id: 'faq-1',
        q: '₹99 लाइव वीडियो गार्डन चेकअप में क्या होता है?',
        a: 'आपको WhatsApp Video या Google Meet पर 15 मिनट की 1-ऑन-1 जांच मिलती है। हम मिट्टी की नमी, ड्रेनेज, कीट और धूप की स्थिति देखकर WhatsApp पर लिखित ऑर्गेनिक केयर शेड्यूल भेजते हैं।',
      },
      {
        id: 'faq-2',
        q: 'क्या सभी खाद और उपाय 100% केमिकल-फ्री हैं?',
        a: 'हाँ। हमारी वर्मीकम्पोस्ट, नीम खली, सरसों खली, नीम ऑयल और कोकोपीट में यूरिया, DAP या रासायनिक कीटनाशक नहीं होते — ये बच्चों, पालतू जानवरों और किचन पौधों के लिए सुरक्षित हैं।',
      },
      {
        id: 'faq-3',
        q: 'इंदौर में 15-दिन की होम माली सेवा किन इलाकों में है?',
        a: 'हमारी टीम विजय नगर, पलासिया, साकेत नगर, महालक्ष्मी नगर, स्कीम 78, बिचौली मर्दाना, कनाड़िया रोड, बायपास टाउनशिप और आसपास के सभी 452xxx क्षेत्रों में आती है।',
      },
      {
        id: 'faq-4',
        q: 'क्या आप इंदौर के बाहर लाइव पौधे भेजते हैं?',
        a: 'हाँ, 95+ मजबूत भारतीय पौधे कोको-प्लग इको पैक में 3–5 कार्य दिवसों में पैन-इंडिया भेजे जाते हैं। कांच के बाउल वाले नाज़ुक पौधे केवल इंदौर (452xxx) में हैंड-डिलीवर होते हैं।',
      },
      {
        id: 'faq-5',
        q: 'क्या ₹99 परामर्श स्लॉट रीशेड्यूल हो सकता है?',
        a: 'हाँ, निर्धारित समय से 4 घंटे पहले WhatsApp (+91 7610232411) या ईमेल पर मैसेज करके एक बार मुफ्त में स्लॉट बदल सकते हैं। बुकिंग नॉन-रिफंडेबल है।',
      },
      {
        id: 'faq-6',
        q: 'शिपिंग चार्ज और रिटर्न/रिफंड नीति क्या है?',
        a: 'इंदौर व देशभर में शिपिंग ₹39 से शुरू होकर शहर/वज़न अनुसार लगती है और ₹699+ पर बिल्कुल फ्री है। लाइव पौधे व खाद नाशवान उत्पाद होने से ऑर्डर फाइनल सेल हैं (रिटर्न/रिफंड उपलब्ध नहीं)।',
      },
    ],
    updatedLabel: 'अपडेट: 22 दिसंबर 2026',
  },
  hinglish: {
    eyebrow: 'Quick Answers & Care Guide',
    tableTitle: 'Aapke Garden Ke Liye Kaun-si Mali India Service Sahi Hai?',
    tableSub: 'Organic khaad, live plants, ₹99 video consult aur Indore home mali visit ki seedhi tulna.',
    headers: ['Service / Product', 'Price (INR)', 'Delivery / Area', 'Best For'],
    rows: [
      ['Pure Organic Khaad & Combos', '₹149 – ₹699+', 'Pan-India 3–5 din (Free ₹699+)', 'Flowering, indoor growth & pest control'],
      ['Live Indian Nursery Plants', '₹79 – ₹1,500', '95+ Pan-India; fragile Indore me', 'Balcony, puja, Vastu & indoor setup'],
      ['1-on-1 Live Video Plant Clinic', '₹99 / 15 min', 'All India (WhatsApp / Meet)', 'Yellow leaves, mealybugs, bud drop & soil'],
      ['Indore Home Gardener Visit', 'From ₹199', 'Indore 452xxx (Same/Next-Day)', '15-day ya monthly pruning, repotting & care'],
    ],
    glossaryTitle: 'Zaroori Organic Khaad Terms Seedhe Bhasha Me',
    glossary: [
      {
        term: 'Vermicompost',
        def: 'Vermicompost kenchuon se bani shuddh, smell-free organic khaad hai. Yeh gamle ki mitti ko loose aur microbe-rich banati hai bina jadon ko jalaye.',
      },
      {
        term: 'Neem Khali (Neem Cake)',
        def: 'Neem Khali cold-press neem seeds ka dry organic powder hai. Yeh poshan ke saath mitti ke keerhe, fungus gnats aur root pests se natural suraksha deta hai.',
      },
      {
        term: 'Sarso Khali (Mustard Cake)',
        def: 'Sarso Khali ek 4-1-1 NPK organic oilcake hai jise paani me bhigokar gulab, gudhal, mogra aur flowering plants ke liye liquid bloom tonic banate hain.',
      },
      {
        term: 'Cold-Pressed Neem Oil',
        def: 'Cold-Pressed Neem Oil pure botanical extract hai jise paani aur mild soap ke saath pattiyon par spray karke mealybugs, aphids aur whiteflies control hote hain.',
      },
    ],
    faqTitle: 'Plants, Khaad Aur Delivery Se Jude Aam Sawaal',
    faqSub: '₹99 consultations, chemical-free khaad, Indore visits aur Pan-India shipping ke seedhe jawab.',
    faqs: [
      {
        id: 'faq-1',
        q: '₹99 Live Video Garden Checkup me kya hota hai?',
        a: 'WhatsApp Video ya Google Meet par 15 minute ki 1-on-1 call milti hai. Hum mitti, drainage, keet aur dhoop live check karke WhatsApp par written organic care schedule bhejte hain.',
      },
      {
        id: 'faq-2',
        q: 'Kya sabhi khaad aur remedies 100% chemical-free hain?',
        a: 'Haan. Hamari Vermicompost, Neem Khali, Sarso Khali, Neem Oil aur Coco Peat me urea, DAP ya chemical pesticide bilkul nahi hota — bachchon, pets aur kitchen plants ke liye safe.',
      },
      {
        id: 'faq-3',
        q: 'Indore me 15-Day Home Mali service kahan milti hai?',
        a: 'Hamari team Vijay Nagar, Palasia, Saket Nagar, Mahalaxmi Nagar, Scheme 78, Bicholi Mardana, Kanadia Road, Bypass townships aur aaspaas ke 452xxx areas cover karti hai.',
      },
      {
        id: 'faq-4',
        q: 'Kya live Indian plants Indore ke bahar deliver hote hain?',
        a: 'Haan, 95+ hardy Indian plants coco-plug eco pack me 3–5 business days me Pan-India jaate hain. Glass-bowl aur bade fruit tubs sirf Indore (452xxx) me hand-deliver hote hain.',
      },
      {
        id: 'faq-5',
        q: '₹99 consultation slot reschedule kar sakte hain kya?',
        a: 'Haan, slot se 4 ghante pehle WhatsApp (+91 7610232411) ya email karke ek baar free reschedule kar sakte hain. Bookings non-refundable hoti hain.',
      },
      {
        id: 'faq-6',
        q: 'Shipping charges aur return/refund policy kya hai?',
        a: 'Delivery ₹39 (Indore) se shuru hokar city/weight ke hisab se lagti hai aur ₹699+ orders par bilkul FREE hai. Perishable live plants aur khaad final sale hain (no return/refund).',
      },
    ],
    updatedLabel: 'Updated Dec 22, 2026',
  },
};

export const HomeAeoSection: React.FC = () => {
  const { lang } = useLanguage();
  const c = AEO_COPY[lang];

  return (
    <section
      aria-labelledby="quick-answers-heading"
      className="border-t border-[#DCD6C8] bg-[#EDEAE0]/40 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Service & Product Comparison Table */}
        <div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A84A2D]">
                <Table2 className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                {c.eyebrow}
              </span>
              <h2
                id="quick-answers-heading"
                className="mt-1 font-serif text-2xl font-medium text-[#0C472D] sm:text-3xl"
              >
                {c.tableTitle}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#4A5951]">{c.tableSub}</p>
            </div>
            <time
              dateTime="2026-12-22"
              className="shrink-0 text-[11px] font-medium text-[#4A5951]"
            >
              {c.updatedLabel}
            </time>
          </div>

          <div className="mt-4 overflow-x-auto rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] shadow-xs">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-[13px]">
              <thead className="bg-[#0C472D] text-[#F7F5EE]">
                <tr>
                  {c.headers.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold tracking-wide">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6C8]/80 text-[#1C2621]">
                {c.rows.map((row) => (
                  <tr key={row[0]} className="hover:bg-[#F7F5EE]/70">
                    <td className="px-4 py-3 font-serif text-sm font-semibold text-[#0C472D]">
                      {row[0]}
                    </td>
                    <td className="px-4 py-3 font-semibold whitespace-nowrap">{row[1]}</td>
                    <td className="px-4 py-3 text-[#4A5951]">{row[2]}</td>
                    <td className="px-4 py-3 text-[#4A5951]">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Definition List Glossary */}
        <div>
          <h2
            id="organic-glossary"
            className="inline-flex items-center gap-2 font-serif text-xl font-medium text-[#0C472D] sm:text-2xl"
          >
            <BookOpen className="h-5 w-5 text-[#A84A2D]" strokeWidth={1.6} />
            {c.glossaryTitle}
          </h2>
          <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.glossary.map((item) => (
              <div key={item.term} className="courtyard-card rounded-2xl p-4">
                <dt className="font-serif text-base font-semibold text-[#0C472D]">{item.term}</dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[#4A5951]">{item.def}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visible FAQ Q&A Grid */}
        <div>
          <h2
            id="frequently-asked-questions"
            className="inline-flex items-center gap-2 font-serif text-2xl font-medium text-[#0C472D] sm:text-3xl"
          >
            <HelpCircle className="h-5 w-5 text-[#DF9D26]" strokeWidth={1.7} />
            {c.faqTitle}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#4A5951]">{c.faqSub}</p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {c.faqs.map((faq) => (
              <details
                key={faq.id}
                open
                className="courtyard-card group rounded-2xl p-4 sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                  <h3
                    id={faq.id}
                    className="font-serif text-base font-semibold leading-snug text-[#0C472D]"
                  >
                    {faq.q}
                  </h3>
                  <ChevronDown
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5951] transition-transform group-open:rotate-180"
                    strokeWidth={1.8}
                  />
                </summary>
                <p className="mt-2.5 text-xs leading-relaxed text-[#4A5951] sm:text-[13px]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
