import type { Language } from './LanguageContext';

export interface VastuSpot {
  id: 'puja' | 'desk' | 'entrance' | 'griha-pravesh';
  label: string;
  direction: string;
  meaning: string;
  careNote: string;
  plantIds: string[];
}

export interface AushadhiItem {
  productId: string;
  title: string;
  useBadge: string;
  traditionUse: string;
}

export interface CulturalBundle {
  ui: {
    ambassadorEyebrow: string;
    ambassadorTitle: string;
    ambassadorDesc: string;
    ambassadorFollowersBadge: string;
    didiRole: string;
    didiLine: string;
    bhaiyaRole: string;
    bhaiyaLine: string;
    ambassadorCtaConsult: string;
    ambassadorCtaInsta: string;

    vastuEyebrow: string;
    vastuTitle: string;
    vastuDesc: string;
    vastuViewBtn: string;
    vastuPricePrefix: string;

    aushadhiEyebrow: string;
    aushadhiTitle: string;
    aushadhiDesc: string;
    aushadhiVoice: string;
    aushadhiBtn: string;

    budgetEyebrow: string;
    budgetTitle: string;
    budgetDesc: string;
    saverBadge: string;
    saverTitle: string;
    saverDesc: string;
    saverFormulaTitle: string;
    saverFormula: string;
    saverItemsLabel: string;
    shagunBadge: string;
    shagunTitle: string;
    shagunDesc: string;
    shagunOccasions: string[];
    shagunBtn: string;

    pollinatorEyebrow: string;
    pollinatorTitle: string;
    pollinatorDesc: string;
    pollinatorTags: string[];
  };
  vastuSpots: VastuSpot[];
  aushadhiItems: AushadhiItem[];
  saverIds: string[];
  shagunIds: string[];
  pollinatorIds: string[];
}

