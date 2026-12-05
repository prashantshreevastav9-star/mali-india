import React, { useEffect, useMemo, useState } from 'react';
import { Filter, Search, Sparkles, Sprout, X } from 'lucide-react';
import { PlantFinderQuiz } from '../components/PlantFinderQuiz';
import { ProductCard } from '../components/ProductCard';
import { INDIAN_PLANTS, PLANT_CATEGORIES } from '../data/indianPlants';
import { getPlantCategoryLabel, getSunlightLabel, getTagLabel } from '../i18n/catalogHi';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { PlantCategory, PlantTag, Product, SunlightLevel } from '../types';

interface PlantsPageProps {
  initialSearch?: string;
  initialCategory?: PlantCategory;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const SUNLIGHT_OPTIONS: ('All' | SunlightLevel)[] = [
  'All',
  'Full Sun',
  'Morning Sun',
  'Bright Indirect',
  'Low Light',
];

const TAG_OPTIONS: ('All' | PlantTag)[] = [
  'All',
  'Vastu',
  'Medicinal',
  'Fragrant',
  'Air Purifier',
  'Edible',
  'Flowering',
  'Low Care',
  'Pet Safe',
];

const QUICK_SEARCH_CHIPS = [
  { query: 'Kamal', en: 'Brahma / Laxmi Kamal', hi: 'ब्रह्म व लक्ष्मी कमल', hinglish: 'Brahma / Laxmi Kamal' },
  { query: 'Rubber Plant', en: 'Rubber Plants', hi: 'रबर प्लांट', hinglish: 'Rubber Plant' },
  { query: 'Spider Plant', en: 'Spider Plants', hi: 'स्पाइडर प्लांट', hinglish: 'Spider Plant' },
  { query: 'Champa', en: 'Champa & Sonchafa', hi: 'चम्पा व सोनचाफा', hinglish: 'Champa & Sonchafa' },
  { query: 'Mogra', en: 'Mogra / Jasmine', hi: 'मोगरा व खुशबूदार', hinglish: 'Mogra / Khushbu' },
  { query: 'Chandni', en: 'Chandni & Tagar', hi: 'चांदनी व तगर', hinglish: 'Chandni & Tagar' },
  { query: 'Crassula', en: 'Jade & Succulents', hi: 'जेड व क्रासुला', hinglish: 'Jade / Crassula' },
  { query: 'Gulab', en: 'Grafted Roses', hi: 'गुलाब (Gulab)', hinglish: 'Desi & Black Gulab' },
  { query: 'Lucky Bamboo', en: 'Lucky Bamboo', hi: 'लकी बैंबू', hinglish: 'Lucky Bamboo' },
  { query: 'Tulsi', en: 'Holy Basil', hi: 'तुलसी', hinglish: 'Tulsi Ji' },
  { query: 'Meethi Neem', en: 'Curry Leaf', hi: 'मीठी नीम', hinglish: 'Meethi Neem' },
  { query: 'Aparajita', en: 'Butterfly Pea', hi: 'अपराजिता', hinglish: 'Aparajita' },
  { query: 'Money Plant', en: 'Money Plant', hi: 'मनी प्लांट', hinglish: 'Money Plant' },
  { query: 'Snake Plant', en: 'Snake Plant', hi: 'स्नेक प्लांट', hinglish: 'Snake Plant' },
  { query: 'Nimbu', en: 'Key Lime & Fruits', hi: 'नींबू व फल', hinglish: 'Nimbu / Amrud / Sitaphal' },
];

const PAGE_SIZE = 42;

export const PlantsPage: React.FC<PlantsPageProps> = ({
  initialSearch = '',
  initialCategory = 'All Plants',
  onQuickView,
  onAddToCart,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].plantsPage;

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<PlantCategory>(initialCategory);
  const [sunlightFilter, setSunlightFilter] = useState<'All' | SunlightLevel>('All');
  const [tagFilter, setTagFilter] = useState<'All' | PlantTag>('All');
  const [deliveryFilter, setDeliveryFilter] = useState<'all' | 'pan-india' | 'indore'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setSearchQuery(initialSearch);
    setVisibleCount(PAGE_SIZE);
  }, [initialSearch]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
    setVisibleCount(PAGE_SIZE);
  }, [initialCategory]);

  const filteredPlants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = INDIAN_PLANTS.filter((plant) => {
      if (selectedCategory !== 'All Plants' && plant.plantCategory !== selectedCategory) {
        return false;
      }
      if (sunlightFilter !== 'All' && plant.sunlight !== sunlightFilter) {
        return false;
      }
      if (tagFilter !== 'All' && !plant.tags?.includes(tagFilter)) {
        return false;
      }
      if (deliveryFilter === 'pan-india' && plant.indoreOnly) {
        return false;
      }
      if (deliveryFilter === 'indore' && !plant.indoreOnly) {
        return false;
      }
      if (q) {
        const haystack = [
          plant.name,
          plant.hindiName ?? '',
          plant.botanicalName ?? '',
          plant.plantCategory ?? '',
          plant.searchAliases ?? '',
          plant.tagline,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [searchQuery, selectedCategory, sunlightFilter, tagFilter, deliveryFilter, sortBy]);

  const visiblePlants = useMemo(
    () => filteredPlants.slice(0, visibleCount),
    [filteredPlants, visibleCount]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All Plants' ||
    sunlightFilter !== 'All' ||
    tagFilter !== 'All' ||
    deliveryFilter !== 'all';

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Plants');
    setSunlightFilter('All');
    setTagFilter('All');
    setDeliveryFilter('all');
    setSortBy('featured');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Courtyard Nursery Header */}
        <div className="courtyard-card rounded-3xl p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A84A2D]/25 bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#A84A2D]">
                <Sprout className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                <span>
                  {INDIAN_PLANTS.length} {t.badgeSuffix}
                </span>
              </div>
              <h1 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[#0C472D] sm:text-4xl">
                {t.title}
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4A5951]">
                {t.subtitle}
              </p>
            </div>

            <div className="text-left lg:text-right">
              <span className="inline-block rounded-full bg-[#0C472D] px-3.5 py-1.5 text-xs font-semibold text-[#F7F5EE]">
                {t.showingPrefix} {filteredPlants.length} {t.ofWord} {INDIAN_PLANTS.length}{' '}
                {t.plantsWord}
              </span>
            </div>
          </div>

          {/* Search Bar + Filter Drawer Toggle */}
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A5951]"
                strokeWidth={1.6}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-full border border-[#0C472D]/35 bg-[#FFFDF8] py-2.5 pr-10 pl-10 text-xs sm:text-sm text-[#1C2621] placeholder:text-[#4A5951]/70 focus:border-[#0C472D] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#4A5951] hover:text-[#0C472D]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuizOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                  quizOpen
                    ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                    : 'border-[#DF9D26]/60 bg-[#FFFDF8] text-[#0C472D] hover:border-[#0C472D]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
                <span>
                  {lang === 'hi' ? '3-टैप पौधा चुनें' : lang === 'hinglish' ? '3-Tap Finder' : 'Plant Finder'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFiltersOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  filtersOpen || sunlightFilter !== 'All' || tagFilter !== 'All' || deliveryFilter !== 'all'
                    ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                    : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                }`}
              >
                <Filter className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{t.filtersBtn}</span>
              </button>

              <select
                aria-label="Sort plants"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                }
                className="rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-xs font-medium text-[#1C2621] focus:border-[#0C472D] focus:outline-none"
              >
                <option value="featured">{t.sortPopular}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
              </select>
            </div>
          </div>

          {/* Quick Hindi/English Search Shortcuts */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <span className="shrink-0 text-[10.5px] font-medium text-[#4A5951]">
              {t.quickFind}
            </span>
            {QUICK_SEARCH_CHIPS.map((chip) => {
              const active = searchQuery.toLowerCase() === chip.query.toLowerCase();
              return (
                <button
                  key={chip.query}
                  type="button"
                  onClick={() => {
                    setSearchQuery(active ? '' : chip.query);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                      : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D]'
                  }`}
                >
                  {chip[lang]}
                </button>
              );
            })}
          </div>

          {/* Expandable Smart Filter Controls */}
          {filtersOpen && (
            <div className="mt-4 space-y-3 border-t border-[#DCD6C8] pt-4 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-[#0C472D]">
                    {t.sunlightLabel}
                  </label>
                  <select
                    value={sunlightFilter}
                    onChange={(e) => setSunlightFilter(e.target.value as 'All' | SunlightLevel)}
                    className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
                  >
                    {SUNLIGHT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt === 'All' ? t.allSunlight : getSunlightLabel(opt, lang)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-[#0C472D]">
                    {t.benefitLabel}
                  </label>
                  <select
                    value={tagFilter}
                    onChange={(e) => setTagFilter(e.target.value as 'All' | PlantTag)}
                    className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
                  >
                    {TAG_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt === 'All' ? t.allBenefits : getTagLabel(opt, lang)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-[#0C472D]">
                    {t.deliveryLabel}
                  </label>
                  <select
                    value={deliveryFilter}
                    onChange={(e) =>
                      setDeliveryFilter(e.target.value as 'all' | 'pan-india' | 'indore')
                    }
                    className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
                  >
                    <option value="all">{t.deliveryAll}</option>
                    <option value="pan-india">{t.deliveryPanIndia}</option>
                    <option value="indore">{t.deliveryIndore}</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {quizOpen && (
          <div className="mt-5">
            <PlantFinderQuiz
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onNavigate={(_route, opts) => {
                if (opts?.plantCategory) {
                  setSelectedCategory(opts.plantCategory);
                  setVisibleCount(PAGE_SIZE);
                  setQuizOpen(false);
                }
              }}
            />
          </div>
        )}

        {/* Horizontal Scrollable Category Pills */}
        <div
          className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2"
          role="tablist"
          aria-label="Plant categories"
        >
          {PLANT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All Plants'
                ? INDIAN_PLANTS.length
                : INDIAN_PLANTS.filter((p) => p.plantCategory === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                    : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D] hover:text-[#0C472D]'
                }`}
              >
                <span>{getPlantCategoryLabel(category, lang)}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? 'bg-[#F7F5EE]/15 text-[#F7F5EE]' : 'bg-[#EDEAE0] text-[#4A5951]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="shrink-0 rounded-full border border-[#A84A2D]/40 bg-[#A84A2D]/10 px-3 py-2 text-xs font-semibold text-[#A84A2D]"
            >
              {t.resetAll}
            </button>
          )}
        </div>

        {/* 2-Column Mobile / 4-Column Desktop Plant Grid */}
        {visiblePlants.length > 0 ? (
          <>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-5">
              {visiblePlants.map((plant) => (
                <ProductCard
                  key={plant.id}
                  product={plant}
                  onQuickView={onQuickView}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>

            {visibleCount < filteredPlants.length && (
              <div className="mt-8 flex flex-col items-center gap-3 text-center">
                <p className="text-xs text-[#4A5951]">
                  {t.showingMatchesPrefix} {visiblePlants.length} {t.ofWord}{' '}
                  {filteredPlants.length} {t.matchingPlants}
                </p>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="rounded-full bg-[#0C472D] px-6 py-3 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                  >
                    {t.loadWord} {Math.min(PAGE_SIZE, filteredPlants.length - visibleCount)}{' '}
                    {t.morePlantsWord}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredPlants.length)}
                    className="rounded-full border border-[#0C472D] px-5 py-3 text-xs font-semibold text-[#0C472D] hover:bg-[#EDEAE0]"
                  >
                    {t.showAll} ({filteredPlants.length})
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 rounded-3xl border border-[#DCD6C8] bg-[#EDEAE0]/50 p-10 text-center">
            <Sprout className="mx-auto h-10 w-10 text-[#4A5951]" strokeWidth={1.4} />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
              {t.emptyTitle}
            </h2>
            <p className="mt-1.5 text-xs text-[#4A5951]">{t.emptyDesc}</p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 rounded-full bg-[#0C472D] px-6 py-2.5 text-xs font-semibold text-[#F7F5EE]"
            >
              {t.resetFiltersBtn}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
