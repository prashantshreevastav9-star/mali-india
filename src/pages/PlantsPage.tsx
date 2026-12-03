import React, { useEffect, useMemo, useState } from 'react';
import { Filter, Search, Sprout, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { INDIAN_PLANTS, PLANT_CATEGORIES } from '../data/indianPlants';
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
  'Tulsi',
  'Meethi Neem',
  'Mogra',
  'Aparajita',
  'Gudhal',
  'Gulab',
  'Money Plant',
  'Snake Plant',
  'Aloe Vera',
  'Nimbu',
];

const PAGE_SIZE = 24;

export const PlantsPage: React.FC<PlantsPageProps> = ({
  initialSearch = '',
  initialCategory = 'All Plants',
  onQuickView,
  onAddToCart,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<PlantCategory>(initialCategory);
  const [sunlightFilter, setSunlightFilter] = useState<'All' | SunlightLevel>('All');
  const [tagFilter, setTagFilter] = useState<'All' | PlantTag>('All');
  const [deliveryFilter, setDeliveryFilter] = useState<'all' | 'pan-india' | 'indore'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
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
                <span>{INDIAN_PLANTS.length} Authentic Indian Home Plants</span>
              </div>
              <h1 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[#0C472D] sm:text-4xl">
                Indian Home Nursery &amp; Sacred Courtyard Plants
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4A5951]">
                Search by Hindi or English names (<em>Tulsi, Meethi Neem, Kadi Patta, Parijat, Mogra</em>).
                Hardy Coco-Plug plants ship Pan-India; heavy terrace &amp; glass-bowl specimens
                deliver Same-Day in Indore.
              </p>
            </div>

            <div className="text-left lg:text-right">
              <span className="inline-block rounded-full bg-[#0C472D] px-3.5 py-1.5 text-xs font-semibold text-[#F7F5EE]">
                Showing {filteredPlants.length} of {INDIAN_PLANTS.length} plants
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
                placeholder="Search Tulsi, Meethi Neem, Aparajita, Gulab, Indoor, Vastu..."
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
                onClick={() => setFiltersOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  filtersOpen || sunlightFilter !== 'All' || tagFilter !== 'All' || deliveryFilter !== 'all'
                    ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                    : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                }`}
              >
                <Filter className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Filters</span>
              </button>

              <select
                aria-label="Sort plants"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                }
                className="rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-xs font-medium text-[#1C2621] focus:border-[#0C472D] focus:outline-none"
              >
                <option value="featured">Sort: Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Quick Hindi/English Search Shortcuts */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <span className="shrink-0 text-[10.5px] font-medium text-[#4A5951]">Quick Find:</span>
            {QUICK_SEARCH_CHIPS.map((chip) => {
              const active = searchQuery.toLowerCase() === chip.toLowerCase();
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setSearchQuery(active ? '' : chip);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                      : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D]'
                  }`}
                >
                  {chip}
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
                    Sunlight Condition
                  </label>
                  <select
                    value={sunlightFilter}
                    onChange={(e) => setSunlightFilter(e.target.value as 'All' | SunlightLevel)}
                    className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
                  >
                    {SUNLIGHT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt === 'All' ? 'All Sunlight Types' : opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-[#0C472D]">
                    Benefit / Purpose
                  </label>
                  <select
                    value={tagFilter}
                    onChange={(e) => setTagFilter(e.target.value as 'All' | PlantTag)}
                    className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
                  >
                    {TAG_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt === 'All' ? 'All Benefits (Vastu, Herbal...)' : opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-[#0C472D]">
                    Delivery Availability
                  </label>
                  <select
                    value={deliveryFilter}
                    onChange={(e) =>
                      setDeliveryFilter(e.target.value as 'all' | 'pan-india' | 'indore')
                    }
                    className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
                  >
                    <option value="all">All Plants (Pan-India + Indore)</option>
                    <option value="pan-india">Pan-India Coco-Plug Shipping</option>
                    <option value="indore">Indore Same-Day Large Pots / Bowls</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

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
                <span>{category}</span>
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
              Reset All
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

            {/* Pagination / Load More */}
            {visibleCount < filteredPlants.length && (
              <div className="mt-8 flex flex-col items-center gap-3 text-center">
                <p className="text-xs text-[#4A5951]">
                  Showing {visiblePlants.length} of {filteredPlants.length} matching Indian plants
                </p>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="rounded-full bg-[#0C472D] px-6 py-3 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                  >
                    Load {Math.min(PAGE_SIZE, filteredPlants.length - visibleCount)} More Plants
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredPlants.length)}
                    className="rounded-full border border-[#0C472D] px-5 py-3 text-xs font-semibold text-[#0C472D] hover:bg-[#EDEAE0]"
                  >
                    Show All ({filteredPlants.length})
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 rounded-3xl border border-[#DCD6C8] bg-[#EDEAE0]/50 p-10 text-center">
            <Sprout className="mx-auto h-10 w-10 text-[#4A5951]" strokeWidth={1.4} />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
              No plants matched those exact filters
            </h2>
            <p className="mt-1.5 text-xs text-[#4A5951]">
              Try searching a broader Hindi/English term like “Tulsi”, “Neem”, or clear active
              sunlight/tag filters.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 rounded-full bg-[#0C472D] px-6 py-2.5 text-xs font-semibold text-[#F7F5EE]"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
