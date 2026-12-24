import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Banknote,
  CheckCircle2,
  CreditCard,
  Gift,
  Lock,
  PackageCheck,
  Printer,
  Smartphone,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';

export default function CheckoutModal() {
  const {
    lang,
    t,
    cart,
    subtotal,
    discount,
    calcShipping,
    calcRewardEarn,
    placeOrder,
    currentCustomer,
    setIsAuthModalOpen,
    switchView,
    isCheckoutOpen,
    setIsCheckoutOpen,
    openTrackerWithId,
  } = useStore();

  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [useRewardPoints, setUseRewardPoints] = useState(false);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'dhaka',
    address: '',
    note: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [paymentFields, setPaymentFields] = useState({
    walletNumber: '',
    trxId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });

  // Auto-fill checkout form when logged-in customer opens checkout
  useEffect(() => {
    if (isCheckoutOpen && currentCustomer) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || currentCustomer.name || '',
        phone: prev.phone || currentCustomer.phone || '',
        email: prev.email || currentCustomer.email || '',
        city: currentCustomer.city || prev.city || 'dhaka',
        address: prev.address || currentCustomer.address || '',
      }));
    }
  }, [isCheckoutOpen, currentCustomer]);

  if (!isCheckoutOpen) return null;

  const shipping = calcShipping(form.city);
  const beforeRewardTotal = Math.max(0, subtotal - discount + shipping);
  const maxRedeemable = currentCustomer
    ? Math.min(currentCustomer.points, Math.floor(beforeRewardTotal * 0.5))
    : 0;
  const rewardDiscount = useRewardPoints && currentCustomer ? maxRedeemable : 0;
  const total = Math.max(0, beforeRewardTotal - rewardDiscount);
  const estimatedEarn = calcRewardEarn(total);

  const resetAndClose = () => {
    setStep(1);
    setError('');
    setConfirmedOrder(null);
    setUseRewardPoints(false);
    setIsCheckoutOpen(false);
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      setError(t.checkout.requiredError);
      return;
    }
    setError('');
    setStep(2);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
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
    setStep(3);
  };

  const paymentOptions = [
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
      accent: 'border-[#FF5416] bg-[#FFF2EC] text-[#B93506]',
      dot: 'bg-[#FF5416]',
    },
    {
      id: 'card',
      label: t.checkout.card,
      icon: CreditCard,
      badge: 'SSL Secure',
      accent: 'border-indigo-500 bg-indigo-50/70 text-indigo-900',
      dot: 'bg-indigo-600',
    },
    {
      id: 'cod',
      label: t.checkout.cod,
      icon: Banknote,
      badge: 'Safe COD',
      accent: 'border-emerald-500 bg-emerald-50/70 text-emerald-900',
      dot: 'bg-emerald-500',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={resetAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-orange-100 animate-fade-in-up"
      >
        {/* Top Bar */}
        <div className="px-5 sm:px-8 py-5 border-b border-orange-100 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#FF5416]" />
              {t.checkout.title}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-2 text-[11px] sm:text-xs font-bold">
              {[
                { n: 1, label: t.checkout.step1 },
                { n: 2, label: t.checkout.step2 },
                { n: 3, label: t.checkout.step3 },
              ].map((s, idx) => (
                <React.Fragment key={s.n}>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${
                      step >= s.n ? 'bg-[#FF5416] text-white' : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    <span>{s.n}</span>
                    <span>{s.label}</span>
                  </span>
                  {idx < 2 && <span className="text-slate-300">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <button
            onClick={resetAndClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#FFF2EC] hover:text-[#FF5416] flex items-center justify-center text-slate-600 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 3: Success Receipt + Reward Earned Celebration */}
        {step === 3 && confirmedOrder ? (
          <div className="p-6 sm:p-10 text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-950">{t.checkout.successTitle}</h3>
            <p className="text-sm text-slate-600 mt-1.5">{t.checkout.successDesc}</p>

            {/* Reward Points Earned Celebration Banner */}
            {confirmedOrder.earnedPoints > 0 && (
              <div className="mt-4 p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 flex items-center justify-center gap-2 text-emerald-800 text-xs sm:text-sm font-extrabold">
                <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  {lang === 'bn'
                    ? `অভিনন্দন! এই অর্ডারে +${confirmedOrder.earnedPoints} রিওয়ার্ড পয়েন্ট (৳${confirmedOrder.earnedPoints}) আপনার অ্যাকাউন্টে যুক্ত হয়েছে!`
                    : `Congrats! +${confirmedOrder.earnedPoints} Reward Points (৳${confirmedOrder.earnedPoints}) added to your wallet!`}
                </span>
              </div>
            )}

            <div className="mt-5 bg-[#FFF9F6] border border-orange-100 rounded-2xl p-5 text-left space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-orange-100">
                <div>
                  <p className="text-xs text-slate-500">{t.checkout.orderIdLabel}</p>
                  <p className="text-lg font-extrabold text-[#FF5416] font-mono">
                    {confirmedOrder.id}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">{t.checkout.estimatedDelivery}</p>
                  <p className="text-xs font-bold text-slate-800">
                    {confirmedOrder.customer.city === 'dhaka'
                      ? t.checkout.deliveryTimeDhaka
                      : t.checkout.deliveryTimeOutside}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs sm:text-sm">
                    <span className="text-slate-700">
                      {item.name[lang]} × {item.quantity}
                    </span>
                    <span className="font-bold text-slate-900">
                      {formatCurrency(item.price * item.quantity, lang)}
                    </span>
                  </div>
                ))}
              </div>

              {confirmedOrder.redeemedPoints > 0 && (
                <div className="flex justify-between text-xs font-bold text-emerald-700">
                  <span>{lang === 'bn' ? 'রিওয়ার্ড পয়েন্ট ডিসকাউন্ট' : 'Reward Points Used'}</span>
                  <span>-{formatCurrency(confirmedOrder.redeemedPoints, lang)}</span>
                </div>
              )}

              <div className="pt-3 border-t border-orange-100 flex justify-between text-base font-extrabold text-slate-950">
                <span>{t.cart.total}</span>
                <span>{formatCurrency(confirmedOrder.total, lang)}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                onClick={() => {
                  const id = confirmedOrder.id;
                  resetAndClose();
                  openTrackerWithId(id);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <PackageCheck className="w-4 h-4" />
                <span>{t.checkout.trackThisOrder}</span>
              </button>

              {currentCustomer && (
                <button
                  onClick={() => {
                    resetAndClose();
                    switchView('account');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'আমার রিওয়ার্ড দেখুন' : 'View My Rewards'}</span>
                </button>
              )}

              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white border border-slate-200 hover:border-[#FF5416] text-slate-800 text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{t.checkout.printReceipt}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12">
            {/* Left Form */}
            <div className="lg:col-span-7 p-5 sm:p-8">
              {/* Customer Login / Reward Earn Nudge */}
              {currentCustomer ? (
                <div className="mb-5 p-3.5 rounded-2xl bg-emerald-50/90 border border-emerald-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs text-emerald-900">
                    <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <p className="font-extrabold">
                        {lang === 'bn'
                          ? `${currentCustomer.name} • ব্যালেন্স: ${currentCustomer.points} পয়েন্ট`
                          : `${currentCustomer.name} • Balance: ${currentCustomer.points} pts`}
                      </p>
                      <p className="text-[11px] text-emerald-700">
                        {lang === 'bn'
                          ? `এই অর্ডারে আপনি +${estimatedEarn} রিওয়ার্ড পয়েন্ট অর্জন করবেন!`
                          : `You will earn +${estimatedEarn} reward points on this order!`}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mb-5 p-3.5 rounded-2xl bg-[#FFF4EE] border border-orange-200 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#B93506]">
                    <Gift className="w-4 h-4 text-[#FF5416] shrink-0" />
                    <span className="font-bold">
                      {lang === 'bn'
                        ? `লগইন করলে এই অর্ডারে +${estimatedEarn} রিওয়ার্ড পয়েন্ট পাবেন!`
                        : `Sign in to earn +${estimatedEarn} reward points on this order!`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAuthModalOpen(true)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FF5416] text-white text-[11px] font-extrabold cursor-pointer"
                  >
                    <User className="w-3 h-3" />
                    <span>{lang === 'bn' ? 'লগইন করুন' : 'Sign In'}</span>
                  </button>
                </div>
              )}

              {error && (
                <div className="mb-4 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {error}
                </div>
              )}

              {step === 1 && (
                <form onSubmit={handleNextStep} className="space-y-4">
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
                        placeholder={lang === 'bn' ? 'আপনার নাম লিখুন' : 'e.g. Ariyan Ahmed'}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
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
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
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
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {t.checkout.city} *
                      </label>
                      <select
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                      >
                        <option value="dhaka">{t.checkout.dhaka}</option>
                        <option value="outside">{t.checkout.outsideDhaka}</option>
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
                        lang === 'bn'
                          ? 'বাসা নং, রোড, এলাকা, থানা'
                          : 'House #, Road #, Area, District'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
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
                      placeholder={lang === 'bn' ? 'যেমন: বিকেল ৫টার পর কল দেবেন' : 'e.g. Call before arrival'}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all active:scale-98 cursor-pointer"
                  >
                    <span>{t.checkout.nextToPayment}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handlePlaceOrder} className="space-y-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      {t.checkout.selectPayment}
                    </p>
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
                                : 'border-slate-200 bg-white hover:border-orange-200 text-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <span className={`w-2.5 h-2.5 rounded-full ${opt.dot}`} />
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/80 text-slate-700">
                                {opt.badge}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 font-bold text-sm">
                              <Icon className="w-4 h-4" />
                              <span>{opt.label}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {(paymentMethod === 'bkash' || paymentMethod === 'nagad') && (
                    <div className="p-4 rounded-2xl bg-[#FFF9F6] border border-orange-100 space-y-3">
                      <p className="text-xs font-semibold text-slate-600">
                        {lang === 'bn'
                          ? `মার্চেন্ট নম্বর: 01731-553022 • পরিমাণ: ${formatCurrency(total, lang)}`
                          : `Merchant Wallet: 01731-553022 • Payable: ${formatCurrency(total, lang)}`}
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
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#FF5416]"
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
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#FF5416] uppercase"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="p-4 rounded-2xl bg-[#FFF9F6] border border-orange-100 space-y-3">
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
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#FF5416] font-mono"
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
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#FF5416]"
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
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#FF5416]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 font-semibold">
                      {t.checkout.codNote}
                    </div>
                  )}

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-bold cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{t.checkout.back}</span>
                    </button>

                    <button
                      type="submit"
                      className="flex-1 py-3.5 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white font-extrabold text-sm shadow-lg shadow-orange-500/25 transition-all active:scale-98 cursor-pointer"
                    >
                      {t.checkout.confirmOrder} • {formatCurrency(total, lang)}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Summary Column + Interactive Reward Points Redemption */}
            <div className="lg:col-span-5 bg-[#FFF9F6] border-t lg:border-t-0 lg:border-l border-orange-100 p-5 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 mb-4">
                  {t.checkout.orderSummary}
                </h3>

                <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.cartKey} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        className="w-12 h-12 rounded-xl object-cover bg-white border border-orange-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{item.name[lang]}</p>
                        <p className="text-[11px] text-slate-500">
                          {item.color[lang]} × {item.quantity}
                        </p>
                      </div>
                      <p className="text-xs font-extrabold text-slate-900 shrink-0">
                        {formatCurrency(item.price * item.quantity, lang)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Redeem Reward Points Toggle */}
                {currentCustomer && maxRedeemable > 0 && (
                  <div
                    onClick={() => setUseRewardPoints((v) => !v)}
                    className="mt-4 p-3.5 rounded-2xl bg-white border border-orange-200 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                        <Gift className="w-4 h-4 text-[#FF5416]" />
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
                        useRewardPoints ? 'bg-[#FF5416]' : 'bg-slate-300'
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

                <div className="mt-5 pt-4 border-t border-orange-100 space-y-2 text-sm">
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
                  {rewardDiscount > 0 && (
                    <div className="flex justify-between text-[#FF5416]">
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
                  <div className="pt-3 border-t border-orange-100 flex justify-between text-lg font-extrabold text-slate-950">
                    <span>{t.cart.total}</span>
                    <span>{formatCurrency(total, lang)}</span>
                  </div>
                </div>
              </div>

              {currentCustomer && (
                <div className="mt-4 pt-3 border-t border-orange-100 text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? `অর্ডার কনফার্ম করলেই +${estimatedEarn} রিওয়ার্ড পয়েন্ট যোগ হবে`
                      : `Earn +${estimatedEarn} reward points upon confirmation`}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
