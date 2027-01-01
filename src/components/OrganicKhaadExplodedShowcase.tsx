import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Layers,
  PackageCheck,
  Pause,
  Play,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { CORE_PRODUCTS as PRODUCTS } from '../data/coreProducts';
import {
  KHAAD_SHOWCASE_ITEMS,
  type KhaadLayerKey,
} from '../data/khaadShowcaseData';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import type { Product } from '../types';

interface OrganicKhaadExplodedShowcaseProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

const STAGE_UI_COPY: Record<
  Language,
  {
    lineupPill: string;
    autoPlaying: string;
    paused: string;
    explodeBtn: string;
    assembleBtn: string;
    scrollHint: string;
    inspectBtn: string;
    conveyorTitle: string;
    conveyorHint: string;
  }
> = {
  en: {
    lineupPill: '9-Khaad Auto-Gallery',
    autoPlaying: 'Auto-Scrolling',
    paused: 'Paused',
    explodeBtn: 'Exploded View',
    assembleBtn: 'Assembled Pack',
    scrollHint: 'Auto-glides through all 9 khaad • Swipe or tap any layer',
    inspectBtn: 'Dosage & Lab Details',
    conveyorTitle: 'All 9 Organic Khaad Lineup',
    conveyorHint: 'Gliding continuously side-by-side • Tap any pack to inspect layers',
  },
  hi: {
    lineupPill: 'सभी 9 जैविक खाद गैलरी',
    autoPlaying: 'ऑटो-स्क्रॉल चालू',
    paused: 'रुका हुआ',
    explodeBtn: 'लेयर्स खोलें',
    assembleBtn: 'बंद पैक देखें',
    scrollHint: 'सभी 9 खाद अपने-आप दिखेंगी • स्वाइप या लेयर पर टैप करें',
    inspectBtn: 'खुराक व जांच विवरण',
    conveyorTitle: 'सभी 9 शुद्ध जैविक खाद रेंज',
    conveyorHint: 'साइड-बाई-साइड लगातार चलती रेंज • किसी भी पैक पर टैप करें',
  },
  hinglish: {
    lineupPill: '9-Khaad Auto-Showcase',
    autoPlaying: 'Auto-Scroll On',
    paused: 'Paused',
    explodeBtn: 'Exploded View',
    assembleBtn: 'Band Pack',
    scrollHint: 'Sabhi 9 khaad apne aap side me aayengi • Swipe ya tap karein',
    inspectBtn: 'Dosage & Purity Details',
    conveyorTitle: 'Sabhi 9 Organic Khaad Lineup',
    conveyorHint: 'Side-by-side auto scroll • Kisi bhi pack par tap karke layers dekhein',
  },
};

const AUTO_ADVANCE_MS = 5600;

const stageSlideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 190 : -190,
    opacity: 0,
    scale: 0.9,
    filter: 'blur(6px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -190 : 190,
    opacity: 0,
    scale: 0.9,
    filter: 'blur(6px)',
  }),
};

export const OrganicKhaadExplodedShowcase: React.FC<
  OrganicKhaadExplodedShowcaseProps
