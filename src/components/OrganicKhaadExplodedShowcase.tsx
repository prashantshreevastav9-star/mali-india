import React, { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  Eye,
  Layers,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { CORE_PRODUCTS as PRODUCTS } from '../data/coreProducts';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import type { Product } from '../types';

interface OrganicKhaadExplodedShowcaseProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

type LayerId = 'microbes' | 'humus' | 'pouch' | 'roots';

interface AnatomyLayer {
  id: LayerId;
  badge: string;
  title: string;
  detail: string;
  metric: string;
  side: 'left' | 'right';
}

const SHOWCASE_COPY: Record<
  Language,
  {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    sub: string;
    bgWordTop: string;
    bgWordBottom: string;
    explodeBtn: string;
    assembleBtn: string;
    scrollHint: string;
    addPackBtn: string;
    inspectBtn: string;
    priceTag: string;
    zeroSludgePill: string;
    layers: AnatomyLayer[];
  }
> = {
  en: {
    eyebrow: '6-Layer Anatomy • Scroll or Tap to Inspect',
    headingStart: 'Inside Every Pouch of',
    headingHighlight: 'Pure Vermicompost',
    sub: 'No charcoal dye, no sawdust, no municipal sludge. Explore the four aerated layers inside every ₹149 Mali India pack that revive root oxygen naturally.',
    bgWordTop: 'PURE',
    bgWordBottom: 'VERMICOMPOST',
    explodeBtn: 'Exploded View',
    assembleBtn: 'Assembled Pack',
    scrollHint: 'Scroll zooms macro camera • Tap any layer',
    addPackBtn: 'Add 1 kg Pouch — ₹149',
    inspectBtn: 'Dosage & Lab Details',
    priceTag: '₹149 · 1 kg Sealed Kraft Pouch',
    zeroSludgePill: 'Odour-Free Cow-Dung Humus',
    layers: [
      {
        id: 'microbes',
        badge: 'Layer 01',
        title: 'Living Soil Bio-Flora',
        detail: 'Beneficial bacteria & neem leaf microbes unlock bound NPK naturally.',
        metric: 'Zero foul smell',
        side: 'right',
      },
      {
        id: 'humus',
        badge: 'Layer 02',
        title: 'Sun-Cured Earthworm Castings',
        detail: 'Fine-sieved Eisenia fetida cow-dung granules — zero black dye.',
        metric: '3× Fine Sieved',
        side: 'left',
      },
      {
        id: 'pouch',
        badge: 'Layer 03',
        title: 'Moisture-Sealed 1 kg Pouch',
        detail: 'Ventilated freshness lock preserving natural microbes until pot use.',
        metric: 'Pan-India Safe Pack',
        side: 'right',
      },
      {
        id: 'roots',
        badge: 'Layer 04',
        title: 'Aerated Feeder-Root Matrix',
        detail: 'Porous humic earth builds dense white roots with zero hard crust.',
        metric: 'No Soil Baking',
        side: 'left',
      },
    ],
  },
  hi: {
    eyebrow: 'लेयर-दर-लेयर शुद्धता • स्क्रॉल या टैप करके देखें',
    headingStart: 'हर पैक के अंदर की',
    headingHighlight: 'असली केचुआ खाद',
    sub: 'कोई काला रंग नहीं, कोई लकड़ी बुरादा या नाली कीचड़ नहीं। देखें ₹149 के हर माली इंडिया पैक की 4 जीवित परतें जो जड़ों में तुरंत जान डालती हैं।',
    bgWordTop: 'शुद्ध',
    bgWordBottom: 'वर्मीकम्पोस्ट',
    explodeBtn: 'लेयर्स खोलें',
    assembleBtn: 'बंद पैक देखें',
    scrollHint: 'स्क्रॉल पर मैक्रो ज़ूम • किसी भी लेयर पर टैप करें',
    addPackBtn: '1 किलो पैक जोड़ें — ₹149',
    inspectBtn: 'खुराक व जांच विवरण',
    priceTag: '₹149 · 1 किग्रा सील्ड पैक',
    zeroSludgePill: 'गंध-रहित देसी गोबर ह्यूमस',
    layers: [
      {
        id: 'microbes',
        badge: 'परत 1',
        title: 'जीवित जैविक सूक्ष्मजीव',
        detail: 'लाभदायक जीवाणु व नीम पत्ती तत्व मिट्टी की प्राकृतिक ताकत जगाते हैं।',
        metric: 'बिल्कुल गंध-रहित',
        side: 'right',
      },
      {
        id: 'humus',
        badge: 'परत 2',
        title: 'धूप-शोधित गोबर ह्यूमस दाने',
        detail: 'तीन बार छना असली केंचुआ खाद — चारकोल या बुरादा मिलावट शून्य।',
        metric: '100% शुद्ध दाने',
        side: 'left',
      },
      {
        id: 'pouch',
        badge: 'परत 3',
        title: 'नमी-सुरक्षित 1 किग्रा पैक',
        detail: 'सील्ड पैकिंग जो पूरे भारत में डिलीवरी के बाद भी सूक्ष्मजीव जीवित रखे।',
        metric: 'पूरे भारत में डिलीवरी',
        side: 'right',
      },
      {
        id: 'roots',
        badge: 'परत 4',
        title: 'भुरभुरी सफेद जड़ निर्माण',
        detail: 'हवादार ह्यूमिक संरचना गमले को पत्थर बनने से रोकती है।',
        metric: 'तेज़ सफेद जड़ें',
        side: 'left',
      },
    ],
  },
  hinglish: {
    eyebrow: '6-Layer Anatomy • Scroll ya Tap Karke Dekhein',
    headingStart: 'Har Pouch Ke Andar Ka',
    headingHighlight: 'Shuddh Vermicompost',
    sub: 'Na kaala rang, na lakdi ka burada aur na kachre ki milawat. Dekhein sirf ₹149 wale har Mali India pack ke andar ki 4 asli layers.',
    bgWordTop: 'PURE',
    bgWordBottom: 'VERMICOMPOST',
    explodeBtn: 'Exploded View',
    assembleBtn: 'Band Pack',
    scrollHint: 'Scroll par macro camera zoom • Layer par tap karein',
    addPackBtn: '1 kg Pack Bag Me Daalein — ₹149',
    inspectBtn: 'Dosage & Purity Details',
    priceTag: '₹149 · 1 kg Sealed Pack',
    zeroSludgePill: 'Odour-Free Desi Cow Dung',
    layers: [
      {
        id: 'microbes',
        badge: 'Layer 01',
        title: 'Living Soil Bio-Flora',
        detail: 'Natural microbes aur neem tatva mitti ke nutrients roots tak pahunchate hain.',
        metric: 'No Foul Smell',
        side: 'right',
      },
      {
        id: 'humus',
        badge: 'Layer 02',
        title: 'Sun-Cured Humus Granules',
        detail: '3x fine-sieved desi cow-dung kechua khaad — zero charcoal dye.',
        metric: 'Pure Granules',
        side: 'left',
      },
      {
        id: 'pouch',
        badge: 'Layer 03',
        title: 'Moisture-Locked 1 kg Pouch',
        detail: 'Sealed pack jo poore India me delivery ke dauran freshness barkarar rakhe.',
        metric: 'Safe Kraft Seal',
        side: 'right',
      },
      {
        id: 'roots',
        badge: 'Layer 04',
        title: 'Porous Feeder-Root Matrix',
        detail: 'Soft bhurbhuri mitti me safed roots tezi se nikalti hain, gamle sakht nahi hote.',
        metric: 'Root Breathability',
        side: 'left',
      },
    ],
  },
};

export const OrganicKhaadExplodedShowcase: React.FC<
  OrganicKhaadExplodedShowcaseProps
> = ({ onAddToCart, onQuickView }) => {
  const { lang } = useLanguage();
  const c = SHOWCASE_COPY[lang];
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [exploded, setExploded] = useState(true);
  const [activeLayer, setActiveLayer] = useState<LayerId>('humus');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Skill 5: Scroll-linked macro camera depth & gentle foreground bokeh parallax
  const cameraScale = useTransform(
    scrollYProgress,
    [0.15, 0.5, 0.85],
    [0.94, 1.05, 1.01]
  );
  const leafDriftTop = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const leafDriftBottom = useTransform(scrollYProgress, [0, 1], [16, -24]);

  const vermicompostPack = PRODUCTS.find(
    (p) => p.id === 'vermicompost-neem-blend'
  );
  const activeLayerObj =
    c.layers.find((l) => l.id === activeLayer) ?? c.layers[1];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="exploded-vermicompost-heading"
      className="relative w-full overflow-hidden bg-[#04150D] py-12 sm:py-16 lg:py-20 text-[#F7F5EE]"
    >
      {/* Skill 2: Low-key studio obsidian-emerald radial lighting & warm haldi rim glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 68% 52%, rgba(223, 157, 38, 0.16) 0%, rgba(12, 71, 45, 0.42) 34%, rgba(4, 21, 13, 0.96) 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DF9D26]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DF9D26]/30 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Control Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/60 px-3.5 py-1.5 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F3C25A]">
                {c.eyebrow}
              </span>
            </div>

            <h2
              id="exploded-vermicompost-heading"
              className="font-serif text-3xl font-medium leading-[1.08] tracking-tight text-[#F7F5EE] sm:text-4xl lg:text-[2.85rem]"
            >
              {c.headingStart}{' '}
              <span className="italic font-normal text-[#F3C25A]">
                {c.headingHighlight}
              </span>
            </h2>

            <p className="max-w-lg text-xs sm:text-sm leading-relaxed text-[#DDE6E0]/85">
              {c.sub}
            </p>

            {/* View Toggle & Active Spec Card */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setExploded(true)}
                aria-pressed={exploded}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  exploded
                    ? 'border-[#DF9D26] bg-[#DF9D26] text-[#04150D]'
                    : 'border-[#F7F5EE]/20 bg-[#0C472D]/50 text-[#EDEAE0] hover:border-[#DF9D26]/60'
                }`}
              >
                <Layers className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{c.explodeBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setExploded(false)}
                aria-pressed={!exploded}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  !exploded
                    ? 'border-[#DF9D26] bg-[#DF9D26] text-[#04150D]'
                    : 'border-[#F7F5EE]/20 bg-[#0C472D]/50 text-[#EDEAE0] hover:border-[#DF9D26]/60'
                }`}
              >
                <PackageCheck className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{c.assembleBtn}</span>
              </button>
            </div>

            {/* Interactive 4-Layer Selector Cards */}
            <div className="grid grid-cols-2 gap-2">
              {c.layers.map((layer) => {
                const isSelected = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => {
                      setActiveLayer(layer.id);
                      if (!exploded) setExploded(true);
                    }}
                    className={`rounded-2xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#DF9D26]/80 bg-[#0C472D]/85 shadow-[0_8px_24px_-12px_rgba(223,157,38,0.45)]'
                        : 'border-[#F7F5EE]/12 bg-[#072115]/80 hover:border-[#DF9D26]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#DF9D26]">
                        {layer.badge}
                      </span>
                      <span className="text-[10px] text-[#B7C9BE]">
                        {layer.metric}
                      </span>
                    </div>
                    <p className="mt-1 font-serif text-sm font-semibold text-[#F7F5EE]">
                      {layer.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Live Selected Layer Detail */}
            <div className="rounded-2xl border border-[#DF9D26]/25 bg-[#072115]/90 px-4 py-3 text-xs">
              <div className="flex items-center gap-2 text-[#F3C25A] font-semibold">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#DF9D26]" strokeWidth={1.7} />
                <span>{activeLayerObj.title}</span>
              </div>
              <p className="mt-1 leading-relaxed text-[#DDE6E0]/90">
                {activeLayerObj.detail}
              </p>
            </div>

            {/* Direct Purchase Actions */}
            {vermicompostPack && (
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onAddToCart(vermicompostPack)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DF9D26] px-5 py-3 text-xs sm:text-sm font-bold text-[#04150D] shadow-[0_10px_28px_-10px_rgba(223,157,38,0.55)] transition-colors hover:bg-[#F3C25A]"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.9} />
                  <span>{c.addPackBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onQuickView(vermicompostPack)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F5EE]/25 bg-[#0C472D]/50 px-5 py-3 text-xs sm:text-sm font-medium text-[#F7F5EE] backdrop-blur-sm transition-colors hover:border-[#DF9D26]"
                >
                  <Eye className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.7} />
                  <span>{c.inspectBtn}</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Stage: Crisp Upper Type-in-Scene + Exploded Layers + DOF + Scroll Zoom */}
          <div className="relative lg:col-span-7">
            <div className="relative mx-auto flex min-h-[480px] sm:min-h-[600px] max-w-2xl flex-col items-center justify-start select-none">
              {/* Warm studio spotlight halo behind subject */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[55%] left-1/2 h-[330px] w-[330px] sm:h-[430px] sm:w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90"
                style={{
                  background:
                    'radial-gradient(circle, rgba(223,157,38,0.26) 0%, rgba(25,114,74,0.34) 42%, transparent 72%)',
                }}
              />

              {/* Skill 3: High-contrast PURE VERMICOMPOST placed cleanly in upper zone so top layers overlap only its lower edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 sm:top-2 z-10 flex flex-col items-center text-center leading-[0.88] overflow-hidden"
              >
                <span
                  className="font-serif text-[3.1rem] sm:text-[4.4rem] lg:text-[5rem] font-semibold uppercase tracking-tight text-[#F7F5EE]/95"
                  style={{ textShadow: '0 8px 28px rgba(4, 21, 13, 0.92)' }}
                >
                  {c.bgWordTop}
                </span>
                <span
                  className="font-serif text-[2.05rem] sm:text-[3.05rem] lg:text-[3.5rem] font-semibold uppercase tracking-[0.04em] text-[#F3C25A]/92"
                  style={{ textShadow: '0 8px 28px rgba(4, 21, 13, 0.92)' }}
                >
                  {c.bgWordBottom}
                </span>
              </div>

              {/* Skill 4: Shallow Depth-of-Field blurred foreground leaves kept cleanly at outer edges */}
              <motion.img
                src="/images/neem-leaf-1.webp"
                alt=""
                aria-hidden="true"
                width={365}
                height={334}
                loading="eager"
                decoding="async"
                style={prefersReducedMotion ? undefined : { y: leafDriftTop }}
                className="pointer-events-none absolute top-28 -left-5 sm:-left-6 z-30 w-20 sm:w-28 opacity-65 blur-[2.5px] -rotate-12"
              />
              <motion.img
                src="/images/neem-leaf-2.webp"
                alt=""
                aria-hidden="true"
                width={398}
                height={364}
                loading="eager"
                decoding="async"
                style={prefersReducedMotion ? undefined : { y: leafDriftBottom }}
                className="pointer-events-none absolute bottom-10 -right-4 sm:-right-6 z-30 w-24 sm:w-32 opacity-60 blur-[3px] rotate-12"
              />

              {/* Skill 5 & 6: Scroll-Zoom Macro Camera + Exploded Botanical Stack framed below upper title */}
              <motion.div
                style={prefersReducedMotion ? undefined : { scale: cameraScale }}
                className="relative z-20 flex w-full flex-col items-center justify-center pt-28 sm:pt-36 pb-14"
              >
                {/* Layer 1: Microbes / Fresh Neem Leaves Crown */}
                <motion.button
                  type="button"
                  onClick={() => setActiveLayer('microbes')}
                  aria-label={c.layers[0].title}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : exploded
                        ? { y: -20, scale: activeLayer === 'microbes' ? 1.08 : 1, opacity: 1 }
                        : { y: 36, scale: 0.72, opacity: 0 }
                  }
                  transition={{ type: 'spring', stiffness: 170, damping: 22 }}
                  className="relative z-20 focus:outline-none"
                >
                  <img
                    src="/images/neem-leaf-1.webp"
                    alt="Living Soil Microbes & Organic Botanical Flora"
                    width={365}
                    height={334}
                    loading="eager"
                    decoding="async"
                    className={`w-24 sm:w-32 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] transition-all ${
                      activeLayer === 'microbes'
                        ? 'brightness-110'
                        : 'opacity-90'
                    }`}
                  />
                </motion.button>

                {/* Layer 2: Sun-Cured Eisenia Fetida Humus Cloud */}
                <motion.button
                  type="button"
                  onClick={() => setActiveLayer('humus')}
                  aria-label={c.layers[1].title}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : exploded
                        ? { y: -8, scale: activeLayer === 'humus' ? 1.06 : 1, opacity: 1 }
                        : { y: 18, scale: 0.78, opacity: 0 }
                  }
                  transition={{ type: 'spring', stiffness: 170, damping: 22, delay: 0.03 }}
                  className="relative z-20 -mt-5 focus:outline-none"
                >
                  <img
                    src="/images/layer-vermicompost-granules.webp"
                    alt="Sun-Cured Pure Cow-Dung Vermicompost Humus Granules"
                    width={680}
                    height={489}
                    loading="eager"
                    decoding="async"
                    className={`w-48 sm:w-64 drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)] transition-all ${
                      activeLayer === 'humus' ? 'brightness-110' : 'opacity-95'
                    }`}
                  />
                </motion.button>

                {/* Layer 3: Center Focal Authentic Mali India 1 kg Pouch */}
                <motion.button
                  type="button"
                  onClick={() => setActiveLayer('pouch')}
                  aria-label={c.layers[2].title}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : exploded
                        ? {
                            y: 8,
                            scale: activeLayer === 'pouch' ? 1.03 : 0.96,
                          }
                        : { y: -12, scale: 1.08 }
                  }
                  transition={{ type: 'spring', stiffness: 170, damping: 22, delay: 0.05 }}
                  className="relative z-20 -mt-8 focus:outline-none"
                >
                  <img
                    src="/images/vermicompost-pouch-cutout.webp"
                    alt="Mali India Pure Vermicompost 1 kg Sealed Pouch — ₹149"
                    width={506}
                    height={686}
                    loading="eager"
                    decoding="async"
                    className="w-36 sm:w-48 lg:w-52 drop-shadow-[0_24px_40px_rgba(0,0,0,0.85)]"
                  />
                </motion.button>

                {/* Layer 4: Porous Aerated Roots & Earth Base */}
                <motion.button
                  type="button"
                  onClick={() => setActiveLayer('roots')}
                  aria-label={c.layers[3].title}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : exploded
                        ? { y: 22, scale: activeLayer === 'roots' ? 1.06 : 1, opacity: 1 }
                        : { y: -38, scale: 0.72, opacity: 0 }
                  }
                  transition={{ type: 'spring', stiffness: 170, damping: 22, delay: 0.07 }}
                  className="relative z-10 -mt-7 focus:outline-none"
                >
                  <img
                    src="/images/layer-humic-roots.webp"
                    alt="Aerated Potting Matrix & Healthy White Feeder Roots"
                    width={680}
                    height={455}
                    loading="eager"
                    decoding="async"
                    className={`w-52 sm:w-72 drop-shadow-[0_18px_30px_rgba(0,0,0,0.8)] transition-all ${
                      activeLayer === 'roots' ? 'brightness-110' : 'opacity-95'
                    }`}
                  />
                </motion.button>

                {/* Desktop Architectural Leader Callouts (aligned to clean lower stack zone) */}
                {exploded && (
                  <div className="pointer-events-none hidden sm:block">
                    {(
                      [
                        { idx: 0, pos: 'top-32 right-0 lg:-right-2', rightSide: true, animX: 12 },
                        { idx: 1, pos: 'top-[39%] -left-2 lg:-left-4', rightSide: false, animX: -12 },
                        { idx: 2, pos: 'top-[62%] right-0 lg:-right-2', rightSide: true, animX: 12 },
                        { idx: 3, pos: 'bottom-12 -left-2 lg:-left-4', rightSide: false, animX: -12 },
                      ] as const
                    ).map(({ idx, pos, rightSide, animX }) => {
                      const layer = c.layers[idx];
                      const active = activeLayer === layer.id;
                      const dotEl = (
                        <span className="h-2 w-2 rounded-full bg-[#DF9D26] shadow-[0_0_8px_#DF9D26]" />
                      );
                      const lineEl = (
                        <span className="h-px w-8 lg:w-14 bg-[#DF9D26]/70" />
                      );
                      return (
                        <motion.button
                          key={layer.id}
                          type="button"
                          initial={{ opacity: 0, x: animX }}
                          animate={{ opacity: 1, x: 0 }}
                          onClick={() => setActiveLayer(layer.id)}
                          className={`pointer-events-auto absolute ${pos} flex items-center gap-2 focus:outline-none`}
                        >
                          {rightSide && dotEl}
                          {rightSide && lineEl}
                          <span
                            className={`rounded-xl border px-3 py-1.5 backdrop-blur-md transition-colors ${
                              rightSide ? 'text-left' : 'text-right'
                            } ${
                              active
                                ? 'border-[#DF9D26] bg-[#0C472D]/90'
                                : 'border-[#F7F5EE]/15 bg-[#04150D]/80'
                            }`}
                          >
                            <span className="block text-[11px] font-semibold text-[#F7F5EE]">
                              {layer.title}
                            </span>
                            <span className="block text-[10px] text-[#DF9D26]">
                              {layer.metric}
                            </span>
                          </span>
                          {!rightSide && lineEl}
                          {!rightSide && dotEl}
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </motion.div>

              {/* Subtle Floating Bottom Caption */}
              <div className="pointer-events-none absolute bottom-0 inset-x-0 flex items-center justify-center">
                <span className="rounded-full border border-[#F7F5EE]/15 bg-[#04150D]/75 px-3 py-1 text-[10px] font-medium text-[#B7C9BE] backdrop-blur-sm">
                  {c.scrollHint}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