const CULTURAL_DATA: Record<Language, CulturalBundle> = {
  en: {
    ui: {
      ambassadorEyebrow: 'As Loved Across India • @mali_india777',
      ambassadorTitle: 'The Trusted Faces Behind 2.2M+ Monthly Views',
      ambassadorDesc:
        'Millions across India and abroad recognize our practical conversations online. Every question raised in your home balcony meets clear, chemical-free horticultural answers.',
      ambassadorFollowersBadge: '72.7K+ Instagram Family • 200+ Indore Homes',
      didiRole: 'Home Gardener Voice',
      didiLine:
        '“Why do Holy Basil leaves droop in winter or flower buds fall before blooming?”',
      bhaiyaRole: 'Botanical Specialist • Indore',
      bhaiyaLine:
        '“Clear answers: root aeration, 1-inch RO water, pure cow-manure compost, and sunset neem oil — zero harsh salts.”',
      ambassadorCtaConsult: 'Talk to Us Live (₹99)',
      ambassadorCtaInsta: 'Watch Reels @mali_india777',

      vastuEyebrow: 'Vastu & Auspicious Placement',
      vastuTitle: 'Vastu Compass: Choose by Sacred Corner & Entrance',
      vastuDesc:
        'From a rented apartment East window to a family courtyard, match authentic Indian Vastu species to light and direction.',
      vastuViewBtn: 'Quick View',
      vastuPricePrefix: 'From',

      aushadhiEyebrow: 'Grandmother’s Kitchen Pharmacy',
      aushadhiTitle: 'Everyday Balcony Medicinal & Culinary Herbs',
      aushadhiDesc:
        'Grow pesticide-free aromatics and traditional wellness herbs within arm’s reach of your stove—starting at ₹89.',
      aushadhiVoice: 'Picked straight from chemical-free home pots for daily teas, tempering & skin care.',
      aushadhiBtn: 'Inspect & Care Guide',

      budgetEyebrow: 'Every Budget & Milestone',
      budgetTitle: 'From ₹99 Balcony Savers to Living Housewarming Gifts',
      budgetDesc:
        'Pure gardening belongs in every home—start affordably on a compact windowsill or gift a timeless living plant instead of plastic bouquets.',
      saverBadge: 'Everyday Value • ₹99 – ₹299',
      saverTitle: 'Smart Balcony Starter Bundles',
      saverDesc:
        'Hard-wearing breathable Coco-Plug starters plus pure sieve-cleaned compost with zero fake filler.',
      saverFormulaTitle: 'Homeowners’ Golden 50:30:20 Potting Formula',
      saverFormula: '50% Garden Red Soil + 30% Pure Vermicompost & Neem Cake + 20% Washed Coco Peat',
      saverItemsLabel: 'Tap to inspect starter picks:',
      shagunBadge: 'Living Green Blessing • Gifts',
      shagunTitle: 'Auspicious Living Gifts Instead of Wilting Bouquets',
      shagunDesc:
        'For housewarmings, weddings, promotions, and festive visits—gift thriving Bamboo bowls, Kuber Jade, or sacred Holy Basil paired with organic food.',
      shagunOccasions: ['Housewarming Blessing', 'Wedding & Festive Keepsake', 'Office Desk Prosperity'],
      shagunBtn: 'Explore Living Gifts',

      pollinatorEyebrow: 'Indian Nature & Native Bees Promise',
      pollinatorTitle: 'Bring Back Butterflies, Sparrows & Beneficial Bees',
      pollinatorDesc:
        'Synthetic sprays silently drive backyard pollinators away. These nectar-rich Indian blooms nourish native butterflies, sunbirds & honeybees while thriving on pure cow-manure humus.',
      pollinatorTags: ['100% Neonicotinoid-Free Soil', 'Native Butterfly Nectar', 'Gau-Manure Vermicompost'],
    },
    vastuSpots: [
      {
        id: 'puja',
        label: 'North-East & Puja',
        direction: 'Ishan Kon (NE) • Morning Sun',
        meaning: 'Clarity, daily morning devotion & uplifting botanical fragrance.',
        careNote: 'Prefers 3–4 hours of clean morning daylight & light airy drainage.',
        plantIds: ['rama-tulsi', 'krishna-tulsi', 'parijat-harsingar', 'shankhpushpi-creeper'],
      },
      {
        id: 'desk',
        label: 'Study & Wealth Corner',
        direction: 'East / North Indoor • Filtered Light',
        meaning: 'Calm workspace focus, clean indoor air & harmonious prosperity.',
        careNote: 'Keep Lucky Bamboo in 1 inch RO water; water Jade sparingly once topsoil dries.',
        plantIds: ['lucky-bamboo-glass-bowl', 'jade-kuber-plant', 'golden-money-plant'],
      },
      {
        id: 'entrance',
        label: 'Main Gate & Balcony',
        direction: 'Front Entry • Warm Sunlight',
        meaning: 'Welcoming fragrance and resilient greenery guarding your threshold.',
        careNote: 'Prune spent blooms bi-weekly and mulch topsoil during warm months.',
        plantIds: ['shami-plant', 'bela-mogra-double', 'ashoka-sapling'],
      },
      {
        id: 'griha-pravesh',
        label: 'Housewarming Ceremony',
        direction: 'Courtyard & Prayer Veranda',
        meaning: 'Traditional auspicious greenery celebrating new family beginnings.',
        careNote: 'Pair hardy saplings with Pure Vermicompost for strong post-transplant roots.',
        plantIds: ['bel-patra-sapling', 'maghai-paan-bel', 'blue-aparajita'],
      },
    ],
    aushadhiItems: [
      {
        productId: 'rama-tulsi',
        title: 'Rama Tulsi (Holy Basil)',
        useBadge: 'Morning Herbal Brew',
        traditionUse: 'Fresh aromatic leaves brewed daily in ginger tea and traditional kadha.',
      },
      {
        productId: 'meethi-neem-kadi-patta',
        title: 'Grafted Curry Leaf',
        useBadge: 'Kitchen Tempering',
        traditionUse: 'Fragrant crisp leaflets for authentic sizzling tempering and infused hair oil.',
      },
      {
        productId: 'giloy-guduchi-vine',
        title: 'Heart-Leaf Giloy Vine',
        useBadge: 'Seasonal Resilience',
        traditionUse: 'Hardy backyard climber grown on balcony railings without chemical sprays.',
      },
      {
        productId: 'patharchatta-plant',
        title: 'Patharchatta Leaf Herb',
        useBadge: 'Zero-Fuss Succulent',
        traditionUse: 'Traditional household wellness succulent needing minimal water on any sill.',
      },
      {
        productId: 'meethi-tulsi-stevia',
        title: 'Natural Sweet Stevia',
        useBadge: 'Zero-Sugar Leaf',
        traditionUse: 'Naturally sweet herbal leaf that sweetens warm masala chai without refined sugar.',
      },
      {
        productId: 'ajwain-oregano-leaf',
        title: 'Carom / Ajwain Leaf',
        useBadge: 'Crisp Fritters & Tea',
        traditionUse: 'Velvety spicy-aromatic leaves for homemade pakoras and warming infusions.',
      },
    ],
    saverIds: ['rama-tulsi', 'desi-vegetable-seed-pack', 'vermicompost-neem-blend'],
    shagunIds: ['lucky-bamboo-glass-bowl', 'jade-kuber-plant', 'blue-aparajita'],
    pollinatorIds: ['blue-aparajita', 'parijat-harsingar', 'motia-mogra', 'red-panchmukhi-gudhal'],
  },
  hi: {
    ui: {
      ambassadorEyebrow: 'पूरे भारत की जानी-पहचानी जोड़ी • @mali_india777',
      ambassadorTitle: '22 लाख+ मासिक व्यूज़ के पीछे आपका अपना माली इंडिया परिवार',
      ambassadorDesc:
        'देश-विदेश के लाखों पौधा-प्रेमी हमें हमारे रील्स और इन दोनों चेहरों से पहचानते हैं। अब वही सच्चा, रसायन-मुक्त मार्गदर्शन सीधे आपकी बालकनी और बगीचे के लिए वेबसाइट पर उपलब्ध है।',
      ambassadorFollowersBadge: '72.7K+ इंस्टाग्राम परिवार • इंदौर के 200+ घर',
      didiRole: 'गृहिणी व पौधा-प्रेमी आवाज़',
      didiLine:
        '“भैया, मेरी तुलसी सर्दी में क्यों मुरझा रही है और गुलाब की कलियां खिलने से पहले क्यों गिर जाती हैं?”',
      bhaiyaRole: 'माली इंडिया विशेषज्ञ • इंदौर',
      bhaiyaLine:
        '“हर समस्या का सीधा कारण, असली गोबर-नीम खाद की सही मात्रा और शाम का जैविक नीम स्प्रे — बिना किसी नकली केमिकल के।”',
      ambassadorCtaConsult: '₹99 लाइव सलाह बुक करें',
      ambassadorCtaInsta: '@mali_india777 पर रील्स देखें',

      vastuEyebrow: 'भारतीय वास्तु व शुभ दिशा गाइड',
      vastuTitle: 'गृह-वास्तु कम्पास: शुभ दिशा व स्थान के अनुसार पौधे चुनें',
      vastuDesc:
        'चाहे किराए के फ्लैट की पूर्व खिड़की हो या बंगले का मुख्य आंगन — अपनी दिशा और धूप के हिसाब से सही पवित्र व शुभ पौधे चुनें।',
      vastuViewBtn: 'देखभाल व कीमत देखें',
      vastuPricePrefix: 'शुरुआत:',

      aushadhiEyebrow: 'दादी-नानी की बालकनी औषधालय',
      aushadhiTitle: 'रसोई व दैनिक सेहत के लिए ताज़ी औषधीय जड़ी-बूटियां',
      aushadhiDesc:
        'बिना किसी स्प्रे के अपने किचन के बाहर शुद्ध काढ़ा, तड़का और आयुर्वेदिक पत्तियां उगाएं — मात्र ₹89 से शुरुआत।',
      aushadhiVoice: 'हर मध्यमवर्गीय और बड़े घर की बालकनी के लिए रसायन-मुक्त पारंपरिक खजाना।',
      aushadhiBtn: 'पौधा व उपयोग देखें',

      budgetEyebrow: 'हर घर बजट व शुभ उपहार',
      budgetTitle: '₹99 बालकनी सेवर से लेकर गृह-प्रवेश ग्रीन शगुन उपहार तक',
      budgetDesc:
        'कम बजट में घर की छत पर शुद्ध शुरुआत करें या शादी-गृहप्रवेश पर 2 दिन में मुरझाने वाले प्लास्टिक गुलदस्ते के बदले जीवित शुभ पौधा भेंट करें।',
      saverBadge: 'मध्यमवर्गीय बजट बचत • ₹99 – ₹299',
      saverTitle: 'किफायती बालकनी स्टार्टर व घर पर मिट्टी फॉर्मूला',
      saverDesc:
        'महंगी विदेशी मिट्टी छोड़ें — हमारे शुद्ध कोको-प्लग पौधे व असली गोबर-नीम खाद के साथ घर की बगिया शुरू करें।',
      saverFormulaTitle: 'घर पर गमले की मिट्टी बनाने का सुनहरा 50:30:20 नियम',
      saverFormula: '50% बगीचे की मिट्टी + 30% शुद्ध वर्मीकम्पोस्ट व नीम खली + 20% धुला कोकोपीट',
      saverItemsLabel: 'किफायती उत्पाद देखने के लिए टैप करें:',
      shagunBadge: 'ग्रीन शगुन • जीवित आशीर्वाद भेंट',
      shagunTitle: 'शादी, गृह-प्रवेश व त्योहारों पर मुरझाने वाले फूल नहीं, जीवित शुभ पौधे भेंट करें',
      shagunDesc:
        'नए घर की शुरुआत, माता-पिता के सम्मान या कॉर्पोरेट दिवाली पर लकी बैंबू बाउल, कुबेर जेड और अपराजिता के यादगार ग्रीन शगुन चुनें।',
      shagunOccasions: ['गृह-प्रवेश व पूजा भेंट', 'शादी व वर्षगांठ शगुन', 'ऑफिस डेस्क समृद्धि'],
      shagunBtn: 'ग्रीन शगुन उपहार देखें',

      pollinatorEyebrow: 'तितली, चिड़िया व गौ-आधारित प्रकृति संकल्प',
      pollinatorTitle: 'शहरी बालकनी में फिर से तितलियां, भंवरे और गौरैया बुलाएं',
      pollinatorDesc:
        'जहरीले केमिकल स्प्रे हमारे आंगन से तितलियां व मधुमक्खियां भगा देते हैं। शुद्ध गोबर खाद में पले ये देसी नेक्टर-युक्त फूल प्रकृति और परागण को फिर जीवित करते हैं।',
      pollinatorTags: ['शून्य रासायनिक कीटनाशक', 'देसी तितली-मधुमक्खी फूल', 'शुद्ध गौ-आधारित वर्मीकम्पोस्ट'],
    },
    vastuSpots: [
      {
        id: 'puja',
        label: 'ईशान कोण / पूजा घर',
        direction: 'उत्तर-पूर्व • सुबह की पवित्र धूप',
        meaning: 'घर में शांति, सकारात्मक ऊर्जा और प्रातः आरती के ताजे फूल-पत्तियां।',
        careNote: 'सुबह की 3–4 घंटे धूप व अच्छी जल निकासी वाली मिट्टी सबसे उत्तम है।',
        plantIds: ['rama-tulsi', 'krishna-tulsi', 'parijat-harsingar', 'shankhpushpi-creeper'],
      },
      {
        id: 'desk',
        label: 'ऑफिस / स्टडी व धन कोना',
        direction: 'पूर्व या उत्तर इंडोर • छनी रोशनी',
        meaning: 'काम में एकाग्रता, साफ इनडोर हवा और आर्थिक व मानसिक संतुलन।',
        careNote: 'लकी बैंबू में केवल 1 इंच आरओ पानी रखें; कुबेर जेड में मिट्टी सूखने पर ही पानी दें।',
        plantIds: ['lucky-bamboo-glass-bowl', 'jade-kuber-plant', 'golden-money-plant'],
      },
      {
        id: 'entrance',
        label: 'मुख्य द्वार व बालकनी',
        direction: 'प्रवेश द्वार • सुबह की धूप',
        meaning: 'शुभ स्वागत, शाम की दिव्य सुगंध और मजबूत वास्तु सुरक्षा।',
        careNote: 'सूखे फूल नियमित तोड़ें और हर 20 दिन में 2 मुट्ठी शुद्ध नीम-वर्मीकम्पोस्ट डालें।',
        plantIds: ['shami-plant', 'bela-mogra-double', 'ashoka-sapling'],
      },
      {
        id: 'griha-pravesh',
        label: 'गृह-प्रवेश व शुभ कार्य',
        direction: 'आंगन व तुलसी चौरा',
        meaning: 'नए घर, दुकान या पारिवारिक शुभ अवसर के लिए चिरस्थायी मंगल पौधे।',
        careNote: 'नए रोपण के साथ शुद्ध नीम खली व केंचुआ खाद जरूर मिलाएं ताकि जड़ें मजबूत बनें।',
        plantIds: ['bel-patra-sapling', 'maghai-paan-bel', 'blue-aparajita'],
      },
    ],
    aushadhiItems: [
      {
        productId: 'rama-tulsi',
        title: 'रामा तुलसी',
        useBadge: 'प्रातः काढ़ा व चाय',
        traditionUse: 'अदरक-तुलसी की चाय और रोजाना के हर्बल काढ़े के लिए शुद्ध हरी पत्तियां।',
      },
      {
        productId: 'meethi-neem-kadi-patta',
        title: 'मीठी नीम (कड़ी पत्ता)',
        useBadge: 'रसोई तड़का व बाल तेल',
        traditionUse: 'रोज के तड़के, सांभर व घर में बने नारियल हेयर ऑयल के लिए सुगंधित पत्तियां।',
      },
      {
        productId: 'giloy-guduchi-vine',
        title: 'असली गिलोय बेल',
        useBadge: 'मौसमी रोग प्रतिरोधक',
        traditionUse: 'बिना केमिकल के बालकनी ग्रिल पर बढ़ने वाली पारंपरिक आयुर्वेदिक बेल।',
      },
      {
        productId: 'patharchatta-plant',
        title: 'पत्थरचट्टा पौधा',
        useBadge: 'सरल घरेलू औषधि',
        traditionUse: 'बहुत कम पानी में किसी भी खिड़की पर बढ़ने वाला प्रसिद्ध घरेलू पौधा।',
      },
      {
        productId: 'meethi-tulsi-stevia',
        title: 'मीठी तुलसी (स्टीविया)',
        useBadge: 'बिना चीनी मिठास',
        traditionUse: 'शुद्ध प्राकृतिक मीठी पत्ती जो चाय या काढ़े को बिना शक्कर मीठा बनाती है।',
      },
      {
        productId: 'ajwain-oregano-leaf',
        title: 'अजवाइन पत्ता (ओरेगैनो)',
        useBadge: 'पाचन व पकौड़े',
        traditionUse: 'पकौड़ों व पाचक देसी काढ़े के लिए सुगंधित मखमली पत्तियां।',
      },
    ],
    saverIds: ['rama-tulsi', 'desi-vegetable-seed-pack', 'vermicompost-neem-blend'],
    shagunIds: ['lucky-bamboo-glass-bowl', 'jade-kuber-plant', 'blue-aparajita'],
    pollinatorIds: ['blue-aparajita', 'parijat-harsingar', 'motia-mogra', 'red-panchmukhi-gudhal'],
  },
  hinglish: {
    ui: {
      ambassadorEyebrow: 'Pure India Ki Favourite Jodi • @mali_india777',
      ambassadorTitle: '2.2M+ Monthly Views Ke Peeche Aapke Apne Mali India Guides',
      ambassadorDesc:
        'Aapne hum dono ko Instagram reels me paudhon ke asli nuskhe batate hue dekha hoga. Ab wahi bharosemand organic guidance, asli gobar khaad aur ₹99 live clinic sidha is website par hai!',
      ambassadorFollowersBadge: '72.7K+ Insta Parivaar • 200+ Indore Ghar',
      didiRole: 'Aapki Balcony Saathi',
      didiLine:
        '“Bhaiya, meri Tulsi sardi me kyu sookh rahi hai aur Gudhal ki kaliyan khilne se pehle kyu gir jaati hain?”',
      bhaiyaRole: 'Mali India Expert • Indore',
      bhaiyaLine:
        '“Har paudhe ki dikkat ka asli reason, zero-kachra gobar vermicompost aur shaam ka cold-pressed neem spray — bina fake chemicals ke!”',
      ambassadorCtaConsult: '₹99 Live Call Book Karein',
      ambassadorCtaInsta: 'Reels Dekhein @mali_india777',

      vastuEyebrow: 'Griha-Vastu & Shubh Disha Compass',
      vastuTitle: 'Apne Ghar Ki Disha Aur Jagah Ke Hisab Se Shubh Paudhe Chunein',
      vastuDesc:
        'Chahe rented 2BHK balcony ki khidki ho ya bungalow ka bada aangan — sahi direction aur dhoop ke mutabik shubh paudha pick karein.',
      vastuViewBtn: 'Quick View & Price',
      vastuPricePrefix: 'Start:',

      aushadhiEyebrow: 'Dadi-Nani Balcony Aushadhalaya',
      aushadhiTitle: 'Roz Ki Chai, Tadka Aur Sehat Ke Desi Paudhe',
      aushadhiDesc:
        'Apni kitchen ke bilkul paas chemical-free Tulsi, Kadi Patta, Giloy, Patharchatta & Stevia ugaayein — sirf ₹89 se shuru.',
      aushadhiVoice: 'Har middle-class aur modern ghar ki balcony me rakhne layak asardar desh-desi paudhe.',
      aushadhiBtn: 'Care & Buy Dekhein',

      budgetEyebrow: 'Middle Class Se Luxury Sabhi Ke Liye',
      budgetTitle: '₹99 Balcony Savers Se Lekar Griha-Pravesh Green Shagun Tak',
      budgetDesc:
        'Kam budget me ₹99–₹299 se asaan shuruat karein ya shaadi-housewarming par 2 din me sookhne wale guldaste ki jagah zinda shubh paudha gift dein.',
      saverBadge: 'Har Ghar Budget Saver • ₹99 – ₹299',
      saverTitle: 'Smart Balcony Starters + Ghar Par Mitti Banane Ka Tarika',
      saverDesc:
        'Mehenge imported mix chhodein — hamare Coco-Plug paudhe aur Asli Zero-Kachra Khaad ke saath saste me bada garden banayein.',
      saverFormulaTitle: 'Ghar Par Gamla Taiyar Karne Ka Best 50:30:20 Formula',
      saverFormula: '50% Garden Mitti + 30% Asli Vermicompost & Neem Khali + 20% Washed Coco Peat',
      saverItemsLabel: 'Budget starters par click karein:',
      shagunBadge: 'Green Shagun • Zinda Blessing Gift',
      shagunTitle: 'Griha Pravesh & Shaadi Par Phool-Guldasta Nahi, Zinda Shubh Paudha Gift Karein',
      shagunDesc:
        'Housewarming, Mummy-Papa ke gift, ya festival par yaadgaar Lucky Bamboo Bowl, Kuber Jade aur Blue Aparajita ke living shagun bhejein.',
      shagunOccasions: ['Griha Pravesh & Puja Shagun', 'Wedding & Anniversary Gift', 'Office Desk Barkat'],
      shagunBtn: 'Shagun Picks Dekhein',

      pollinatorEyebrow: 'Titali-Madhumakkhi & Gau-Prakriti Promise',
      pollinatorTitle: 'Apni Balcony Par Wapas Titaliyan, Bhanwre Aur Chidiya Bulayein',
      pollinatorDesc:
        'Tez chemical dawaiyan prakriti ki chhoti titaliyon aur bees ko khatam kar deti hain. Asli gobar khaad se ugaye ye desi phool ghar me prakriti ki raunak laate hain.',
      pollinatorTags: ['Zero Chemical Spray', 'Desi Butterfly Flowers', 'Pure Gau-Vermicompost'],
    },
    vastuSpots: [
      {
        id: 'puja',
        label: 'Puja Ghar / Ishan Kon',
        direction: 'North-East • Subah Ki Dhoop',
        meaning: 'Ghar me shanti, subah ki puja ke taaze phool aur positive aangan energy.',
        careNote: 'Subah 3–4 ghante ki dhoop aur drainage wala gamla best rehta hai.',
        plantIds: ['rama-tulsi', 'krishna-tulsi', 'parijat-harsingar', 'shankhpushpi-creeper'],
      },
      {
        id: 'desk',
        label: 'Study & Wealth Desk',
        direction: 'East / North Indoor • Filtered Light',
        meaning: 'Kaam me focus, indoor clean air aur ghar/office me barkat ka symbol.',
        careNote: 'Lucky Bamboo me sirf 1 inch RO water rakhein; Jade ko mitti sookhne par hi paani dein.',
        plantIds: ['lucky-bamboo-glass-bowl', 'jade-kuber-plant', 'golden-money-plant'],
      },
      {
        id: 'entrance',
        label: 'Main Gate & Balcony',
        direction: 'Front Entry • Warm Sunlight',
        meaning: 'Darwaze par khushboodar welcome aur shubh Shami-Ashoka suraksha.',
        careNote: 'Purane phool kaatte rahein aur har 20 din me 2 mutthi Asli Khaad milayein.',
        plantIds: ['shami-plant', 'bela-mogra-double', 'ashoka-sapling'],
      },
      {
        id: 'griha-pravesh',
        label: 'Griha Pravesh Blessing',
        direction: 'Aangan & Courtyard',
        meaning: 'Naye ghar ya dukaan ki shuruat par shubh paramparik paudhon ka aashirwad.',
        careNote: 'Shuruati growth ke liye jadon me Neem Khali & Vermicompost zaroor dein.',
        plantIds: ['bel-patra-sapling', 'maghai-paan-bel', 'blue-aparajita'],
      },
    ],
    aushadhiItems: [
      {
        productId: 'rama-tulsi',
        title: 'Rama Tulsi Ji',
        useBadge: 'Subah Kadha & Chai',
        traditionUse: 'Adrak-Tulsi wali rozana ki chai aur kadhe ke liye taaza shuddh pattiyan.',
      },
      {
        productId: 'meethi-neem-kadi-patta',
        title: 'Meethi Neem (Kadi Patta)',
        useBadge: 'Tadka & Hair Oil',
        traditionUse: 'Roz ke tadke aur ghar ke homemade coconut hair oil ke liye khushboodar leaves.',
      },
      {
        productId: 'giloy-guduchi-vine',
        title: 'Asli Giloy Bel',
        useBadge: 'Immunity Climber',
        traditionUse: 'Balcony grill par bina dawai ugane ke liye shaktishali aushadhi bel.',
      },
      {
        productId: 'patharchatta-plant',
        title: 'Patharchatta Plant',
        useBadge: 'Low-Care Gharelu Nuskha',
        traditionUse: 'Bahut kam paani aur chhoti khidki me aaram se chalne wala Ayurvedic paudha.',
      },
      {
        productId: 'meethi-tulsi-stevia',
        title: 'Meethi Tulsi (Stevia)',
        useBadge: 'Bina Cheeni Mithaas',
        traditionUse: 'Natural meethi patti jo herbal chai me bina cheeni mithaas ghol de.',
      },
      {
        productId: 'ajwain-oregano-leaf',
        title: 'Ajwain Leaf Pot',
        useBadge: 'Pakode & Kadha',
        traditionUse: 'Masaledar khushboo wali pattiyan jo chai aur snacks me kaam aati hain.',
      },
    ],
    saverIds: ['rama-tulsi', 'desi-vegetable-seed-pack', 'vermicompost-neem-blend'],
    shagunIds: ['lucky-bamboo-glass-bowl', 'jade-kuber-plant', 'blue-aparajita'],
    pollinatorIds: ['blue-aparajita', 'parijat-harsingar', 'motia-mogra', 'red-panchmukhi-gudhal'],
  },
};

export function getCulturalData(lang: Language): CulturalBundle {
  return CULTURAL_DATA[lang];
}