> = ({ onAddToCart, onQuickView }) => {
  const { lang } = useLanguage();
  const ui = STAGE_UI_COPY[lang];
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const totalItems = KHAAD_SHOWCASE_ITEMS.length;
  const [activeIdx, setActiveIdx] = useState(0); // Starts at 01 / 09 Pure Vermicompost
  const [direction, setDirection] = useState(1);
  const [exploded, setExploded] = useState(true);
  const [activeLayer, setActiveLayer] = useState<KhaadLayerKey>('active');
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-linked subtle depth parallax on background botanical edges
  const cameraScale = useTransform(
    scrollYProgress,
    [0.15, 0.5, 0.85],
    [0.96, 1.04, 1.0]
  );
  const leafDriftTop = useTransform(scrollYProgress, [0, 1], [-14, 18]);
  const leafDriftBottom = useTransform(scrollYProgress, [0, 1], [14, -20]);

  const stepSlide = useCallback(
    (delta: number) => {
      setDirection(delta >= 0 ? 1 : -1);
      setActiveIdx((prev) => (prev + delta + totalItems) % totalItems);
    },
    [totalItems]
  );

  const jumpToSlide = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIdx) return;
      setDirection(targetIdx > activeIdx ? 1 : -1);
      setActiveIdx(targetIdx);
    },
    [activeIdx]
  );

  const isTimerActive =
    autoPlay && !isHovered && !isTouching && !prefersReducedMotion;

  useEffect(() => {
    if (!isTimerActive) return;
    const timer = window.setTimeout(() => {
      stepSlide(1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [isTimerActive, activeIdx, stepSlide]);

  const handleStageDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setIsTouching(false);
    if (info.offset.x < -50 || info.velocity.x < -360) {
      stepSlide(1);
    } else if (info.offset.x > 50 || info.velocity.x > 360) {
      stepSlide(-1);
    }
  };

  const activeItem = KHAAD_SHOWCASE_ITEMS[activeIdx] ?? KHAAD_SHOWCASE_ITEMS[0];
  const prevIdx = (activeIdx - 1 + totalItems) % totalItems;
  const nextIdx = (activeIdx + 1) % totalItems;
  const prevItem = KHAAD_SHOWCASE_ITEMS[prevIdx];
  const nextItem = KHAAD_SHOWCASE_ITEMS[nextIdx];

  const c = activeItem.copy[lang];
  const prevCopy = prevItem.copy[lang];
  const nextCopy = nextItem.copy[lang];
  const activeProduct = PRODUCTS.find((p) => p.id === activeItem.productId);
  const activeLayerObj =
    c.layers.find((l) => l.id === activeLayer) ?? c.layers[1];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="exploded-vermicompost-heading"
      className="relative w-full overflow-hidden bg-[#04150D] py-12 sm:py-16 lg:py-20 text-[#F7F5EE]"
    >
      {/* Dynamic Per-Khaad Studio Radial Lighting + Haldi Rim Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(circle at 66% 48%, rgba(223, 157, 38, 0.14) 0%, rgba(12, 71, 45, 0.42) 36%, rgba(4, 21, 13, 0.98) 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DF9D26]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DF9D26]/30 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Side-by-Side Lineup Controls & Auto-Scroll Countdown Bar */}
        <div className="mb-7 rounded-2xl border border-[#DF9D26]/25 bg-[#072115]/85 px-4 py-3 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/40 bg-[#0C472D]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F3C25A]">
                <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.8} />
                <span>{ui.lineupPill}</span>
              </span>
              <span className="font-serif text-sm font-semibold tracking-wider text-[#F7F5EE]">
                {String(activeIdx + 1).padStart(2, '0')} / {String(totalItems).padStart(2, '0')}
              </span>
              <span className="hidden sm:inline-block text-xs text-[#B7C9BE]">
                · {c.shortName} ({activeItem.unitLabel} · ₹{activeItem.priceInr})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                aria-pressed={autoPlay}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all active:scale-95 ${
                  autoPlay
                    ? 'border-[#DF9D26]/70 bg-[#0C472D]/80 text-[#F3C25A]'
                    : 'border-[#F7F5EE]/20 bg-[#04150D]/80 text-[#DDE6E0]'
                }`}
              >
                {autoPlay ? (
                  <Pause className="h-3 w-3 text-[#DF9D26]" />
                ) : (
                  <Play className="h-3 w-3 text-[#DF9D26]" />
                )}
                <span>{autoPlay ? ui.autoPlaying : ui.paused}</span>
              </button>

              <button
                type="button"
                onClick={() => stepSlide(-1)}
                aria-label="Previous khaad"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F7F5EE]/20 bg-[#04150D]/80 text-[#F7F5EE] transition-transform active:scale-90 hover:border-[#DF9D26] hover:text-[#DF9D26]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepSlide(1)}
                aria-label="Next khaad"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DF9D26] bg-[#DF9D26] text-[#04150D] transition-transform active:scale-90 hover:bg-[#F3C25A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Smooth Linear Timer Progress Track */}
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#F7F5EE]/10">
            {isTimerActive ? (
              <motion.div
                key={`timer-${activeIdx}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#DF9D26] to-[#F3C25A]"
              />
            ) : (
              <div
                className="h-full rounded-full bg-[#DF9D26]/45 transition-all duration-300"
                style={{ width: `${((activeIdx + 1) / totalItems) * 100}%` }}
              />
            )}
          </div>
        </div>

        {/* Main Asymmetric Interactive Theater */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column (syncs smoothly as each khaad glides in) */}
          <div className="lg:col-span-5 space-y-4">
            <motion.div
              key={activeItem.productId}
              initial={prefersReducedMotion ? false : { opacity: 0.35, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/60 px-3.5 py-1.5 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F3C25A]">
                  {c.eyebrow}
                </span>
              </div>

              <h2
                id="exploded-vermicompost-heading"
                className="font-serif text-3xl font-medium leading-[1.08] tracking-tight text-[#F7F5EE] sm:text-4xl lg:text-[2.7rem]"
              >
                {c.headingStart}{' '}
                <span className="italic font-normal text-[#F3C25A]">
                  {c.headingHighlight}
                </span>
              </h2>

              <p className="max-w-lg text-xs sm:text-sm leading-relaxed text-[#DDE6E0]/90">
                {c.sub}
              </p>
            </motion.div>

            {/* View Toggle */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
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
                <span>{ui.explodeBtn}</span>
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
                <span>{ui.assembleBtn}</span>
              </button>
              <span className="rounded-full border border-[#F7F5EE]/15 bg-[#072115]/90 px-3 py-1 text-[11px] font-medium text-[#DDE6E0]">
                {c.purityPill}
              </span>
            </div>

            {/* Interactive 4-Layer Selector Grid */}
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
                        ? 'border-[#DF9D26]/85 bg-[#0C472D]/90 shadow-[0_8px_24px_-12px_rgba(223,157,38,0.45)]'
                        : 'border-[#F7F5EE]/12 bg-[#072115]/80 hover:border-[#DF9D26]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#DF9D26]">
                        {layer.badge}
                      </span>
                      <span className="truncate text-[10px] text-[#B7C9BE]">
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
              <div className="flex items-center gap-2 font-semibold text-[#F3C25A]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#DF9D26]" strokeWidth={1.7} />
                <span>{activeLayerObj.title}</span>
              </div>
              <p className="mt-1 leading-relaxed text-[#DDE6E0]/90">
                {activeLayerObj.detail}
              </p>
            </div>

            {/* Direct Bag & Lab Details CTAs for Currently Displayed Khaad */}
            {activeProduct && (
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onAddToCart(activeProduct)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DF9D26] px-5 py-3 text-xs sm:text-sm font-bold text-[#04150D] shadow-[0_10px_28px_-10px_rgba(223,157,38,0.55)] transition-colors hover:bg-[#F3C25A]"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.9} />
                  <span>
                    {c.addBtnPrefix} — ₹{activeProduct.price}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onQuickView(activeProduct)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F5EE]/25 bg-[#0C472D]/50 px-5 py-3 text-xs sm:text-sm font-medium text-[#F7F5EE] backdrop-blur-sm transition-colors hover:border-[#DF9D26]"
                >
                  <Eye className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.7} />
                  <span>{ui.inspectBtn}</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Side-by-Side Exploded Stage */}
          <div className="relative lg:col-span-7">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative mx-auto flex min-h-[500px] sm:min-h-[600px] max-w-2xl flex-col items-center justify-start select-none overflow-hidden rounded-3xl"
            >
              {/* Animated Per-Khaad Studio Aura Behind Center Subject */}
              <div
                aria-hidden="true"
                className="animate-mali-halo pointer-events-none absolute top-[56%] left-1/2 h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] rounded-full transition-all duration-700"
                style={{ background: activeItem.auraGradient }}
              />

              {/* Shallow DOF Blurred Edge Botanical Leaves */}
              <motion.img
                src="/images/neem-leaf-1.webp"
                alt=""
                aria-hidden="true"
                width={361}
                height={330}
                loading="eager"
                decoding="async"
                style={prefersReducedMotion ? undefined : { y: leafDriftTop }}
                className="pointer-events-none absolute top-28 -left-5 sm:-left-4 z-10 w-20 sm:w-24 opacity-50 blur-[2.5px] -rotate-12"
              />
              <motion.img
                src="/images/neem-leaf-2.webp"
                alt=""
                aria-hidden="true"
                width={390}
                height={360}
                loading="eager"
                decoding="async"
                style={prefersReducedMotion ? undefined : { y: leafDriftBottom }}
                className="pointer-events-none absolute bottom-12 -right-4 sm:-right-4 z-10 w-24 sm:w-28 opacity-50 blur-[2.5px] rotate-12"
              />

              {/* Side-by-Side Peeking Previous Pouch (Left Edge) */}
              <button
                type="button"
                onClick={() => stepSlide(-1)}
                aria-label={`Previous: ${prevCopy.shortName}`}
                className="hidden sm:flex flex-col items-center gap-1.5 absolute left-1 top-[56%] -translate-y-1/2 z-30 opacity-45 hover:opacity-95 scale-[0.78] hover:scale-90 transition-all duration-300 focus:outline-none"
              >
                <img
                  src={prevItem.pouchCutout.src}
                  alt={prevCopy.shortName}
                  width={prevItem.pouchCutout.width}
                  height={prevItem.pouchCutout.height}
                  loading="eager"
                  decoding="async"
                  className="h-32 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
                />
                <span className="rounded-full border border-[#F7F5EE]/20 bg-[#04150D]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#DDE6E0] backdrop-blur-sm">
                  ← {prevCopy.shortName}
                </span>
              </button>

              {/* Side-by-Side Peeking Next Pouch (Right Edge) */}
              <button
                type="button"
                onClick={() => stepSlide(1)}
                aria-label={`Next: ${nextCopy.shortName}`}
                className="hidden sm:flex flex-col items-center gap-1.5 absolute right-1 top-[56%] -translate-y-1/2 z-30 opacity-45 hover:opacity-95 scale-[0.78] hover:scale-90 transition-all duration-300 focus:outline-none"
              >
                <img
                  src={nextItem.pouchCutout.src}
                  alt={nextCopy.shortName}
                  width={nextItem.pouchCutout.width}
                  height={nextItem.pouchCutout.height}
                  loading="eager"
                  decoding="async"
                  className="h-32 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
                />
                <span className="rounded-full border border-[#DF9D26]/35 bg-[#04150D]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#F3C25A] backdrop-blur-sm">
                  {nextCopy.shortName} →
                </span>
              </button>

              {/* Horizontally Auto-Sliding & Swipeable Exploded Center Stage */}
              <AnimatePresence custom={direction} mode="popLayout" initial={false}>
                <motion.div
                  key={activeItem.productId}
                  custom={direction}
                  variants={prefersReducedMotion ? undefined : stageSlideVariants}
                  initial={prefersReducedMotion ? false : 'enter'}
                  animate="center"
                  exit={prefersReducedMotion ? undefined : 'exit'}
                  transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
                  drag={prefersReducedMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragStart={() => setIsTouching(true)}
                  onDragEnd={handleStageDragEnd}
                  className="relative z-20 flex w-full cursor-grab active:cursor-grabbing flex-col items-center justify-start pt-2 pb-12 touch-pan-y"
                >
                  {/* Crystal-Clear Unclipped Editorial Stage Title Above Exploded Stack */}
                  <div className="pointer-events-none flex flex-col items-center px-6 text-center leading-tight">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#DDE6E0]">
                      {c.bgWordTop}
                    </span>
                    <span
                      className="mt-0.5 font-serif text-2xl sm:text-4xl font-semibold uppercase tracking-[0.06em] text-[#F3C25A]"
                      style={{ textShadow: '0 6px 22px rgba(4, 21, 13, 0.95)' }}
                    >
                      {c.bgWordBottom}
                    </span>
                  </div>

                  {/* 4-Layer Interactive Stack cleanly spaced below the legible title */}
                  <motion.div
                    style={prefersReducedMotion ? undefined : { scale: cameraScale }}
                    className="relative mt-4 flex w-full flex-col items-center justify-center"
                  >
                    {/* Layer 1: Crown Aura / Botanical Elements */}
                    <motion.button
                      type="button"
                      onClick={() => setActiveLayer('crown')}
                      aria-label={c.layers[0].title}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : exploded
                            ? { y: -10, scale: activeLayer === 'crown' ? 1.08 : 1, opacity: 1 }
                            : { y: 40, scale: 0.72, opacity: 0 }
                      }
                      transition={{ type: 'spring', stiffness: 170, damping: 22 }}
                      className="relative z-20 focus:outline-none"
                    >
                      <img
                        src={activeItem.topCrown.src}
                        alt={activeItem.topCrown.alt}
                        width={activeItem.topCrown.width}
                        height={activeItem.topCrown.height}
                        loading="eager"
                        decoding="async"
                        className={`h-20 sm:h-24 w-auto object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] transition-all ${
                          activeLayer === 'crown' ? 'brightness-110' : 'opacity-90'
                        }`}
                      />
                    </motion.button>

                    {/* Layer 2: Primary Raw Active Mineral / Botanical Plate */}
                    <motion.button
                      type="button"
                      onClick={() => setActiveLayer('active')}
                      aria-label={c.layers[1].title}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : exploded
                            ? { y: -4, scale: activeLayer === 'active' ? 1.06 : 1, opacity: 1 }
                            : { y: 20, scale: 0.76, opacity: 0 }
                      }
                      transition={{ type: 'spring', stiffness: 170, damping: 22, delay: 0.03 }}
                      className="relative z-20 -mt-3 focus:outline-none"
                    >
                      <img
                        src={activeItem.activeLayerImg.src}
                        alt={activeItem.activeLayerImg.alt}
                        width={activeItem.activeLayerImg.width}
                        height={activeItem.activeLayerImg.height}
                        loading="eager"
                        decoding="async"
                        className={`h-28 sm:h-36 w-auto max-w-[230px] sm:max-w-[270px] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.78)] transition-all ${
                          activeLayer === 'active' ? 'brightness-110' : 'opacity-95'
                        }`}
                      />
                    </motion.button>

                    {/* Layer 3: Authentic Center Subject Pack / Bottle / Brick */}
                    <motion.button
                      type="button"
                      onClick={() => setActiveLayer('pack')}
                      aria-label={c.layers[2].title}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : exploded
                            ? { y: 4, scale: activeLayer === 'pack' ? 1.04 : 0.97 }
                            : { y: -14, scale: 1.08 }
                      }
                      transition={{ type: 'spring', stiffness: 170, damping: 22, delay: 0.05 }}
                      className="animate-mali-float relative z-20 -mt-5 focus:outline-none"
                    >
                      <img
                        src={activeItem.pouchCutout.src}
                        alt={activeItem.pouchCutout.alt}
                        width={activeItem.pouchCutout.width}
                        height={activeItem.pouchCutout.height}
                        loading="eager"
                        decoding="async"
                        className="h-44 sm:h-56 w-auto object-contain drop-shadow-[0_24px_42px_rgba(0,0,0,0.9)]"
                      />
                    </motion.button>

                    {/* Layer 4: Aerated Root & Soil Action Matrix */}
                    <motion.button
                      type="button"
                      onClick={() => setActiveLayer('base')}
                      aria-label={c.layers[3].title}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : exploded
                            ? { y: 12, scale: activeLayer === 'base' ? 1.06 : 1, opacity: 1 }
                            : { y: -36, scale: 0.72, opacity: 0 }
                      }
                      transition={{ type: 'spring', stiffness: 170, damping: 22, delay: 0.07 }}
                      className="relative z-10 -mt-5 focus:outline-none"
                    >
                      <img
                        src={activeItem.baseLayerImg.src}
                        alt={activeItem.baseLayerImg.alt}
                        width={activeItem.baseLayerImg.width}
                        height={activeItem.baseLayerImg.height}
                        loading="eager"
                        decoding="async"
                        className={`h-24 sm:h-32 w-auto max-w-[240px] sm:max-w-[280px] object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.82)] transition-all ${
                          activeLayer === 'base' ? 'brightness-110' : 'opacity-95'
                        }`}
                      />
                    </motion.button>

                    {/* Clean Architectural Leader Callouts (Desktop only, inset safely inside peeking pouches) */}
                    {exploded && (
                      <div className="pointer-events-none hidden lg:block">
                        {(
                          [
                            { idx: 0, pos: 'top-2 right-14', rightSide: true },
                            { idx: 1, pos: 'top-[24%] left-14', rightSide: false },
                            { idx: 2, pos: 'top-[54%] right-14', rightSide: true },
                            { idx: 3, pos: 'bottom-2 left-14', rightSide: false },
                          ] as const
                        ).map(({ idx, pos, rightSide }) => {
                          const layer = c.layers[idx];
                          const active = activeLayer === layer.id;
                          const dotEl = (
                            <span className="h-2 w-2 rounded-full bg-[#DF9D26] shadow-[0_0_8px_#DF9D26]" />
                          );
                          const lineEl = (
                            <span className="h-px w-6 bg-[#DF9D26]/65" />
                          );
                          return (
                            <button
                              key={layer.id}
                              type="button"
                              onClick={() => setActiveLayer(layer.id)}
                              className={`pointer-events-auto absolute ${pos} flex items-center gap-1.5 focus:outline-none`}
                            >
                              {rightSide && dotEl}
                              {rightSide && lineEl}
                              <span
                                className={`rounded-xl border px-2.5 py-1 backdrop-blur-md transition-colors ${
                                  rightSide ? 'text-left' : 'text-right'
                                } ${
                                  active
                                    ? 'border-[#DF9D26] bg-[#0C472D]/95'
                                    : 'border-[#F7F5EE]/15 bg-[#04150D]/80 hover:border-[#DF9D26]/50'
                                }`}
                              >
                                <span className="block text-[10.5px] font-semibold text-[#F7F5EE]">
                                  {layer.title}
                                </span>
                                <span className="block text-[9.5px] text-[#DF9D26]">
                                  {layer.metric}
                                </span>
                              </span>
                              {!rightSide && lineEl}
                              {!rightSide && dotEl}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Floating Bottom Stage Hint */}
              <div className="pointer-events-none absolute bottom-2 inset-x-0 z-30 flex items-center justify-center px-4">
                <span className="rounded-full border border-[#F7F5EE]/15 bg-[#04150D]/80 px-3 py-1 text-[10px] font-medium text-[#B7C9BE] backdrop-blur-sm">
                  {ui.scrollHint}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Side-by-Side Auto-Scrolling Conveyor of All 9 Organic Khaad */}
        <div className="mt-8 border-t border-[#DF9D26]/20 pt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-serif text-base sm:text-lg font-medium text-[#F7F5EE]">
                {ui.conveyorTitle}
              </h3>
              <p className="text-[11px] text-[#B7C9BE]">{ui.conveyorHint}</p>
            </div>
            <div className="flex items-center gap-1.5">
              {KHAAD_SHOWCASE_ITEMS.map((item, idx) => (
                <button
                  key={item.productId}
                  type="button"
                  onClick={() => jumpToSlide(idx)}
                  aria-label={`Inspect ${item.copy[lang].shortName}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIdx
                      ? 'w-6 bg-[#DF9D26]'
                      : 'w-2 bg-[#F7F5EE]/25 hover:bg-[#DF9D26]/60'
                  }`}
                />
              ))}
            </div>
          </div>

          <div
            className={`mali-marquee-group relative overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] ${
              !autoPlay || prefersReducedMotion ? 'mali-marquee-paused' : ''
            }`}
          >
            <div className="flex w-max gap-3 animate-mali-marquee-slow">
              {[...KHAAD_SHOWCASE_ITEMS, ...KHAAD_SHOWCASE_ITEMS].map(
                (item, dupIdx) => {
                  const realIdx = dupIdx % totalItems;
                  const isActive = realIdx === activeIdx;
                  const itemCopy = item.copy[lang];
                  const matchedProd = PRODUCTS.find(
                    (p) => p.id === item.productId
                  );
                  return (
                    <div
                      key={`${item.productId}-${dupIdx}`}
                      className={`group/card relative flex w-[210px] sm:w-[232px] shrink-0 items-center gap-2.5 overflow-hidden rounded-2xl border p-2.5 transition-all duration-300 ${
                        isActive
                          ? 'border-[#DF9D26] bg-[#0C472D]/95 shadow-[0_12px_28px_-12px_rgba(223,157,38,0.5)]'
                          : 'border-[#F7F5EE]/15 bg-[#072115]/85 hover:border-[#DF9D26]/60 hover:-translate-y-0.5'
                      }`}
                    >
                      {/* Subtle metallic light sweep across active card */}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="animate-mali-sheen pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#F3C25A]/15 to-transparent"
                        />
                      )}

                      <button
                        type="button"
                        onClick={() => jumpToSlide(realIdx)}
                        className="flex min-w-0 flex-1 items-center gap-2.5 text-left focus:outline-none"
                      >
                        <div className="flex h-14 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DF9D26]/20 bg-[#04150D]/75 p-1">
                          <img
                            src={item.pouchCutout.src}
                            alt={itemCopy.shortName}
                            width={item.pouchCutout.width}
                            height={item.pouchCutout.height}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-auto object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F3C25A]">
                            {String(realIdx + 1).padStart(2, '0')} · {item.unitLabel}
                          </p>
                          <p className="truncate font-serif text-sm font-semibold text-[#F7F5EE]">
                            {itemCopy.shortName}
                          </p>
                          <p className="text-xs font-bold text-[#DDE6E0]">
                            ₹{item.priceInr}
                          </p>
                        </div>
                      </button>

                      {matchedProd && (
                        <button
                          type="button"
                          onClick={() => onAddToCart(matchedProd)}
                          aria-label={`Add ${itemCopy.shortName} to bag`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DF9D26]/45 bg-[#DF9D26] text-[#04150D] transition-transform active:scale-90 hover:bg-[#F3C25A]"
                        >
                          <Plus className="h-4 w-4" strokeWidth={2.2} />
                        </button>
                      )}
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
