import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Crown,
  ExternalLink,
  FileText,
  Globe,
  Palette,
  Printer,
  Rocket,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import { SUBSCRIPTION_PLANS, THEME_PRESETS, useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';

export default function OpenShopSaaSView() {
  const {
    lang,
    tenants,
    activeTenant,
    productsByTenant,
    createTenantShop,
    switchTenantShop,
    switchView,
    setIsCustomizerOpen,
    preselectedPlanId,
    setPreselectedPlanId,
    getLiveShopUrl,
    showToast,
  } = useStore();

  const [selectedPlanId, setSelectedPlanId] = useState('silver');
  const [launchedTenant, setLaunchedTenant] = useState(null);
  const [step, setStep] = useState('plans'); // 'plans' | 'setup' | 'success'

  useEffect(() => {
    if (preselectedPlanId) {
      setSelectedPlanId(preselectedPlanId);
      setStep('setup');
      setPreselectedPlanId(null);
    }
  }, [preselectedPlanId, setPreselectedPlanId]);

  const [shopForm, setShopForm] = useState({
    shopNameBn: '',
    shopNameEn: '',
    slug: '',
    niche: 'gadgets',
    ownerName: '',
    ownerEmail: '',
    ownerPhone: '',
    gateway: 'SHURJOPAY',
    themePresetId: 'coral',
  });

  const selectedPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) || SUBSCRIPTION_PLANS[1];

  const handleSelectPlan = (planId) => {
    setSelectedPlanId(planId);
    setStep('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchShop = (e) => {
    e.preventDefault();
    if (!shopForm.shopNameBn.trim() || !shopForm.ownerName.trim()) return;
    const created = createTenantShop({
      ...shopForm,
      planId: selectedPlanId,
    });
    setLaunchedTenant(created);
    setStep('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyText = (val) => {
    navigator.clipboard?.writeText(val);
    showToast(lang === 'bn' ? `কপি হয়েছে: ${val}` : `Copied: ${val}`, 'info');
  };

  // ==================== STAGE 3: PAYMENT SUCCESSFUL & STORE LAUNCHPAD (Screenshot 1) ====================
  if (step === 'success' && launchedTenant) {
    const plan =
      SUBSCRIPTION_PLANS.find((p) => p.id === launchedTenant.planId) || SUBSCRIPTION_PLANS[1];
    const startDate = new Date(launchedTenant.createdAt);
    const endDate = new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000);
    const fmtDate = (d) =>
      d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const settledStr = startDate.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

    return (
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 min-h-[82vh]">
        <div className="max-w-6xl mx-auto space-y-6 animate-fade-in-up">
          {/* Dark Emerald-Obsidian Verification Header Banner */}
          <div className="rounded-[28px] bg-gradient-to-br from-[#06241d] via-[#072b23] to-[#051a15] text-white p-6 sm:p-8 shadow-2xl border border-emerald-500/25 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/35 text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      PAID SUBSCRIPTION ACTIVATED
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(getLiveShopUrl(launchedTenant.slug))}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-slate-100 text-[11px] font-mono cursor-pointer transition-colors"
                    >
                      <Globe className="w-3 h-3 text-emerald-400" />
                      <span>{getLiveShopUrl(launchedTenant.slug)}</span>
                      <Copy className="w-3 h-3 opacity-80" />
                    </button>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold mt-2.5 tracking-tight">
                    {lang === 'bn' ? 'পেমেন্ট সফল ও নতুন শপ লাইভ!' : 'Payment Successful!'}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-2xl leading-relaxed">
                    {lang === 'bn'
                      ? `পেমেন্ট কনফার্ম হয়েছে! "${plan.name.bn}" (${plan.maxProducts >= 99999 ? 'আনলিমিটেড' : plan.maxProducts + 'টি'} প্রোডাক্ট) এখন সক্রিয়। আপনার "${launchedTenant.nameBn}" স্টোরফ্রন্ট ও অ্যাডমিন কনসোল লাইভ হয়ে গেছে!`
                      : `Payment confirmed! ${plan.name.en} is now active. Your storefront and merchant controls for ${launchedTenant.nameEn} are live.`}
                  </p>
                </div>
              </div>

              {/* Total Paid Box */}
              <div className="bg-white/8 backdrop-blur-md border border-white/12 rounded-2xl px-6 py-4 text-left lg:text-right shrink-0">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  TOTAL AMOUNT PAID
                </p>
                <p className="text-3xl font-extrabold text-white mt-1">
                  {formatCurrency(launchedTenant.planPrice, lang)}
                </p>
                <p className="text-[11px] text-emerald-300 mt-1">Settled {settledStr}</p>
              </div>
            </div>

            {/* 3 Verified Entitlements Pills */}
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="px-4 py-3 rounded-2xl bg-white/6 border border-white/10 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-xs font-extrabold text-white">Gateway Payment Verified</p>
                  <p className="text-[11px] text-slate-400">{launchedTenant.gateway} settled</p>
                </div>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-white/6 border border-white/10 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-xs font-extrabold text-white">Tenant Store Active</p>
                  <p className="text-[11px] text-slate-400">/{launchedTenant.slug} unlocked</p>
                </div>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-white/6 border border-white/10 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-xs font-extrabold text-white">Plan Entitlements Unlocked</p>
                  <p className="text-[11px] text-slate-400">
                    {plan.name.en} ({plan.maxProducts >= 99999 ? 'Unlimited' : `${plan.maxProducts} SKUs`})
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 2-Column Split: Official Payment Receipt + Store Launchpad */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Left: Official Payment Receipt */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      OFFICIAL PAYMENT RECEIPT
                    </p>
                    <p className="text-base font-mono font-extrabold text-slate-950">
                      {launchedTenant.invoiceNo}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                    PAID
                  </span>
                  <button
                    onClick={() => window.print()}
                    className="no-print inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-brand text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print / Save PDF</span>
                  </button>
                </div>
              </div>

              {/* Copyable Invoice & Transaction ID Boxes */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase text-slate-400">INVOICE NUMBER</p>
                    <p className="text-xs font-mono font-extrabold text-slate-900 truncate mt-0.5">
                      {launchedTenant.invoiceNo}
                    </p>
                  </div>
                  <button
                    onClick={() => copyText(launchedTenant.invoiceNo)}
                    className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase text-slate-400">TRANSACTION ID</p>
                    <p className="text-xs font-mono font-extrabold text-slate-900 truncate mt-0.5">
                      {launchedTenant.trxId}
                    </p>
                  </div>
                  <button
                    onClick={() => copyText(launchedTenant.trxId)}
                    className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tenant Metadata */}
              <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50/70 border border-slate-100 text-xs">
                <div>
                  <p className="text-[10px] font-bold uppercase text-slate-400">STORE TENANT</p>
                  <p className="font-extrabold text-slate-900 mt-0.5">
                    {launchedTenant.nameBn} ({launchedTenant.slug})
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-slate-400">BILLED TO</p>
                  <p className="font-extrabold text-slate-900 mt-0.5">{launchedTenant.ownerName}</p>
                  <p className="text-slate-500">{launchedTenant.ownerEmail}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-slate-400">PAYMENT GATEWAY</p>
                  <p className="font-extrabold text-slate-900 mt-0.5">{launchedTenant.gateway}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-slate-400">ISSUED / PAID DATE</p>
                  <p className="font-bold text-slate-800 mt-0.5">{settledStr}</p>
                </div>
              </div>

              {/* Subscription Line Item */}
              <div className="rounded-2xl border border-slate-200 overflow-hidden text-xs sm:text-sm">
                <div className="bg-slate-50 px-4 py-2.5 grid grid-cols-12 text-[10px] font-extrabold uppercase text-slate-500">
                  <span className="col-span-5">SUBSCRIPTION ITEM</span>
                  <span className="col-span-4">ACTIVE PERIOD</span>
                  <span className="col-span-3 text-right">AMOUNT</span>
                </div>
                <div className="px-4 py-3.5 grid grid-cols-12 items-center border-t border-slate-100">
                  <div className="col-span-5">
                    <p className="font-extrabold text-slate-950">{plan.name[lang]}</p>
                    <p className="text-[11px] text-slate-500">{plan.cycle[lang]}</p>
                  </div>
                  <div className="col-span-4 text-xs text-slate-600">
                    {fmtDate(startDate)} — {fmtDate(endDate)}
                  </div>
                  <div className="col-span-3 text-right font-extrabold text-slate-950">
                    {formatCurrency(launchedTenant.planPrice, lang)}
                  </div>
                </div>
                <div className="px-4 py-3 bg-slate-50/70 border-t border-slate-200 flex items-center justify-between font-extrabold">
                  <span className="text-slate-900">Total Paid (BDT)</span>
                  <span className="text-lg text-emerald-700">
                    {formatCurrency(launchedTenant.planPrice, lang)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: STORE LAUNCHPAD — Ready for Business */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-brand">
                      STORE LAUNCHPAD
                    </p>
                    <h2 className="text-xl font-extrabold text-slate-950 mt-0.5">
                      {lang === 'bn' ? 'ব্যবসার জন্য সম্পূর্ণ প্রস্তুত' : 'Ready for Business'}
                    </h2>
                  </div>
                  <Sparkles className="w-5 h-5 text-brand" />
                </div>

                <button
                  onClick={() => switchView('admin')}
                  className="w-full py-3.5 rounded-full bg-brand hover:bg-brand-dark text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
                >
                  <span>{lang === 'bn' ? 'স্টোর ড্যাশবোর্ডে প্রবেশ করুন' : 'Enter Store Dashboard'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setStep('plans')}
                  className="w-full py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-xs sm:text-sm cursor-pointer"
                >
                  {lang === 'bn' ? 'সাবস্ক্রিপশন ও শপ ম্যানেজ করুন' : 'Manage Subscription'}
                </button>

                <div className="pt-2 space-y-2.5">
                  <button
                    onClick={() => switchView('store')}
                    className="w-full p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <Store className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900">
                          {lang === 'bn' ? 'লাইভ স্টোরফ্রন্ট দেখুন' : 'Visit Live Storefront'}
                        </p>
                        <p className="text-[11px] font-mono text-slate-500 truncate">
                          {getLiveShopUrl(launchedTenant.slug)}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>

                  <button
                    onClick={() => {
                      switchView('store');
                      setTimeout(() => setIsCustomizerOpen(true), 120);
                    }}
                    className="w-full p-3.5 rounded-2xl bg-slate-50 hover:bg-brand-soft border border-slate-200/80 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-xl bg-orange-100 text-brand flex items-center justify-center shrink-0">
                        <Palette className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900">
                          {lang === 'bn' ? 'স্টোরফ্রন্ট ডিজাইন সাজান' : 'Customize Storefront Design'}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {lang === 'bn' ? 'থিম কালার, ৪টি কার্ড স্টাইল ও ব্র্যান্ডিং' : 'Theme builder, card styles & branding'}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                </div>
              </div>

              <div className="rounded-3xl bg-slate-950 text-white p-5 space-y-1.5 border border-slate-800">
                <p className="text-xs font-extrabold text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  Gateway & Webhook Verified
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lang === 'bn'
                    ? `আপনার পেমেন্ট ${launchedTenant.gateway} গেটওয়ের মাধ্যমে সফলভাবে ভেরিফাই হয়েছে এবং আপনার নতুন শপটি এখন সম্পূর্ণ সক্রিয়।`
                    : `Your payment was authenticated against ${launchedTenant.gateway}. Your invoice is marked settled and your tenant storefront is live.`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ==================== STAGE 2: NEW SHOP SETUP & SUBSCRIPTION CHECKOUT ====================
  if (step === 'setup') {
    return (
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 min-h-[80vh]">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
          <button
            onClick={() => setStep('plans')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-brand text-xs font-bold text-slate-700 hover:text-brand cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'bn' ? 'সব প্ল্যান দেখুন' : 'Back to Plans'}</span>
          </button>

          <form onSubmit={handleLaunchShop} className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-xs">
              <div>
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
                  {lang === 'bn' ? 'ধাপ ২ — আপনার শপ সাজান' : 'STEP 2 — CONFIGURE YOUR SHOP'}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 mt-2">
                  {lang === 'bn' ? 'আপনার নতুন অনলাইন শপ তৈরি করুন' : 'Launch Your New Online Store'}
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'bn' ? 'শপের নাম (বাংলা) *' : 'Shop Name (Bangla) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={shopForm.shopNameBn}
                    onChange={(e) => setShopForm({ ...shopForm, shopNameBn: e.target.value })}
                    placeholder="যেমন: বুক শপ / ফ্যাশন হাউস"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'bn' ? 'শপের নাম (English)' : 'Shop Name (English)'}
                  </label>
                  <input
                    type="text"
                    value={shopForm.shopNameEn}
                    onChange={(e) => {
                      const val = e.target.value;
                      const autoSlug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                      setShopForm({ ...shopForm, shopNameEn: val, slug: autoSlug });
                    }}
                    placeholder="e.g. Rangpur Book Shop"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {lang === 'bn' ? 'আপনার শপের লাইভ ভিজিট লিংক (URL Pipeline)' : 'Live Shareable Store URL Pipeline'}
                </label>
                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
                  <span className="px-3 py-2.5 bg-slate-100 text-[11px] sm:text-xs font-mono font-bold text-slate-500 border-r border-slate-200 shrink-0">
                    ?shop=
                  </span>
                  <input
                    type="text"
                    value={shopForm.slug}
                    onChange={(e) => setShopForm({ ...shopForm, slug: e.target.value })}
                    placeholder="my-smart-shop"
                    className="flex-1 px-3.5 py-2.5 text-sm font-mono bg-transparent focus:outline-none"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1 font-mono truncate">
                  Live URL: {getLiveShopUrl(shopForm.slug || 'my-smart-shop')}
                </p>
              </div>

              {/* Shop Business Category / Starter Catalog */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  {lang === 'bn' ? 'শপের ধরন ও রেডিমেড প্রোডাক্ট ক্যাটালগ বেছে নিন' : 'Choose Store Niche & Starter Catalog'}
                </label>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'gadgets', bn: 'গ্যাজেট শপ', en: 'Gadget Store', subBn: '৪৮টি গ্যাজেট রেডি', subEn: '48 Gadgets Ready', preset: 'coral' },
                    { id: 'books', bn: 'বুক শপ', en: 'Book Shop', subBn: '৫০টি বই রেডি', subEn: '50 Books Ready', preset: 'emerald' },
                    { id: 'fashion', bn: 'ফ্যাশন হাউস', en: 'Fashion House', subBn: '৫০টি লেডিস পণ্য', subEn: '50 Fashion Items', preset: 'rose' },
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() =>
                        setShopForm({ ...shopForm, niche: item.id, themePresetId: item.preset })
                      }
                      className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                        shopForm.niche === item.id
                          ? 'border-brand bg-brand-soft'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <p className="text-xs font-extrabold text-slate-950">{lang === 'bn' ? item.bn : item.en}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{lang === 'bn' ? item.subBn : item.subEn}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'bn' ? 'মালিকের নাম *' : 'Owner Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={shopForm.ownerName}
                    onChange={(e) => setShopForm({ ...shopForm, ownerName: e.target.value })}
                    placeholder="যেমন: এডমিন / সাগর"
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'bn' ? 'ইমেইল *' : 'Email *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={shopForm.ownerEmail}
                    onChange={(e) => setShopForm({ ...shopForm, ownerEmail: e.target.value })}
                    placeholder="owner@shop.com"
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {lang === 'bn' ? 'মোবাইল *' : 'Phone *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={shopForm.ownerPhone}
                    onChange={(e) => setShopForm({ ...shopForm, ownerPhone: e.target.value })}
                    placeholder="017XXXXXXXX"
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              {/* Pick Theme Color */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  {lang === 'bn' ? 'আপনার শপের থিম কালার বেছে নিন' : 'Choose Starter Theme Color'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {THEME_PRESETS.map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setShopForm({ ...shopForm, themePresetId: p.id })}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border-2 cursor-pointer ${
                        shopForm.themePresetId === p.id
                          ? 'border-slate-950 bg-slate-50'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.primary }} />
                      <span>{p.name[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Gateway Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  {lang === 'bn' ? 'সাবস্ক্রিপশন পেমেন্ট গেটওয়ে' : 'Subscription Payment Gateway'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['SHURJOPAY', 'BKASH', 'SSLCOMMERZ', 'NAGAD'].map((gw) => (
                    <button
                      type="button"
                      key={gw}
                      onClick={() => setShopForm({ ...shopForm, gateway: gw })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                        shopForm.gateway === gw
                          ? 'border-brand bg-brand-soft text-brand'
                          : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      {gw}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Plan Summary */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-md space-y-5">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand">
                  {lang === 'bn' ? 'নির্বাচিত প্যাকেজ' : 'SELECTED PLAN'}
                </span>
                <h3 className="text-xl font-extrabold text-slate-950 mt-1">
                  {selectedPlan.name[lang]}
                </h3>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-3xl font-extrabold text-slate-950">
                    {formatCurrency(selectedPlan.price, lang)}
                  </span>
                  <span className="text-xs text-slate-500">/ {selectedPlan.cycle[lang]}</span>
                </div>
              </div>

              <ul className="space-y-2 border-y border-slate-100 py-4 text-xs sm:text-sm text-slate-700">
                {selectedPlan.features[lang].map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-brand hover:bg-brand-dark text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-98 transition-all"
              >
                <CreditCard className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? `পেমেন্ট করুন (${formatCurrency(selectedPlan.price, 'bn')}) ও শপ খুলুন`
                    : `Pay ${formatCurrency(selectedPlan.price, 'en')} & Launch Shop`}
                </span>
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }

  // ==================== STAGE 1: SUBSCRIPTION PLANS & EXISTING TENANT SHOPS ====================
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 min-h-[82vh]">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Hero Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-soft text-brand text-xs font-extrabold tracking-wider">
            <Rocket className="w-4 h-4" />
            {lang === 'bn' ? 'নিজের অনলাইন শপ চালু করুন ৩ মিনিটে' : 'LAUNCH YOUR OWN E-COMMERCE SHOP IN 3 MINUTES'}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight">
            {lang === 'bn'
              ? 'সাবস্ক্রিপশন প্ল্যান বেছে নিন ও নিজের শপ খুলুন'
              : 'Pick a Plan & Open Your Ready-Made Store'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {lang === 'bn'
              ? 'আমাদের মেইন ওয়েবসাইটের মতোই সম্পূর্ণ সাজানো স্টোরফ্রন্ট, ১-পেজ চেকআউট, POS রসিদ, অ্যাডমিন ড্যাশবোর্ড, পেমেন্ট গেটওয়ে ও কুরিয়ার অটোমেশন — নিজের ব্র্যান্ডের নামে শুরু করুন!'
              : 'Get a complete pre-designed storefront just like ours—with 1-page checkout, POS receipts, admin analytics, reward points & courier protection under your own brand name.'}
          </p>
        </div>

        {/* 4 Subscription Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`velora-card relative bg-white rounded-3xl p-6 flex flex-col justify-between border-2 ${
                plan.popular
                  ? 'border-brand shadow-xl'
                  : 'border-slate-200/90 shadow-xs'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-brand text-white text-[11px] font-extrabold shadow-md whitespace-nowrap inline-flex items-center gap-1">
                  <Crown className="w-3.5 h-3.5" />
                  {plan.badge[lang]}
                </span>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: plan.accent }}
                  >
                    {plan.maxProducts >= 99999
                      ? lang === 'bn'
                        ? 'আনলিমিটেড প্রোডাক্ট'
                        : 'Unlimited SKUs'
                      : lang === 'bn'
                        ? `${plan.maxProducts}টি প্রোডাক্ট`
                        : `${plan.maxProducts} Products`}
                  </span>
                  {!plan.popular && (
                    <span className="text-[11px] font-bold text-slate-400">{plan.badge[lang]}</span>
                  )}
                </div>

                <h3 className="text-xl font-extrabold text-slate-950 mt-3">{plan.name[lang]}</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-extrabold text-slate-950">
                    {formatCurrency(plan.price, lang)}
                  </span>
                  <span className="text-xs text-slate-500">/ {lang === 'bn' ? 'মাস' : 'month'}</span>
                </div>

                <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {plan.features[lang].map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSelectPlan(plan.id)}
                className={`mt-6 w-full py-3 rounded-full text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-98 ${
                  plan.popular
                    ? 'bg-brand hover:bg-brand-dark text-white shadow-md'
                    : 'bg-slate-950 hover:bg-brand text-white'
                }`}
              >
                <span>{lang === 'bn' ? 'এই প্ল্যান নিন ও শপ খুলুন' : 'Choose Plan & Open Shop'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Active Launched Tenant Shops Directory */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-950 flex items-center gap-2">
                <Store className="w-5 h-5 text-brand" />
                {lang === 'bn'
                  ? `আমাদের প্ল্যাটফর্মে চালু থাকা শপসমূহ (${tenants.length}টি)`
                  : `Active Shops on Our Platform (${tenants.length})`}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === 'bn'
                  ? 'যেকোনো শপে ক্লিক করে সাথে সাথে সেই শপের লাইভ স্টোরফ্রন্ট ও ড্যাশবোর্ডে সুইচ করুন'
                  : 'Click any tenant store to immediately preview its live storefront & dashboard'}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tenants.map((tn) => {
              const isCurrent = tn.id === activeTenant?.id;
              const plan = SUBSCRIPTION_PLANS.find((p) => p.id === tn.planId);
              const shopUrl = getLiveShopUrl(tn.slug);
              const skuCount = (productsByTenant[tn.id] || []).length;
              return (
                <div
                  key={tn.id}
                  className={`p-4 rounded-2xl border-2 flex flex-col justify-between gap-3 ${
                    isCurrent ? 'border-brand bg-brand-soft/60' : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-slate-950 truncate">
                        {lang === 'bn' ? tn.nameBn : tn.nameEn}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-extrabold shrink-0">
                        {skuCount} {lang === 'bn' ? 'পণ্য' : 'Items'}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center gap-1.5 bg-white border border-slate-200/80 rounded-xl px-2.5 py-1.5">
                      <Globe className="w-3.5 h-3.5 text-brand shrink-0" />
                      <a
                        href={shopUrl}
                        onClick={(e) => {
                          e.preventDefault();
                          switchTenantShop(tn.id);
                          switchView('store');
                        }}
                        className="text-[11px] font-mono text-slate-700 hover:text-brand truncate flex-1"
                        title={shopUrl}
                      >
                        {shopUrl}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(shopUrl)}
                        className="p-1 rounded-md hover:bg-slate-100 text-slate-500 hover:text-brand cursor-pointer shrink-0"
                        title={lang === 'bn' ? 'লিংক কপি করুন' : 'Copy URL'}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs font-bold text-brand mt-2">
                      {plan?.name[lang]} •{' '}
                      {tn.maxProducts >= 99999
                        ? lang === 'bn'
                          ? 'আনলিমিটেড লিমিট'
                          : 'Unlimited SKUs'
                        : `${tn.maxProducts} ${lang === 'bn' ? 'পণ্য লিমিট' : 'SKU Limit'}`}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        switchTenantShop(tn.id);
                        switchView('store');
                      }}
                      className="flex-1 py-2 rounded-full bg-slate-950 hover:bg-brand text-white text-xs font-bold cursor-pointer transition-colors"
                    >
                      {lang === 'bn' ? 'স্টোর ভিজিট করুন' : 'Visit Store'}
                    </button>
                    <button
                      onClick={() => {
                        switchTenantShop(tn.id);
                        switchView('admin');
                      }}
                      className="flex-1 py-2 rounded-full bg-white border border-slate-200 hover:border-brand text-slate-800 text-xs font-bold cursor-pointer"
                    >
                      {lang === 'bn' ? 'অ্যাডমিন প্যানেল' : 'Console'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================== 4-CARD LOW-TO-HIGH PRICING SHOWCASE FOR MAIN STOREFRONT ==================== */
export function SubscriptionPlansSection() {
  const { lang, openShopWithPlan } = useStore();

  return (
    <section id="pricing" className="py-16 sm:py-20" style={{ backgroundColor: 'var(--page-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-soft text-brand text-xs font-extrabold tracking-wider">
            <Rocket className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'সাবস্ক্রিপশন প্ল্যান (কম থেকে বেশি)' : 'SUBSCRIPTION PLANS (LOW TO HIGH)'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            {lang === 'bn'
              ? 'আমাদের মতো নিজের অনলাইন শপ চালু করুন'
              : 'Launch Your Own Online Store Today'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {lang === 'bn'
              ? 'বেসিক থেকে এন্টারপ্রাইজ — আপনার ব্যবসার সাইজ অনুযায়ী পছন্দের প্ল্যান নিয়ে নিজের নামে শপ খুলুন!'
              : 'Choose from 4 transparent monthly plans (lowest to highest) and get a complete store under your own brand.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {SUBSCRIPTION_PLANS.map((plan, index) => (
            <div
              key={plan.id}
              className={`velora-card relative bg-white rounded-3xl p-6 flex flex-col justify-between border-2 ${
                plan.popular ? 'border-brand shadow-xl' : 'border-slate-200/90 shadow-xs'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-brand text-white text-[11px] font-extrabold shadow-md whitespace-nowrap inline-flex items-center gap-1">
                  <Crown className="w-3.5 h-3.5" />
                  {plan.badge[lang]}
                </span>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: plan.accent }}
                  >
                    {plan.maxProducts >= 99999
                      ? lang === 'bn'
                        ? 'আনলিমিটেড প্রোডাক্ট'
                        : 'Unlimited SKUs'
                      : lang === 'bn'
                        ? `${plan.maxProducts}টি প্রোডাক্ট`
                        : `${plan.maxProducts} Products`}
                  </span>
                  <span className="text-[11px] font-extrabold text-slate-400">
                    #{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-slate-950 mt-3">{plan.name[lang]}</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-extrabold text-slate-950">
                    {formatCurrency(plan.price, lang)}
                  </span>
                  <span className="text-xs text-slate-500">/ {lang === 'bn' ? 'মাস' : 'month'}</span>
                </div>

                <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {plan.features[lang].map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => openShopWithPlan(plan.id)}
                className={`mt-6 w-full py-3 rounded-full text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-98 ${
                  plan.popular
                    ? 'bg-brand hover:bg-brand-dark text-white shadow-md'
                    : 'bg-slate-950 hover:bg-brand text-white'
                }`}
              >
                <span>{lang === 'bn' ? 'এই প্ল্যান নিন ও শপ খুলুন' : 'Select Plan & Open Shop'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
