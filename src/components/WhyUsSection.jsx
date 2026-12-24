import React, { useState } from 'react';
import {
  BarChart3,
  Bot,
  Box,
  Layers,
  ShieldCheck,
  Sliders,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const COURIER_STATS = {
  safe: [
    { name: 'Pathao', pct: 96 },
    { name: 'Steadfast', pct: 94 },
    { name: 'RedX', pct: 95 },
    { name: 'CarryBee', pct: 98 },
  ],
  risk: [
    { name: 'Pathao', pct: 48 },
    { name: 'Steadfast', pct: 52 },
    { name: 'RedX', pct: 41 },
    { name: 'CarryBee', pct: 55 },
  ],
};

export default function WhyUsSection() {
  const { lang, t, setIsDashboardOpen, setIsAiOpen } = useStore();
  const [buyerMode, setBuyerMode] = useState('safe');
  const [activeNav, setActiveNav] = useState('cod');
  const [rulesState, setRulesState] = useState({
    otp: true,
    flag: true,
    advance: false,
  });

  const toggleRule = (id) => {
    setRulesState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const couriers = COURIER_STATS[buyerMode];

  const sideItems = [
    { id: 'desk', num: '01', label: lang === 'bn' ? 'লাইভ ডেস্ক' : 'Live Desk', icon: BarChart3 },
    { id: 'dispatch', num: '02', label: lang === 'bn' ? 'কুরিয়ার ডিসপ্যাচ' : 'Courier Dispatch', icon: Truck },
    { id: 'stock', num: '03', label: lang === 'bn' ? 'স্টক ও অ্যালার্ট' : 'Stock & Alerts', icon: Box },
    { id: 'cod', num: '04', label: lang === 'bn' ? 'COD ও ফ্রড' : 'COD & Fraud', icon: ShieldCheck },
    { id: 'theme', num: '05', label: lang === 'bn' ? 'থিম স্টুডিও' : 'Theme Studio', icon: Sliders },
  ];

  return (
    <section id="why-us" className="py-16 sm:py-22 bg-gradient-to-b from-[#FFF9F6] via-[#FFF1E8] to-[#FFF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-orange-200 text-[#FF5416] text-xs font-extrabold tracking-wider shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.whyUs.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-4 tracking-tight">
            {t.whyUs.title}
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
            {t.whyUs.subtitle}
          </p>
        </div>

        {/* Interactive Console Showcase Card (inspired directly by reference image 2) */}
        <div className="bg-white rounded-[28px] border border-orange-100/90 shadow-[0_24px_64px_-18px_rgba(255,84,22,0.18)] overflow-hidden">
          {/* Top Window Bar */}
          <div className="px-4 sm:px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 bg-white">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[11px] sm:text-xs font-mono text-slate-500 bg-slate-50 border border-slate-200/80 px-2.5 sm:px-3 py-1 rounded-full truncate max-w-[190px] sm:max-w-none">
                console.akash.shop/checkout
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-slate-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {lang === 'bn' ? 'লাইভ • এইমাত্র আপডেটেড' : 'Live • Updated just now'}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FFF2EC] text-[#FF5416] font-bold">
                {t.brandName} Store
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left Sidebar (Horizontal pill bar on mobile/tablet, vertical sidebar on desktop) */}
            <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-100 p-3 sm:p-4 flex flex-col justify-between bg-[#FCFCFD]">
              <div className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
                {sideItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveNav(item.id)}
                      className={`shrink-0 lg:shrink lg:w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-2.5 text-xs font-bold transition-all cursor-pointer active:scale-98 whitespace-nowrap ${
                        active
                          ? 'bg-[#FFF2EC] text-[#FF5416] shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100/80'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      <span className={`font-mono text-[11px] ${active ? 'text-[#FF5416]' : 'text-slate-400'}`}>
                        {item.num}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:block mt-6 p-3.5 rounded-2xl bg-white border border-slate-200/80">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#FF5416] text-white flex items-center justify-center shrink-0">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">{t.brandName}</p>
                    <p className="text-[11px] text-slate-500">Enterprise 2027</p>
                  </div>
                </div>
                <p className="text-[11px] font-bold text-emerald-700 mt-2.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Pathao + Steadfast Live
                </p>
              </div>
            </aside>

            {/* Right Interactive Cards Grid */}
            <div className="lg:col-span-9 p-5 sm:p-7 grid md:grid-cols-2 gap-6 bg-white">
              {/* Card 1: Courier Network Fraud Check */}
              <div className="velora-card p-5 sm:p-6 rounded-3xl bg-[#FAFAFB] border border-slate-200/80 space-y-4">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    {t.whyUs.fraudSub}
                  </p>
                  <h3 className="text-lg font-extrabold text-slate-950 mt-1">
                    {t.whyUs.fraudTitle}
                  </h3>
                </div>

                {/* Safe Buyer / High Risk Pill Toggle */}
                <div className="inline-flex p-1 rounded-full bg-white border border-slate-200 shadow-xs">
                  <button
                    onClick={() => setBuyerMode('safe')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                      buyerMode === 'safe'
                        ? 'bg-emerald-500 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.whyUs.safeBuyer}
                  </button>
                  <button
                    onClick={() => setBuyerMode('risk')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                      buyerMode === 'risk'
                        ? 'bg-[#FF5416] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.whyUs.highRisk}
                  </button>
                </div>

                {/* Status Banner */}
                <div
                  className={`p-3.5 rounded-2xl border flex items-start gap-2.5 transition-colors ${
                    buyerMode === 'safe'
                      ? 'bg-emerald-50/90 border-emerald-200/70 text-emerald-900'
                      : 'bg-[#FFF2EC] border-orange-200 text-[#B93506]'
                  }`}
                >
                  <ShieldCheck
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      buyerMode === 'safe' ? 'text-emerald-600' : 'text-[#FF5416]'
                    }`}
                  />
                  <div>
                    <p className="text-xs font-extrabold">
                      {buyerMode === 'safe'
                        ? t.whyUs.successSummary
                        : lang === 'bn'
                          ? '৪৯% ডেলিভারি রেট • অগ্রিম চার্জ সুপারিশকৃত'
                          : '49% Delivery Rate • Advance Fee Recommended'}
                    </p>
                    <p className="text-[11px] opacity-80 mt-0.5">
                      {buyerMode === 'safe'
                        ? t.whyUs.successDetail
                        : lang === 'bn'
                          ? '৪টি রিটার্ন পার্সেল শনাক্ত হয়েছে'
                          : '4 returned COD parcels detected across couriers'}
                    </p>
                  </div>
                </div>

                {/* Courier Progress Bars */}
                <div className="space-y-3 pt-1">
                  {couriers.map((c) => (
                    <div key={c.name}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-bold text-slate-800">{c.name}</span>
                        <span className="font-semibold text-slate-500">
                          {c.pct}% {lang === 'bn' ? 'ডেলিভার্ড' : 'delivered'}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-200/80 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            buyerMode === 'safe' ? 'bg-emerald-500' : 'bg-[#FF5416]'
                          }`}
                          style={{ width: `${c.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card 2: 1-Page COD Checkout Rules with Interactive Orange Toggles */}
              <div className="velora-card p-5 sm:p-6 rounded-3xl bg-[#FAFAFB] border border-slate-200/80 space-y-4">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    {t.whyUs.rulesSub}
                  </p>
                  <h3 className="text-lg font-extrabold text-slate-950 mt-1">
                    {t.whyUs.rulesTitle}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {t.whyUs.rulesDesc}
                  </p>
                </div>

                <div className="space-y-3 pt-1">
                  {t.whyUs.rules.map((rule) => {
                    const enabled = rulesState[rule.id];
                    return (
                      <div
                        key={rule.id}
                        onClick={() => toggleRule(rule.id)}
                        className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#FF5416]/40 flex items-center justify-between gap-3 cursor-pointer transition-all active:scale-[0.99]"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                            {rule.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                            {rule.desc}
                          </p>
                        </div>

                        {/* Vibrant Orange Toggle Switch */}
                        <button
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          className={`relative w-12 h-7 rounded-full transition-colors duration-250 shrink-0 cursor-pointer ${
                            enabled ? 'bg-[#FF5416]' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-250 ${
                              enabled ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Pills */}
        <div className="mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
          <button
            onClick={() => setIsDashboardOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-bold shadow-lg shadow-orange-500/25 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
          >
            <BarChart3 className="w-4 h-4" />
            <span>{t.nav.merchantMode}</span>
          </button>
          <button
            onClick={() => setIsAiOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-brand-soft border border-orange-200 text-slate-900 hover:text-brand text-sm font-bold hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
          >
            <Bot className="w-4 h-4 text-brand" />
            <span>{t.hero.ctaSecondary}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
