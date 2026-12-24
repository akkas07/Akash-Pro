import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Palette,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';
import ProductCard from './ProductCard';

const ITEMS_PER_PAGE = 12;

function toBnDigits(num, lang) {
  const str = String(num);
  if (lang !== 'bn') return str;
  const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return str.replace(/\d/g, (d) => bn[Number(d)]);
}

export default function ProductGrid() {
  const {
    lang,
    t,
    themeConfig,
    updateTheme,
    setIsCustomizerOpen,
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
    activeTenant,
    activeShopConfig,
    activeCategories,
  } = useStore();

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, maxPrice, onlyInStock, searchQuery, sortBy, activeTenant?.id]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const startIndex = filteredProducts.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endIndex = Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length);

  const hasActiveFilters =
    selectedCategory !== 'all' || maxPrice < 25000 || onlyInStock || searchQuery.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('all');
    setMaxPrice(25000);
    setOnlyInStock(false);
    setSearchQuery('');
    setSortBy('featured');
    setCurrentPage(1);
  };

  const goToPage = (page) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const gridClass =
    themeConfig.cardStyle === 'horizontal'
      ? 'grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-5'
      : themeConfig.desktopCols === 3
        ? 'grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6'
        : 'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-5 lg:gap-6';

  const quickCardModes = [
    { id: 'modern', bn: 'মডার্ন', en: 'Modern' },
    { id: 'editorial', bn: 'মিনিমাল', en: 'Minimal' },
    { id: 'dark', bn: 'ডার্ক', en: 'Dark' },
    { id: 'horizontal', bn: 'লিস্ট', en: 'List' },
  ];

  return (
    <section id="shop" className="py-12 sm:py-18" style={{ backgroundColor: 'var(--page-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Quick Card Style Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-brand bg-brand-soft border border-slate-200/70 px-3 py-1 rounded-full mb-2.5">
              {t.brandName}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              {activeShopConfig?.catalogTitle?.[lang] || t.catalog.title}
            </h2>
            <p className="text-slate-500 mt-1.5 text-sm sm:text-base">
              {activeShopConfig?.catalogSubtitle?.[lang] || t.catalog.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* Live Card Style Quick Switcher */}
            <div className="inline-flex items-center p-1 rounded-full bg-white border border-slate-200 shadow-2xs max-w-full overflow-x-auto no-scrollbar">
              {quickCardModes.map((m) => (
                <button
                  key={m.id}
                  onClick={() => updateTheme({ cardStyle: m.id })}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold transition-all cursor-pointer ${
                    themeConfig.cardStyle === m.id
                      ? 'bg-brand text-white shadow-xs'
                      : 'text-slate-600 hover:text-brand'
                  }`}
                >
                  {lang === 'bn' ? m.bn : m.en}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsCustomizerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950 hover:bg-brand text-white text-xs font-extrabold transition-colors cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'ডিজাইন বদলান' : 'Customize'}</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2.5 mb-4 sm:mb-5">
          {activeCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 sm:px-4.5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer active:scale-95 ${
                  active
                    ? 'bg-brand text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-brand hover:border-brand hover:text-white'
                }`}
              >
                {cat[lang]}
              </button>
            );
          })}
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-700 w-full sm:w-auto">
              <SlidersHorizontal className="w-4 h-4 text-brand shrink-0" />
              <span>{t.catalog.priceFilter}</span>
              <span className="text-brand font-extrabold min-w-[66px]">
                {formatCurrency(maxPrice, lang)}
              </span>
              <input
                type="range"
                min={2000}
                max={25000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ accentColor: 'var(--brand-primary)' }}
                className="flex-1 sm:flex-none sm:w-36 cursor-pointer"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                style={{ accentColor: 'var(--brand-primary)' }}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <span>{t.catalog.onlyInStock}</span>
            </label>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.catalog.clearFilters}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 text-xs font-semibold text-slate-600">
            <span className="text-slate-500">
              {lang === 'bn'
                ? `পেজ ${toBnDigits(currentPage, 'bn')}/${toBnDigits(totalPages, 'bn')} • মোট ${toBnDigits(filteredProducts.length, 'bn')}টি`
                : `Page ${currentPage}/${totalPages} • ${filteredProducts.length} items`}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-brand-soft border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="price-asc">{t.catalog.sortPriceAsc}</option>
              <option value="price-desc">{t.catalog.sortPriceDesc}</option>
              <option value="rating">{t.catalog.sortRating}</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {paginatedProducts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-3xl py-16 px-6 text-center">
            <p className="text-lg font-bold text-slate-800">{t.catalog.noResults}</p>
            <p className="text-sm text-slate-500 mt-1">{t.catalog.noResultsSub}</p>
            <button
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-full bg-brand text-white text-sm font-bold hover:bg-brand-dark cursor-pointer"
            >
              {t.catalog.clearFilters}
            </button>
          </div>
        ) : (
          <>
            <div className={gridClass}>
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Responsive Pagination Bar */}
            {totalPages > 1 && (
              <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs">
                <p className="text-xs sm:text-sm font-semibold text-slate-500">
                  {lang === 'bn'
                    ? `প্রতি পেজে ১২টি পণ্য • দেখানো হচ্ছে ${toBnDigits(startIndex, 'bn')}–${toBnDigits(endIndex, 'bn')} (মোট ${toBnDigits(filteredProducts.length, 'bn')}টি)`
                    : `12 products per page • Showing ${startIndex}–${endIndex} of ${filteredProducts.length} items`}
                </p>

                <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-full text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-brand hover:border-brand hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">{lang === 'bn' ? 'আগের পেজ' : 'Prev'}</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => {
                    const active = page === currentPage;
                    return (
                      <button
                        key={page}
                        onClick={() => goToPage(page)}
                        aria-current={active ? 'page' : undefined}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer active:scale-95 ${
                          active
                            ? 'bg-brand text-white shadow-md scale-105'
                            : 'bg-brand-soft border border-slate-200/70 text-slate-700 hover:bg-brand hover:border-brand hover:text-white'
                        }`}
                      >
                        {toBnDigits(page, lang)}
                      </button>
                    );
                  })}

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-brand hover:border-brand hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer active:scale-95"
                  >
                    <span className="hidden sm:inline">{lang === 'bn' ? 'পরের পেজ' : 'Next'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </nav>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
