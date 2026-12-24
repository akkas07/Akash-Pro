import React, { useState } from 'react';
import { BookOpen, Check, Eye, Heart, ShieldCheck, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';
import BookCover3D from './BookCover3D';

export default function ProductCard({ product }) {
  const { lang, t, themeConfig, addToCart, wishlist, toggleWishlist, setActiveProduct, getCategoryLabel, activeShopConfig } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [selectedSize, setSelectedSize] = useState(product.fashionMeta?.sizes?.[0] || null);
  const [isSelectedFlash, setIsSelectedFlash] = useState(false);
  const isBook = Boolean(product.bookMeta);
  const isFashion = Boolean(product.fashionMeta);
  const addLabel = activeShopConfig?.addBtnLabel?.[lang] || t.catalog.addToCart;

  const isWishlisted = wishlist.includes(product.id);
  const savePercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const styleMode = themeConfig?.cardStyle || 'modern'; // 'modern' | 'editorial' | 'dark' | 'horizontal'
  const isDark = styleMode === 'dark';
  const isEditorial = styleMode === 'editorial';
  const isHorizontal = styleMode === 'horizontal';

  const handleCardClick = () => {
    setIsSelectedFlash(true);
    setTimeout(() => setIsSelectedFlash(false), 350);
    setActiveProduct(product);
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    if (product.stock <= 0) return;
    addToCart(product, 1, selectedColor || product.colors?.[0]);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  // ==================== HORIZONTAL / COMPACT LIST CARD ====================
  if (isHorizontal) {
    return (
      <article
        onClick={handleCardClick}
        style={{ borderRadius: 'var(--card-radius)' }}
        className={`velora-card group bg-white border overflow-hidden flex flex-col sm:flex-row cursor-pointer select-none ${
          isSelectedFlash ? 'border-brand ring-4 ring-orange-500/20' : 'border-slate-200/85'
        }`}
      >
        <div className="relative sm:w-44 md:w-48 aspect-square sm:aspect-auto bg-brand-soft overflow-hidden shrink-0">
          {isBook ? (
            <BookCover3D product={product} lang={lang} size="card" />
          ) : (
            <img
              src={product.image}
              alt={product.name[lang]}
              loading="lazy"
              className={`w-full h-full object-cover ${isFashion ? 'object-top' : ''} group-hover:scale-106 transition-transform duration-500`}
            />
          )}
          {themeConfig.showBadges && savePercent > 0 && (
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-brand text-white text-[10px] font-extrabold">
              {t.catalog.saveBadge.replace('{percent}', savePercent)}
            </span>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between gap-2.5 min-w-0">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs mb-1">
              <span className="font-bold text-brand bg-brand-soft px-2.5 py-0.5 rounded-full text-[11px]">
                {getCategoryLabel(product.category)}
              </span>
              {themeConfig.showRating && (
                <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {product.rating}
                </span>
              )}
            </div>
            <h3 className="text-base font-extrabold text-slate-950 group-hover:text-brand transition-colors line-clamp-1">
              {product.name[lang]}
            </h3>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
              {product.tagline[lang]}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div>
              <p className="text-lg font-extrabold text-slate-950">
                {formatCurrency(product.price, lang)}
              </p>
              {product.originalPrice > product.price && (
                <p className="text-xs text-slate-400 line-through">
                  {formatCurrency(product.originalPrice, lang)}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product.id);
                }}
                className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer ${
                  isWishlisted
                    ? 'bg-brand text-white border-brand'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-brand'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleQuickAdd}
                disabled={product.stock === 0}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer active:scale-95 disabled:opacity-40 ${
                  justAdded ? 'bg-emerald-600 text-white' : 'bg-brand hover:bg-brand-dark text-white'
                }`}
              >
                {justAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
                <span>{justAdded ? t.catalog.added : t.catalog.addToCart}</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // ==================== MODERN / EDITORIAL / DARK LUXURY CARDS ====================
  return (
    <article
      onClick={handleCardClick}
      style={{ borderRadius: 'var(--card-radius)' }}
      className={`velora-card group relative border overflow-hidden flex flex-col cursor-pointer select-none ${
        isDark
          ? 'bg-slate-950 text-white border-slate-800'
          : isEditorial
            ? 'bg-white text-slate-900 border-slate-900/15 shadow-none'
            : 'bg-white text-slate-900 border-slate-200/80'
      } ${isSelectedFlash ? 'border-brand ring-4 ring-orange-500/20' : ''}`}
    >
      {/* Top animated brand accent bar */}
      <div
        className="h-1 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: 'var(--brand-primary)' }}
      />

      {/* Product Media Stage */}
      <div
        className={`relative ${isFashion ? 'aspect-[4/5]' : 'aspect-square'} overflow-hidden ${
          isEditorial ? 'm-0' : 'm-1.5 sm:m-2.5 mb-0 rounded-xl sm:rounded-2xl'
        } ${isDark ? 'bg-slate-900' : 'bg-brand-soft'}`}
      >
        {isBook ? (
          <BookCover3D product={product} lang={lang} size="card" />
        ) : (
          <img
            src={product.image}
            alt={product.name[lang]}
            loading="lazy"
            className={`w-full h-full object-cover ${isFashion ? 'object-top' : ''} group-hover:scale-108 transition-transform duration-500 ease-out`}
          />
        )}

        {/* Top Badges */}
        {themeConfig.showBadges && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1 sm:gap-1.5 max-w-[70%]">
            {product.badge && (
              <span
                className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-extrabold tracking-wide shadow-xs backdrop-blur-sm truncate ${
                  isDark
                    ? 'bg-slate-950/85 text-white border border-white/15'
                    : 'bg-white/95 text-slate-900 border border-slate-200/70'
                }`}
              >
                {product.badge[lang]}
              </span>
            )}
            {savePercent > 0 && (
              <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-brand text-white text-[9px] sm:text-[11px] font-extrabold w-fit shadow-sm">
                {t.catalog.saveBadge.replace('{percent}', savePercent)}
              </span>
            )}
          </div>
        )}

        {/* Wishlist & Quick View */}
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex flex-col gap-1.5 sm:gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full backdrop-blur-md flex items-center justify-center shadow-sm transition-all cursor-pointer active:scale-90 ${
              isWishlisted
                ? 'bg-brand text-white'
                : 'bg-white/95 text-slate-600 hover:bg-brand-soft hover:text-brand'
            }`}
            aria-label="Toggle wishlist"
          >
            <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveProduct(product);
            }}
            className="hidden sm:flex w-9 h-9 rounded-full bg-white/95 hover:bg-brand text-slate-700 hover:text-white backdrop-blur-md items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 cursor-pointer active:scale-90"
            aria-label={t.catalog.quickView}
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Stock / Verified Pill */}
        {product.stock > 0 && product.stock <= 6 && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-brand-soft/95 border border-brand/30 text-brand text-[11px] font-extrabold">
            {t.catalog.lowStock.replace('{count}', product.stock)}
          </div>
        )}
        {product.stock > 6 && !isEditorial && (
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-emerald-50/95 border border-emerald-200/80 text-emerald-700 text-[10px] font-extrabold inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
            {isBook ? <BookOpen className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
            <span>
              {isBook
                ? lang === 'bn'
                  ? 'অরিজিনাল প্রিন্ট'
                  : 'Original Print'
                : isFashion
                  ? lang === 'bn'
                    ? 'চেক করে ডেলিভারি'
                    : 'Open-Box COD'
                  : lang === 'bn'
                    ? 'সেফ COD রেডি'
                    : 'Safe COD Ready'}
            </span>
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center">
            <span className="px-4 py-1.5 rounded-full bg-white text-slate-900 text-xs font-extrabold uppercase tracking-wider">
              {t.catalog.outOfStock}
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-2.5 pt-2.5 sm:p-4.5 sm:pt-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-1.5 text-[10px] sm:text-xs mb-1 sm:mb-1.5">
          <span
            className={`font-bold px-2 py-0.5 sm:px-2.5 rounded-full text-[9.5px] sm:text-[11px] truncate max-w-[65%] ${
              isDark ? 'bg-white/10 text-white' : 'text-brand bg-brand-soft'
            }`}
          >
            {getCategoryLabel(product.category)}
          </span>
          {themeConfig.showRating && (
            <span
              className={`inline-flex items-center gap-0.5 sm:gap-1 font-bold shrink-0 ${
                isDark ? 'text-slate-200' : 'text-slate-800'
              }`}
            >
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
              {product.rating}
              <span className="hidden sm:inline text-slate-400 font-normal">({product.reviewCount})</span>
            </span>
          )}
        </div>

        <h3
          className={`text-[13px] sm:text-[15px] font-extrabold leading-snug group-hover:text-brand transition-colors line-clamp-2 ${
            isDark ? 'text-white' : 'text-slate-950'
          }`}
        >
          {product.name[lang]}
        </h3>
        {isBook ? (
          <div className="mt-1 space-y-0.5">
            <p className={`text-[11px] sm:text-xs font-bold truncate ${isDark ? 'text-orange-300' : 'text-brand'}`}>
              {lang === 'bn' ? product.bookMeta.authorBn : product.bookMeta.authorEn}
            </p>
            <p className={`text-[10px] sm:text-[11px] truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {product.bookMeta.publisherBn} • {product.bookMeta.pages} {lang === 'bn' ? 'পৃষ্ঠা' : 'pages'}
            </p>
          </div>
        ) : (
          <p
            className={`text-[11px] sm:text-xs mt-1 sm:mt-1.5 line-clamp-2 leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {product.tagline[lang]}
          </p>
        )}

        {/* Fashion Boutique Size Chips OR Color Swatches */}
        {isFashion && product.fashionMeta?.sizes?.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            {product.fashionMeta.sizes.map((sz) => (
              <button
                type="button"
                key={sz}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(sz);
                }}
                className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold border transition-all cursor-pointer ${
                  selectedSize === sz
                    ? 'bg-brand text-white border-brand'
                    : isDark
                      ? 'bg-slate-900 border-slate-700 text-slate-300'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-brand'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        ) : themeConfig.showSwatches && product.colors?.length > 0 ? (
          <div className="hidden sm:flex items-center gap-2 mt-3">
            {product.colors.map((c) => {
              const active = selectedColor?.id === c.id;
              return (
                <button
                  type="button"
                  key={c.id}
                  title={c.name[lang]}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(c);
                  }}
                  className={`w-4.5 h-4.5 rounded-full border-2 transition-all cursor-pointer ${
                    active ? 'border-brand scale-115' : 'border-slate-300 hover:scale-110'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  aria-label={c.name[lang]}
                />
              );
            })}
            {selectedColor && (
              <span className="text-[11px] font-medium text-slate-400 truncate">
                {selectedColor.name[lang]}
              </span>
            )}
          </div>
        ) : null}

        {/* Editorial Style: Full-width sleek bottom button */}
        {isEditorial ? (
          <div className="mt-auto pt-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <p className="text-lg font-extrabold text-slate-950">
                {formatCurrency(product.price, lang)}
              </p>
              {product.originalPrice > product.price && (
                <p className="text-xs text-slate-400 line-through">
                  {formatCurrency(product.originalPrice, lang)}
                </p>
              )}
            </div>
            <button
              onClick={handleQuickAdd}
              disabled={product.stock === 0}
              className={`w-full py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-98 disabled:opacity-40 ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-950 hover:bg-brand text-white'
              }`}
            >
              {justAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
              <span>{justAdded ? t.catalog.added : t.catalog.addToCart}</span>
            </button>
          </div>
        ) : (
          /* Modern & Dark Style: Clean responsive price + pill CTA */
          <div
            className={`mt-auto pt-2.5 sm:pt-4 border-t flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-2.5 ${
              isDark ? 'border-slate-800' : 'border-slate-100'
            }`}
          >
            <div className="flex items-baseline sm:flex-col gap-1.5 sm:gap-0">
              <p className={`text-sm sm:text-lg font-extrabold ${isDark ? 'text-white' : 'text-slate-950'}`}>
                {formatCurrency(product.price, lang)}
              </p>
              {product.originalPrice > product.price && (
                <p className="text-[10px] sm:text-xs text-slate-400 line-through">
                  {formatCurrency(product.originalPrice, lang)}
                </p>
              )}
            </div>

            <button
              onClick={handleQuickAdd}
              disabled={product.stock === 0}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-extrabold border transition-all cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed shrink-0 ${
                justAdded
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/25'
                  : isDark
                    ? 'bg-brand border-brand hover:bg-brand-dark text-white'
                    : 'bg-brand-soft border-brand/25 text-brand hover:bg-brand hover:border-brand hover:text-white group-hover:bg-brand group-hover:border-brand group-hover:text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>{t.catalog.added}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{addLabel}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
