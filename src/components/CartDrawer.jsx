import React, { useState } from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';

const FREE_SHIP_THRESHOLD = 5000;

export default function CartDrawer() {
  const {
    lang,
    t,
    cart,
    subtotal,
    discount,
    appliedPromo,
    applyPromoCode,
    clearPromo,
    calcShipping,
    storeSettings,
    updateCartQuantity,
    removeFromCart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);

  if (!isCartOpen) return null;

  const shipping = calcShipping('dhaka');
  const total = Math.max(0, subtotal - discount + shipping);
  const threshold = storeSettings?.freeShipThreshold || FREE_SHIP_THRESHOLD;
  const remainingForFreeShip = Math.max(0, threshold - subtotal);
  const shipProgress = Math.min(100, (subtotal / threshold) * 100);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex justify-end"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-[100dvh] shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-orange-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#FF5416]" />
            <h2 className="text-lg font-extrabold text-slate-950">{t.cart.title}</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF2EC] text-[#FF5416] text-xs font-extrabold">
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#FFF2EC] hover:text-[#FF5416] flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-[#FFF6F2] border-b border-orange-100">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
              <Truck className={`w-4 h-4 shrink-0 ${remainingForFreeShip === 0 ? 'text-emerald-600' : 'text-[#FF5416]'}`} />
              <span>
                {remainingForFreeShip === 0
                  ? t.cart.freeShipUnlocked
                  : t.cart.freeShipProgress.replace(
                      '{amount}',
                      formatCurrency(remainingForFreeShip, lang)
                    )}
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-orange-200/70 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  remainingForFreeShip === 0 ? 'bg-emerald-500' : 'bg-[#FF5416]'
                }`}
                style={{ width: `${shipProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <div className="w-16 h-16 rounded-3xl bg-[#FFF2EC] flex items-center justify-center text-[#FF5416] mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{t.cart.emptyTitle}</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-xs">{t.cart.emptyDesc}</p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-6 px-6 py-3 rounded-full bg-[#FF5416] text-white text-sm font-bold hover:bg-[#E64308] transition-colors cursor-pointer"
              >
                {t.cart.continueShopping}
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartKey}
                className="velora-card flex gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 bg-[#FFF9F6]"
              >
                <img
                  src={item.image}
                  alt={item.name[lang]}
                  className={`${
                    item.image?.includes('/books/covers/')
                      ? 'w-14 h-20 rounded-lg object-cover'
                      : 'w-20 h-20 rounded-xl object-cover'
                  } bg-white border border-orange-100 shrink-0`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
                      {item.name[lang]}
                    </h4>
                    <button
                      onClick={() => removeFromCart(item.cartKey)}
                      className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                      aria-label={t.cart.remove}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{item.color[lang]}</p>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-orange-200/80 rounded-full bg-white">
                      <button
                        onClick={() => updateCartQuantity(item.cartKey, -1)}
                        className="p-1.5 text-slate-600 hover:text-[#FF5416] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.cartKey, 1)}
                        className="p-1.5 text-slate-600 hover:text-[#FF5416] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-extrabold text-slate-950">
                      {formatCurrency(item.price * item.quantity, lang)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {cart.length > 0 && (
          <div className="border-t border-orange-100 p-6 bg-white space-y-4">
            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={t.cart.promoPlaceholder}
                    className="w-full pl-9 pr-3 py-2.5 text-xs font-bold bg-[#FFF9F6] border border-orange-200/80 rounded-xl focus:outline-none focus:border-[#FF5416] uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-[#FF5416] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  {t.cart.apply}
                </button>
              </div>
              {appliedPromo && (
                <div className="flex items-center justify-between text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1.5 rounded-lg">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    {appliedPromo.code} ({appliedPromo.label})
                  </span>
                  <button
                    type="button"
                    onClick={clearPromo}
                    className="text-emerald-700 hover:underline font-semibold cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}
              {promoFeedback && !promoFeedback.ok && (
                <p className="text-xs text-rose-600 font-medium">{promoFeedback.message}</p>
              )}
            </form>

            {/* Summary */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>{t.cart.subtotal}</span>
                <span className="font-semibold text-slate-900">
                  {formatCurrency(subtotal, lang)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>{t.cart.discount}</span>
                  <span className="font-bold">-{formatCurrency(discount, lang)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>{t.cart.shipping}</span>
                <span className="font-bold text-emerald-600">
                  {shipping === 0 ? t.cart.free : formatCurrency(shipping, lang)}
                </span>
              </div>
              <div className="pt-2.5 border-t border-slate-200 flex justify-between text-base font-extrabold text-slate-950">
                <span>{t.cart.total}</span>
                <span>{formatCurrency(total, lang)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3.5 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white font-extrabold text-sm shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
            >
              <span>{t.cart.checkoutBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
