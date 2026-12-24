import React, { useEffect, useState } from 'react';
import { Check, Link2, MessageCircle, Minus, Plus, ShieldCheck, ShoppingBag, Star, X, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';
import { buildWhatsAppOrderUrl } from '../lib/integrations';
import BookCover3D from './BookCover3D';

export default function ProductModal() {
  const {
    lang,
    t,
    activeProduct,
    setActiveProduct,
    addToCart,
    setIsCheckoutOpen,
    getCategoryLabel,
    activeShopConfig,
    storeSettings,
    buildProductShareUrl,
    showToast,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (activeProduct) {
      setSelectedColor(activeProduct.colors?.[0] || null);
      setSelectedSize(activeProduct.fashionMeta?.sizes?.[0] || null);
      setQty(1);
    }
  }, [activeProduct]);

  if (!activeProduct) return null;

  const isBook = Boolean(activeProduct.bookMeta);
  const isFashion = Boolean(activeProduct.fashionMeta);

  const chosenVariant = selectedSize
    ? {
        id: `${selectedColor?.id || 'std'}-${selectedSize}`,
        name: {
          bn: `${selectedColor?.name?.bn || 'স্ট্যান্ডার্ড'} (${selectedSize})`,
          en: `${selectedColor?.name?.en || 'Standard'} (${selectedSize})`,
        },
      }
    : selectedColor;

  const handleAdd = () => {
    addToCart(activeProduct, qty, chosenVariant);
    setActiveProduct(null);
  };

  const handleBuyNow = () => {
    addToCart(activeProduct, qty, chosenVariant);
    setActiveProduct(null);
    setIsCheckoutOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto"
      onClick={() => setActiveProduct(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[92dvh] overflow-y-auto shadow-2xl border border-orange-100 animate-fade-in-up"
      >
        <div className="grid md:grid-cols-2">
          {/* Image Column */}
          <div className="relative bg-brand-soft p-4 sm:p-6 flex items-center justify-center min-h-[250px] sm:min-h-[340px]">
            {isBook ? (
              <div className="w-full h-[250px] sm:h-[360px] rounded-2xl overflow-hidden">
                <BookCover3D product={activeProduct} lang={lang} size="modal" />
              </div>
            ) : (
              <img
                src={activeProduct.image}
                alt={activeProduct.name[lang]}
                className={`w-full max-h-[280px] sm:max-h-[440px] ${isFashion ? 'object-cover object-top' : 'object-contain'} rounded-2xl`}
              />
            )}
            {activeProduct.badge && (
              <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-brand text-white text-xs font-extrabold shadow-sm">
                {activeProduct.badge[lang]}
              </span>
            )}
            <button
              onClick={() => setActiveProduct(null)}
              className="md:hidden absolute top-4 right-4 w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Details Column */}
          <div className="p-6 sm:p-8 flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-brand">
                  {getCategoryLabel(activeProduct.category)}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-950 mt-1 leading-tight">
                  {activeProduct.name[lang]}
                </h2>
              </div>
              <button
                onClick={() => setActiveProduct(null)}
                className="hidden md:flex w-9 h-9 rounded-full bg-slate-100 hover:bg-[#FFF2EC] hover:text-[#FF5416] items-center justify-center text-slate-600 cursor-pointer shrink-0 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Rating & Stock */}
            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-slate-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {activeProduct.rating} ({activeProduct.reviewCount} {t.catalog.reviews})
              </span>
              <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                {activeProduct.stock > 0
                  ? t.productModal.inStock.replace('{count}', activeProduct.stock)
                  : t.catalog.outOfStock}
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-3xl font-extrabold text-slate-950">
                {formatCurrency(activeProduct.price, lang)}
              </span>
              {activeProduct.originalPrice > activeProduct.price && (
                <span className="text-base text-slate-400 line-through">
                  {formatCurrency(activeProduct.originalPrice, lang)}
                </span>
              )}
            </div>

            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              {activeProduct.description[lang]}
            </p>

            {/* Fashion Size Picker */}
            {isFashion && activeProduct.fashionMeta?.sizes?.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-bold text-slate-700 mb-2">
                  {lang === 'bn' ? 'সাইজ বেছে নিন:' : 'Select Size:'}{' '}
                  <span className="text-brand">{selectedSize}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.fashionMeta.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all cursor-pointer active:scale-95 ${
                        selectedSize === sz
                          ? 'border-brand bg-brand text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-brand'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color / Edition Variants */}
            {activeProduct.colors?.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-bold text-slate-700 mb-2">
                  {activeShopConfig?.variantLabel?.[lang] || t.productModal.colorLabel}{' '}
                  <span className="text-brand">{selectedColor?.name[lang]}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.colors.map((c) => {
                    const active = selectedColor?.id === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedColor(c)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer active:scale-95 ${
                          active
                            ? 'border-brand bg-brand-soft text-brand'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-brand'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-slate-300"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Highlights */}
            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                {t.productModal.highlights}
              </h4>
              <ul className="space-y-1.5">
                {activeProduct.highlights[lang].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#FF5416] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specs Grid */}
            {activeProduct.specs?.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mt-5 p-3.5 bg-[#FFF9F6] rounded-2xl border border-orange-100">
                {activeProduct.specs.map((spec, idx) => (
                  <div key={idx}>
                    <p className="text-[11px] text-slate-400">{spec.label[lang]}</p>
                    <p className="text-xs font-bold text-slate-800">{spec.value}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity & CTA Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <div className="inline-flex items-center justify-between sm:justify-start border border-slate-200 rounded-full bg-slate-50 w-fit">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-slate-600 hover:text-slate-950 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-bold text-slate-900">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(activeProduct.stock || 1, q + 1))}
                  className="p-2.5 text-slate-600 hover:text-slate-950 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAdd}
                disabled={activeProduct.stock <= 0}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-sm font-bold transition-all active:scale-95 cursor-pointer disabled:opacity-40"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.productModal.addToCart}</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={activeProduct.stock <= 0}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-bold shadow-md transition-all active:scale-95 cursor-pointer disabled:opacity-40"
              >
                <Zap className="w-4 h-4" />
                <span>{t.productModal.buyNow}</span>
              </button>
            </div>

            {/* Direct WhatsApp Order & Shareable Product URL Row */}
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={buildWhatsAppOrderUrl({
                  phone: storeSettings?.whatsappNumber || activeShopConfig?.footer?.phone,
                  product: activeProduct,
                  qty,
                  variant: chosenVariant,
                  shopName: t.brandName,
                  productUrl: buildProductShareUrl(activeProduct.id),
                  lang,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-all"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{lang === 'bn' ? 'WhatsApp-এ সরাসরি অর্ডার' : 'Order via WhatsApp'}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  const shareUrl = buildProductShareUrl(activeProduct.id);
                  navigator.clipboard?.writeText(shareUrl);
                  showToast(
                    lang === 'bn'
                      ? 'প্রোডাক্টের শেয়ার লিংক কপি হয়েছে!'
                      : 'Direct product link copied!',
                    'info'
                  );
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-brand-soft border border-brand/25 text-brand hover:bg-brand hover:text-white text-xs font-extrabold transition-all cursor-pointer"
              >
                <Link2 className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'bn' ? 'শেয়ার লিংক কপি করুন' : 'Copy Product Link'}</span>
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{activeShopConfig?.warrantyNote?.[lang] || t.productModal.warrantyNote}</span>
            </div>

            {/* Verified Reviews */}
            {activeProduct.reviews?.length > 0 && (
              <div className="mt-5 pt-4 border-t border-slate-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  {t.productModal.customerReviews}
                </h4>
                <div className="space-y-2.5">
                  {activeProduct.reviews.map((rev, i) => (
                    <div key={i} className="bg-[#FFF9F6] border border-orange-100/70 rounded-xl p-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">{rev.user}</span>
                        <span className="text-slate-400">{rev.date}</span>
                      </div>
                      <p className="text-slate-600 mt-1">{rev.comment[lang]}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
