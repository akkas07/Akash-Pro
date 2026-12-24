import React from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';
import ProductCard from './ProductCard';

const CATEGORY_KEYS = ['all', 'wearables', 'smart-home', 'desk-tech', 'eco-wellness', 'everyday-carry'];

export default function ProductGrid() {
  const {
    lang,
    t,
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    maxPrice,
    setMaxPrice,
    onlyInStock,
    setOnlyInStock,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const hasActiveFilters =
    selectedCategory !== 'all' || maxPrice < 12000 || onlyInStock || searchQuery.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('all');
    setMaxPrice(12000);
    setOnlyInStock(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section id="shop" className="py-12 sm:py-18 bg-[#FFF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#FF5416] bg-[#FFF2EC] border border-orange-200/70 px-3 py-1 rounded-full mb-2.5">
              {t.brandName} 2027
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              {t.catalog.title}
            </h2>
            <p className="text-slate-500 mt-1.5 text-sm sm:text-base">{t.catalog.subtitle}</p>
          </div>
          <p className="text-sm font-semibold text-slate-600">
            <span className="text-[#FF5416] font-extrabold">{filteredProducts.length}</span>{' '}
            {t.catalog.showing}
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5">
          {CATEGORY_KEYS.map((key) => {
            const active = selectedCategory === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`px-4.5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                  active
                    ? 'bg-[#FF5416] text-white shadow-md shadow-orange-500/25'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-[#FF5416]/50 hover:text-[#FF5416] hover:bg-[#FFF8F5]'
                }`}
              >
                {t.categories[key]}
              </button>
            );
          })}
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-orange-100 rounded-2xl p-3.5 sm:p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-700 w-full sm:w-auto">
              <SlidersHorizontal className="w-4 h-4 text-[#FF5416] shrink-0" />
              <span>{t.catalog.priceFilter}</span>
              <span className="text-[#FF5416] font-extrabold min-w-[60px]">
                {formatCurrency(maxPrice, lang)}
              </span>
              <input
                type="range"
                min={3000}
                max={12000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="flex-1 sm:flex-none sm:w-36 accent-[#FF5416] cursor-pointer"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="w-4 h-4 rounded accent-[#FF5416] cursor-pointer"
              />
              <span>{t.catalog.onlyInStock}</span>
            </label>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5416] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.catalog.clearFilters}</span>
              </button>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <span>{t.catalog.sortLabel}</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#FFF9F6] border border-orange-200/70 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#FF5416] cursor-pointer"
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="price-asc">{t.catalog.sortPriceAsc}</option>
              <option value="price-desc">{t.catalog.sortPriceDesc}</option>
              <option value="rating">{t.catalog.sortRating}</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-orange-100 rounded-3xl py-16 px-6 text-center">
            <p className="text-lg font-bold text-slate-800">{t.catalog.noResults}</p>
            <p className="text-sm text-slate-500 mt-1">{t.catalog.noResultsSub}</p>
            <button
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#FF5416] text-white text-sm font-bold hover:bg-[#E64308] cursor-pointer"
            >
              {t.catalog.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[540px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
