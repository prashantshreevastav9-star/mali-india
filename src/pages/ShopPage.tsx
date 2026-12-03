import React, { useMemo, useState } from 'react';
import { ArrowRight, Leaf, Sprout, Truck } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { FEATURED_STORE_PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import type { AppRoute, Product, StoreCategory } from '../types';

interface ShopPageProps {
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNavigate: (route: AppRoute) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  onQuickView,
  onAddToCart,
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<StoreCategory>('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return FEATURED_STORE_PRODUCTS;
    return FEATURED_STORE_PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="courtyard-card rounded-3xl p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#A84A2D]">
                <Leaf className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                <span>100% Organic Apothecary Store</span>
              </div>
              <h1 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[#0C472D] sm:text-4xl">
                Pure Organic Khaad, Desi Seeds &amp; Microgreens Kits
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4A5951]">
                Small-batch organic nutrition crafted for Indian pots &amp; kitchen gardens. Free
                Pan-India courier above ₹499.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/plants')}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#0C472D] bg-[#F7F5EE] px-4 py-2.5 text-xs font-semibold text-[#0C472D] hover:bg-[#0C472D] hover:text-[#F7F5EE]"
            >
              <Sprout className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
              <span>Browse All 108+ Live Indian Plants</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {PRODUCT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === 'All'
                  ? FEATURED_STORE_PRODUCTS.length
                  : FEATURED_STORE_PRODUCTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                      : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="rounded-full bg-black/10 px-1.5 py-0.5 text-[10px]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#0C472D]/20 bg-[#EDEAE0]/70 px-4 py-3 text-xs text-[#1C2621]">
          <div className="flex items-start sm:items-center gap-2">
            <Truck className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 text-[#0C472D]" strokeWidth={1.5} />
            <span>
              <strong>100% Real Organic Khaad (Zero Kachra / Zero Urea Fillers)</strong> • Pan-India
              dispatch in 24–48 hrs (Free shipping above ₹499)
            </span>
          </div>
          {activeCategory === 'Live Plants' && (
            <button
              type="button"
              onClick={() => onNavigate('/plants')}
              className="shrink-0 font-semibold text-[#0C472D] underline"
            >
              Viewing 4 featured — See all 108+ Live Plants →
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-5">
          {filteredItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
