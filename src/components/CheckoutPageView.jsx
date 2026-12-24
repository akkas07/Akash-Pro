import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Banknote,
  CheckCircle2,
  CreditCard,
  Gift,
  Lock,
  MapPin,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Tag,
  Trash2,
  User,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';

export default function CheckoutPageView() {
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
    calcRewardEarn,
    updateCartQuantity,
    removeFromCart,
    placeOrder,
    currentCustomer,
    setIsAuthModalOpen,
    switchView,
    openTrackerWithId,
    storeSettings,
  } = useStore();

  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [useRewardPoints, setUseRewardPoints] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState(null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'dhaka',
    address: '',
    note: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [paymentFields, setPaymentFields] = useState({
    walletNumber: '',
    trxId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  // Auto-fill when logged-in customer enters checkout
  useEffect(() => {
    if (currentCustomer) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || currentCustomer.name || '',
        phone: prev.phone || currentCustomer.phone || '',
        email: prev.email || currentCustomer.email || '',
        city: currentCustomer.city || prev.city || 'dhaka',
        address: prev.address || currentCustomer.address || '',
      }));
    }
  }, [currentCustomer]);

  const shipping = calcShipping(form.city);
  const beforeRewardTotal = Math.max(0, subtotal - discount + shipping);
  const maxRedeemable = currentCustomer
    ? Math.min(currentCustomer.points, Math.floor(beforeRewardTotal * 0.5))
    : 0;
  const rewardDiscount = useRewardPoints && currentCustomer ? maxRedeemable : 0;
  const total = Math.max(0, beforeRewardTotal - rewardDiscount);
  const estimatedEarn = calcRewardEarn(total);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoMsg(res);
    if (res.ok) setPromoInput('');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError(t.checkout.requiredError);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if ((paymentMethod === 'bkash' || paymentMethod === 'nagad') && !paymentFields.walletNumber.trim()) {
      setError(t.checkout.paymentError);
      return;
    }
    if (paymentMethod === 'card' && !paymentFields.cardNumber.trim()) {
      setError(t.checkout.paymentError);
      return;
    }

    setError('');
    const order = placeOrder({
      customer: form,
      paymentMethod,
      paymentMeta: paymentFields,
      useRewardPoints,
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const paymentOptions = [
    {
      id: 'cod',
      label: t.checkout.cod,
      icon: Banknote,
      badge: 'Safe COD',
      accent: 'border-emerald-500 bg-emerald-50/70 text-emerald-900',
      dot: 'bg-emerald-500',
    },
    {
      id: 'bkash',
      label: t.checkout.bkash,
      icon: Smartphone,
      badge: 'Instant',
      accent: 'border-pink-500 bg-pink-50/70 text-pink-900',
      dot: 'bg-[#E2136E]',
    },
    {
      id: 'nagad',
      label: t.checkout.nagad,
      icon: Smartphone,
      badge: '0% Fee',
      accent: 'border-brand bg-brand-soft text-slate-950',
      dot: 'bg-brand',
    },
    {
      id: 'card',
      label: t.checkout.card,
      icon: CreditCard,
      badge: 'SSL Secure',
      accent: 'border-indigo-500 bg-indigo-50/70 text-indigo-900',
      dot: 'bg-indigo-600',
    },
  ];

  // ==================== OFFICIAL 1-PAGE INVOICE RECEIPT AFTER ORDER ====================
  if (confirmedOrder) {
    const orderDateStr = new Date(confirmedOrder.createdAt).toLocaleString(
      lang === 'bn' ? 'bn-BD' : 'en-US',
      { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' }
    );
    const isPaid = confirmedOrder.paymentMethod !== 'cod';

    return (
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 min-h-[75vh]">
        <div className="max-w-3xl mx-auto space-y-5">
          {/* Action bar hidden on print */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setConfirmedOrder(null);
                switchView('store');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-brand text-xs sm:text-sm font-bold text-slate-700 hover:text-brand cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.checkout.continueShopping}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-950 hover:bg-brand text-white text-xs sm:text-sm font-extrabold cursor-pointer transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>{t.checkout.printReceipt}</span>
              </button>
              <button
                onClick={() => openTrackerWithId(confirmedOrder.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                <PackageCheck className="w-4 h-4" />
                <span>{t.checkout.trackThisOrder}</span>
              </button>
              {currentCustomer && (
                <button
                  onClick={() => {
                    setConfirmedOrder(null);
                    switchView('account');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'আমার রিওয়ার্ড' : 'My Rewards'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Complete 1-Page Printable Official Invoice Sheet */}
          <div className="print-invoice-sheet bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 space-y-6 animate-fade-in-up">
            {/* Store & Invoice Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-brand text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <h1 className="text-xl font-extrabold text-slate-950">{t.brandName}</h1>
                </div>
                <p className="text-xs text-slate-500 mt-1.5">{t.footer.address}</p>
                <p className="text-xs text-slate-500">
                  {t.footer.phone} • {t.footer.email}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.checkout.successTitle}
                </span>
                <p className="text-xs text-slate-500 mt-2">
                  {t.checkout.orderIdLabel}:{' '}
                  <span className="font-mono font-extrabold text-slate-950 text-sm">
                    {confirmedOrder.id}
                  </span>
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{orderDateStr}</p>
              </div>
            </div>

            {/* Reward Earned Banner */}
            {confirmedOrder.earnedPoints > 0 && (
              <div className="px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center gap-2 text-emerald-800 text-xs sm:text-sm font-extrabold">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {lang === 'bn'
                    ? `অভিনন্দন! এই অর্ডারে +${confirmedOrder.earnedPoints} রিওয়ার্ড পয়েন্ট (৳${confirmedOrder.earnedPoints}) আপনার অ্যাকাউন্টে যুক্ত হয়েছে!`
                    : `Congrats! +${confirmedOrder.earnedPoints} Reward Points (৳${confirmedOrder.earnedPoints}) added to your wallet!`}
                </span>
              </div>
            )}

            {/* 2-Column Structured Customer + Order Metadata */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1 text-xs">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {lang === 'bn' ? 'কাস্টমার ও ডেলিভারি ঠিকানা' : 'Customer & Delivery Details'}
                </p>
                <p className="text-sm font-extrabold text-slate-950 pt-0.5">
                  {confirmedOrder.customer.name}
                </p>
                <p className="text-slate-700 font-semibold flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-brand" />
                  {confirmedOrder.customer.phone}
                </p>
                {confirmedOrder.customer.email && (
                  <p className="text-slate-600">{confirmedOrder.customer.email}</p>
                )}
                <p className="text-slate-700 flex items-start gap-1.5 pt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                  <span>{confirmedOrder.customer.address}</span>
                </p>
                {confirmedOrder.customer.note && (
                  <p className="text-[11px] text-slate-500 italic pt-1">
                    Note: {confirmedOrder.customer.note}
                  </p>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 text-xs">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {lang === 'bn' ? 'পেমেন্ট ও ডেলিভারি তথ্য' : 'Payment & Fulfillment'}
                </p>
                <div className="flex justify-between pt-0.5">
                  <span className="text-slate-500">{lang === 'bn' ? 'পেমেন্ট মাধ্যম:' : 'Payment:'}</span>
                  <span className="font-extrabold text-slate-900 uppercase">
                    {confirmedOrder.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{lang === 'bn' ? 'পেমেন্ট স্ট্যাটাস:' : 'Status:'}</span>
                  <span className={`font-extrabold ${isPaid ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {isPaid
                      ? lang === 'bn'
                        ? 'পেইড (Paid)'
                        : 'Paid'
                      : lang === 'bn'
                        ? 'ক্যাশ অন ডেলিভারি'
                        : 'Cash on Delivery'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{lang === 'bn' ? 'ডেলিভারি এলাকা:' : 'Zone:'}</span>
                  <span className="font-bold text-slate-800">
                    {confirmedOrder.customer.city === 'dhaka'
                      ? lang === 'bn'
                        ? 'ঢাকা সিটি'
                        : 'Dhaka City'
                      : lang === 'bn'
                        ? 'ঢাকার বাইরে'
                        : 'Outside Dhaka'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{t.checkout.estimatedDelivery}:</span>
                  <span className="font-bold text-emerald-700">
                    {confirmedOrder.customer.city === 'dhaka'
                      ? t.checkout.deliveryTimeDhaka
                      : t.checkout.deliveryTimeOutside}
                  </span>
                </div>
              </div>
            </div>

            {/* Itemized Table */}
            <div className="rounded-2xl border border-slate-200 overflow-hidden">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase text-slate-500">
                    <th className="py-2.5 px-4">{lang === 'bn' ? 'পণ্যের বিবরণ' : 'Item'}</th>
                    <th className="py-2.5 px-3 text-center">{lang === 'bn' ? 'দাম' : 'Price'}</th>
                    <th className="py-2.5 px-3 text-center">{lang === 'bn' ? 'সংখ্যা' : 'Qty'}</th>
                    <th className="py-2.5 px-4 text-right">{lang === 'bn' ? 'মোট' : 'Total'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {confirmedOrder.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-4">
                        <p className="font-bold text-slate-900">{item.name[lang]}</p>
                        <p className="text-[11px] text-slate-500">{item.color}</p>
                      </td>
                      <td className="py-3 px-3 text-center text-slate-600 whitespace-nowrap">
                        {formatCurrency(item.price, lang)}
                      </td>
                      <td className="py-3 px-3 text-center font-bold text-slate-800">
                        {item.quantity}
                      </td>
                      <td className="py-3 px-4 text-right font-extrabold text-slate-950 whitespace-nowrap">
                        {formatCurrency(item.price * item.quantity, lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Exact Totals Block */}
            <div className="flex justify-end">
              <div className="w-full sm:w-80 space-y-2 text-sm bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                <div className="flex justify-between text-slate-600">
                  <span>{t.cart.subtotal}</span>
                  <span className="font-bold text-slate-900">
                    {formatCurrency(confirmedOrder.subtotal, lang)}
                  </span>
                </div>
                {confirmedOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>{t.cart.discount}</span>
                    <span className="font-bold">-{formatCurrency(confirmedOrder.discount, lang)}</span>
                  </div>
                )}
                {confirmedOrder.redeemedPoints > 0 && (
                  <div className="flex justify-between text-brand">
                    <span>{lang === 'bn' ? 'রিওয়ার্ড পয়েন্ট ডিসকাউন্ট' : 'Reward Points Used'}</span>
                    <span className="font-bold">
                      -{formatCurrency(confirmedOrder.redeemedPoints, lang)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>{t.cart.shipping}</span>
                  <span className="font-bold text-emerald-700">
                    {confirmedOrder.shipping === 0
                      ? t.cart.free
                      : formatCurrency(confirmedOrder.shipping, lang)}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-slate-300 flex justify-between text-lg font-extrabold text-slate-950">
                  <span>{t.cart.total}</span>
                  <span>{formatCurrency(confirmedOrder.total, lang)}</span>
                </div>
              </div>
            </div>

            <p className="text-center text-[11px] text-slate-400 pt-2 border-t border-slate-100">
              {t.productModal.warrantyNote} • {t.brandName}
            </p>
          </div>
        </div>
      </section>
    );
  }

  // ==================== EMPTY CART STATE ====================
  if (cart.length === 0) {
    return (
      <section className="py-16 px-4 text-center max-w-md mx-auto min-h-[70vh] flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-3xl bg-brand-soft text-brand flex items-center justify-center mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-950">{t.cart.emptyTitle}</h2>
        <p className="text-sm text-slate-500 mt-1">{t.cart.emptyDesc}</p>
        <button
          onClick={() => switchView('store')}
          className="mt-6 px-6 py-3 rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-extrabold cursor-pointer"
        >
          {t.cart.continueShopping}
        </button>
      </section>
    );
  }

  // ==================== TRUE SINGLE-PAGE CHECKOUT (ALL DATA ON 1 PAGE!) ====================
  return (
    <section className="py-6 sm:py-10 min-h-[80vh]" style={{ backgroundColor: 'var(--page-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => switchView('store')}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-brand text-slate-700 hover:text-brand flex items-center justify-center cursor-pointer transition-colors"
              title={lang === 'bn' ? 'স্টোরে ফিরুন' : 'Back to Store'}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 flex items-center gap-2">
                <Lock className="w-5 h-5 text-brand" />
                <span>{t.checkout.title}</span>
              </h1>
              <p className="text-xs text-slate-500">
                {lang === 'bn'
                  ? 'একই পেজে ডেলিভারি তথ্য, পেমেন্ট মেথড, প্রোমো কোড, রিওয়ার্ড ও অর্ডার সামারি সাজানো আছে'
                  : 'All shipping details, payment method, promo code, rewards & itemized summary on one clean page'}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
            <ShieldCheck className="w-4 h-4" />
            <span>{lang === 'bn' ? '১০০% নিরাপদ চেকআউট' : '100% Secure Checkout'}</span>
          </span>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-bold">
            {error}
          </div>
        )}

        {/* Main 1-Page 2-Column Layout */}
        <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Customer Login Status + Section 1 (Delivery) + Section 2 (Payment) ALL ON ONE PAGE */}
          <div className="lg:col-span-7 space-y-5">
            {/* Customer Rewards Status Strip */}
            {currentCustomer ? (
              <div className="p-4 rounded-2xl bg-emerald-50/90 border border-emerald-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-xs text-emerald-900">
                  <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-extrabold text-sm">
                      {currentCustomer.name} • {currentCustomer.points}{' '}
                      {lang === 'bn' ? 'রিওয়ার্ড পয়েন্ট' : 'Reward Points'}
                    </p>
                    <p className="text-xs text-emerald-700">
                      {lang === 'bn'
                        ? `এই অর্ডার কনফার্ম করলে +${estimatedEarn} রিওয়ার্ড পয়েন্ট আপনার অ্যাকাউন্টে যোগ হবে!`
                        : `You will earn +${estimatedEarn} reward points when you place this order!`}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-brand-soft border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs text-slate-800">
                  <Gift className="w-5 h-5 text-brand shrink-0" />
                  <span className="font-bold">
                    {lang === 'bn'
                      ? `লগইন করলে এই অর্ডারে +${estimatedEarn} রিওয়ার্ড পয়েন্ট ফ্রি পাবেন!`
                      : `Sign in to earn +${estimatedEarn} reward points on this order!`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAuthModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'লগইন / অ্যাকাউন্ট' : 'Sign In'}</span>
                </button>
              </div>
            )}

            {/* SECTION 1: Delivery & Shipping Information */}
            <div className="bg-white rounded-3xl border border-slate-200/85 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                <span className="w-7 h-7 rounded-full bg-brand text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <h2 className="text-base font-extrabold text-slate-950">{t.checkout.step1}</h2>
                  <p className="text-xs text-slate-500">
                    {lang === 'bn'
                      ? 'আপনার নাম, মোবাইল ও পূর্ণ ঠিকানা দিন'
                      : 'Enter recipient name, phone & full street address'}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.checkout.fullName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={lang === 'bn' ? 'আপনার পূর্ণ নাম লিখুন' : 'e.g. Ariyan Ahmed'}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.checkout.phone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="017XX-XXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.checkout.email}
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.checkout.city} *
                  </label>
                  <select
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
                  >
                    <option value="dhaka">
                      {lang === 'bn'
                        ? `ঢাকা সিটি (৳${storeSettings.dhakaShipping} • ২৪ ঘণ্টা)`
                        : `Dhaka City (৳${storeSettings.dhakaShipping} • 24h)`}
                    </option>
                    <option value="outside">
                      {lang === 'bn'
                        ? `ঢাকার বাইরে (৳${storeSettings.outsideShipping} • ৪৮ ঘণ্টা)`
                        : `Outside Dhaka (৳${storeSettings.outsideShipping} • 48h)`}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.checkout.address} *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder={
                    lang === 'bn' ? 'বাসা নং, রোড, এলাকা, থানা, জেলা' : 'House #, Road #, Area, District'
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.checkout.note}
                </label>
                <input
                  type="text"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder={lang === 'bn' ? 'যেমন: ডেলিভারির আগে কল দেবেন' : 'e.g. Call before arrival'}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
                />
              </div>
            </div>

            {/* SECTION 2: Payment Method (Right on the same page!) */}
            <div className="bg-white rounded-3xl border border-slate-200/85 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                <span className="w-7 h-7 rounded-full bg-brand text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <h2 className="text-base font-extrabold text-slate-950">{t.checkout.step2}</h2>
                  <p className="text-xs text-slate-500">{t.checkout.selectPayment}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {paymentOptions.map((opt) => {
                  const active = paymentMethod === opt.id;
                  const Icon = opt.icon;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => {
                        setPaymentMethod(opt.id);
                        setError('');
                      }}
                      className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer active:scale-98 ${
                        active
                          ? opt.accent
                          : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${opt.dot}`} />
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/80 text-slate-700">
                          {opt.badge}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 font-bold text-xs sm:text-sm">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{opt.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {(paymentMethod === 'bkash' || paymentMethod === 'nagad') && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid sm:grid-cols-2 gap-3">
                  <p className="sm:col-span-2 text-xs font-semibold text-slate-600">
                    {lang === 'bn'
                      ? `মার্চেন্ট নম্বর: 01700-202700 • পরিশোধযোগ্য: ${formatCurrency(total, lang)}`
                      : `Merchant Wallet: 01700-202700 • Payable: ${formatCurrency(total, lang)}`}
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.checkout.walletNumber} *
                    </label>
                    <input
                      type="tel"
                      value={paymentFields.walletNumber}
                      onChange={(e) =>
                        setPaymentFields({ ...paymentFields, walletNumber: e.target.value })
                      }
                      placeholder="01XXXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-brand"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.checkout.trxId}
                    </label>
                    <input
                      type="text"
                      value={paymentFields.trxId}
                      onChange={(e) =>
                        setPaymentFields({ ...paymentFields, trxId: e.target.value })
                      }
                      placeholder="TRX2027DEMO"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-brand uppercase"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.checkout.cardNumber} *
                    </label>
                    <input
                      type="text"
                      value={paymentFields.cardNumber}
                      onChange={(e) =>
                        setPaymentFields({ ...paymentFields, cardNumber: e.target.value })
                      }
                      placeholder="4532 •••• •••• 2027"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-brand font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.checkout.cardExpiry}
                      </label>
                      <input
                        type="text"
                        value={paymentFields.cardExpiry}
                        onChange={(e) =>
                          setPaymentFields({ ...paymentFields, cardExpiry: e.target.value })
                        }
                        placeholder="08/29"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-brand"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {t.checkout.cardCvc}
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        value={paymentFields.cardCvc}
                        onChange={(e) =>
                          setPaymentFields({ ...paymentFields, cardCvc: e.target.value })
                        }
                        placeholder="•••"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-brand"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 font-semibold">
                  {t.checkout.codNote}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Order Summary + Items + Promo + Rewards + Confirm CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-3xl border border-slate-200/85 p-5 sm:p-6 shadow-md space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-brand text-white text-xs font-extrabold flex items-center justify-center">
                  3
                </span>
                <h2 className="text-base font-extrabold text-slate-950">{t.checkout.orderSummary}</h2>
              </div>
              <span className="text-xs font-extrabold text-brand bg-brand-soft px-2.5 py-1 rounded-full">
                {cart.reduce((s, i) => s + i.quantity, 0)} {lang === 'bn' ? 'টি পণ্য' : 'items'}
              </span>
            </div>

            {/* Editable Cart Items right inside 1-Page Checkout */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-50 border border-slate-200/70"
                >
                  <img
                    src={item.image}
                    alt={item.name[lang]}
                    className="w-14 h-14 rounded-xl object-cover bg-white border border-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 line-clamp-1">{item.name[lang]}</p>
                    <p className="text-[11px] text-slate-500">{item.color[lang]}</p>
                    <div className="flex items-center justify-between mt-1.5">
                      <div className="inline-flex items-center border border-slate-200 rounded-full bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, -1)}
                          className="p-1 text-slate-600 hover:text-brand cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-extrabold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, 1)}
                          className="p-1 text-slate-600 hover:text-brand cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-xs font-extrabold text-slate-950">
                        {formatCurrency(item.price * item.quantity, lang)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.cartKey)}
                    className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer self-start"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Promo Code Input */}
            <div className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={t.cart.promoPlaceholder}
                    className="w-full pl-8 pr-3 py-2 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand uppercase"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-brand text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  {t.cart.apply}
                </button>
              </div>
              {appliedPromo && (
                <div className="flex items-center justify-between text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1.5 rounded-lg">
                  <span className="font-bold">
                    ✓ {appliedPromo.code} ({appliedPromo.label})
                  </span>
                  <button type="button" onClick={clearPromo} className="font-bold cursor-pointer">
                    ✕
                  </button>
                </div>
              )}
              {promoMsg && !promoMsg.ok && (
                <p className="text-xs text-rose-600 font-semibold">{promoMsg.message}</p>
              )}
            </div>

            {/* Redeem Reward Points Toggle */}
            {currentCustomer && maxRedeemable > 0 && (
              <div
                onClick={() => setUseRewardPoints((v) => !v)}
                className="p-3.5 rounded-2xl bg-brand-soft border border-slate-200/80 flex items-center justify-between gap-3 cursor-pointer"
              >
                <div>
                  <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                    <Gift className="w-4 h-4 text-brand" />
                    {lang === 'bn' ? 'রিওয়ার্ড পয়েন্ট ব্যবহার করুন' : 'Redeem Reward Points'}
                  </p>
                  <p className="text-[11px] text-emerald-700 font-bold mt-0.5">
                    {lang === 'bn'
                      ? `${maxRedeemable} পয়েন্ট = ${formatCurrency(maxRedeemable, 'bn')} ইনস্ট্যান্ট ছাড়`
                      : `Use ${maxRedeemable} pts for ${formatCurrency(maxRedeemable, 'en')} OFF`}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={useRewardPoints}
                  className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                    useRewardPoints ? 'bg-brand' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      useRewardPoints ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            )}

            {/* Exact Totals Breakdown */}
            <div className="pt-3 border-t border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>{t.cart.subtotal}</span>
                <span className="font-bold text-slate-900">{formatCurrency(subtotal, lang)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>{t.cart.discount}</span>
                  <span className="font-bold">-{formatCurrency(discount, lang)}</span>
                </div>
              )}
              {rewardDiscount > 0 && (
                <div className="flex justify-between text-brand">
                  <span>{lang === 'bn' ? 'রিওয়ার্ড ছাড়' : 'Reward Cashback'}</span>
                  <span className="font-extrabold">-{formatCurrency(rewardDiscount, lang)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>{t.cart.shipping}</span>
                <span className="font-bold text-emerald-600">
                  {shipping === 0 ? t.cart.free : formatCurrency(shipping, lang)}
                </span>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between text-lg font-extrabold text-slate-950">
                <span>{t.cart.total}</span>
                <span>{formatCurrency(total, lang)}</span>
              </div>
            </div>

            {/* Single Confirm Order CTA */}
            <button
              type="submit"
              className="w-full py-4 rounded-full bg-brand hover:bg-brand-dark text-white font-extrabold text-sm sm:text-base shadow-lg transition-all active:scale-98 cursor-pointer"
            >
              {t.checkout.confirmOrder} • {formatCurrency(total, lang)}
            </button>

            {currentCustomer && (
              <p className="text-center text-xs font-bold text-emerald-700 flex items-center justify-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? `এই অর্ডারে +${estimatedEarn} রিওয়ার্ড পয়েন্ট যোগ হবে`
                    : `Earn +${estimatedEarn} reward points on this order`}
                </span>
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
