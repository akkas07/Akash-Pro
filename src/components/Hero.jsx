import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  Copy,
  Layers,
  Link2,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';

export default function Hero() {
  const {
    lang,
    t,
    themeConfig,
    setIsAiOpen,
    products,
    orders,
    setActiveProduct,
    setIsDashboardOpen,
    activeTenant,
    activeShopConfig,
    getLiveShopUrl,
    showToast,
  } = useStore();
  const [cardView, setCardView] = useState('showcase'); // 'showcase' | 'telemetry'
  const featured = products[0];
  const quickSpotlight = products.slice(0, 3);
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const liveUrl = getLiveShopUrl(activeTenant?.slug);

  const handleCopyShopUrl = () => {
    navigator.clipboard?.writeText(liveUrl);
    showToast(
      lang === 'bn' ? `শপ লিংক কপি হয়েছে: ${liveUrl}` : `Shop URL copied: ${liveUrl}`,
      'info'
    );
  };

  const isMinimalHero = themeConfig?.heroStyle === 'minimal';
  const heroBgClass =
    themeConfig?.heroStyle === 'dark'
      ? 'hero-dark-grid text-white'
      : isMinimalHero
        ? 'hero-minimal-grid text-slate-950'
        : 'hero-coral-grid text-white';

  return (
    <section className={`${heroBgClass} relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Centered Editorial Hero Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5 animate-fade-in-up">
          <button
            onClick={() => setIsDashboardOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/22 backdrop-blur-md border border-white/25 text-white text-xs font-semibold transition-all cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>{activeShopConfig?.heroBadge?.[lang] || t.hero.badge}</span>
            <ChevronRight className="w-3.5 h-3.5 opacity-80" />
          </button>

          <h1 className={`text-3xl sm:text-5xl lg:text-[3.7rem] font-extrabold leading-[1.15] tracking-tight ${isMinimalHero ? 'text-slate-950' : 'text-white drop-shadow-xs'}`}>
            {activeShopConfig?.heroTitleStart?.[lang] || t.hero.titleStart}
            <br />
            <span className={isMinimalHero ? 'text-brand' : 'text-white/95'}>
              {t.brandName}
            </span>
          </h1>

          <p className={`text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto px-1 ${isMinimalHero ? 'text-slate-600' : 'text-white/90'}`}>
            {activeShopConfig?.heroSubtitle?.[lang] || t.hero.subtitle}
          </p>

          {/* Dual Pill CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="#shop"
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-extrabold text-sm sm:text-base shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all ${
                isMinimalHero
                  ? 'bg-brand hover:bg-brand-dark text-white'
                  : 'bg-white hover:bg-brand-soft text-brand shadow-slate-950/15'
              }`}
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => setIsAiOpen(true)}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer ${
                isMinimalHero
                  ? 'bg-white text-slate-900 border border-slate-200 hover:border-brand'
                  : 'bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.hero.ctaSecondary}</span>
            </button>
          </div>

          {/* 3 Clean Checkmarks */}
          <div className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm font-medium ${isMinimalHero ? 'text-slate-600' : 'text-white/90'}`}>
            {(activeShopConfig?.heroChecks?.[lang] || [t.hero.check1, t.hero.check2, t.hero.check3]).map((chk, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                {chk}
              </span>
            ))}
          </div>
        </div>

        {/* Elevated White App/Storefront Showcase Card */}
        <div className="mt-8 sm:mt-12 bg-white text-slate-900 rounded-2xl sm:rounded-[28px] p-3.5 sm:p-6 shadow-[0_30px_70px_-15px_rgba(124,29,0,0.28)] border border-white/80">
          {/* Mock Browser / Live Store Topbar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3.5 mb-4 sm:pb-4 sm:mb-5 border-b border-slate-100">
            <div className="flex items-center gap-2 min-w-0 max-w-full">
              <div className="hidden min-[400px]:flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <button
                onClick={handleCopyShopUrl}
                title={lang === 'bn' ? 'লাইভ শপ লিংক কপি করতে ক্লিক করুন' : 'Click to copy live shop URL'}
                className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-xs font-mono font-semibold text-slate-600 hover:text-brand bg-slate-50 hover:bg-brand-soft border border-slate-200/80 px-2.5 sm:px-3 py-1 rounded-full transition-colors cursor-pointer max-w-[220px] min-[420px]:max-w-[280px] sm:max-w-[380px]"
              >
                <Link2 className="w-3.5 h-3.5 text-brand shrink-0" />
                <span className="truncate">{liveUrl}</span>
                <Copy className="w-3 h-3 opacity-70 shrink-0" />
              </button>
            </div>

            <div className="flex items-center gap-2.5 text-xs font-semibold">
              {/* Interactive Smart Card Mode Switcher */}
              <div className="inline-flex p-0.5 rounded-full bg-brand-soft border border-slate-200/70">
                <button
                  onClick={() => setCardView('showcase')}
                  className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-all cursor-pointer ${
                    cardView === 'showcase'
                      ? 'bg-brand text-white shadow-xs'
                      : 'text-slate-600 hover:text-brand'
                  }`}
                >
                  {lang === 'bn' ? 'স্মার্ট শোকেস' : 'Smart View'}
                </button>
                <button
                  onClick={() => setCardView('telemetry')}
                  className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-all cursor-pointer ${
                    cardView === 'telemetry'
                      ? 'bg-brand text-white shadow-xs'
                      : 'text-slate-600 hover:text-brand'
                  }`}
                >
                  {lang === 'bn' ? 'লাইভ কনসোল' : 'Live Console'}
                </button>
              </div>

              <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {lang === 'bn' ? 'লাইভ স্টোর' : 'Live Store'}
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Interactive Smart Hero Card */}
            <div className="lg:col-span-7">
              {cardView === 'showcase' ? (
                <div className="velora-card relative h-full min-h-[280px] sm:min-h-[340px] max-h-[370px] rounded-2xl overflow-hidden bg-brand-soft border border-slate-200/80 group">
                  <img
                    src={activeShopConfig?.heroImage || './images/hero-smart-2027.jpg'}
                    alt={t.brandName}
                    className={`w-full h-full object-cover ${activeTenant?.niche === 'fashion' ? 'object-top' : 'object-center'} group-hover:scale-104 transition-transform duration-700 ease-out`}
                  />

                  {/* Subtle bottom gradient for crisp interactive chips */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />

                  {/* Top Left Verified Badge */}
                  <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold text-emerald-700 border border-emerald-100">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{activeShopConfig?.heroTopPill?.[lang] || (lang === 'bn' ? '৯৬% নিরাপদ ডেলিভারি রেট' : '96% Safe Delivery Score')}</span>
                  </div>

                  {/* Top Right 2027 Live Badge */}
                  <div className="hidden sm:flex absolute top-3.5 right-3.5 bg-slate-950/80 backdrop-blur-md text-white px-3 py-1.5 rounded-full items-center gap-1.5 text-[11px] font-bold border border-white/15">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>{activeShopConfig?.heroDropPill?.[lang] || (lang === 'bn' ? '২০২৭ ফ্ল্যাগশিপ ড্রপ' : '2027 Flagship Drop')}</span>
                  </div>

                  {/* Bottom Interactive Quick-Inspect Product Pills */}
                  <div className="absolute inset-x-2.5 sm:inset-x-3 bottom-2.5 sm:bottom-3 flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                    {quickSpotlight.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveProduct(item)}
                        className="shrink-0 bg-white/95 hover:bg-brand text-slate-900 hover:text-white backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-white/70 flex items-center gap-2 text-left transition-all cursor-pointer active:scale-95 group/chip"
                      >
                        <img
                          src={item.image}
                          alt={item.name[lang]}
                          className={`${item.bookMeta ? 'w-6 h-8 rounded-md object-cover' : 'w-7 h-7 rounded-lg object-cover object-top'} shrink-0 shadow-xs`}
                        />
                        <div className="leading-tight">
                          <p className="text-[11px] font-extrabold max-w-[110px] truncate">
                            {item.name[lang].split('(')[0].trim()}
                          </p>
                          <p className="text-[10px] font-bold text-brand group-hover/chip:text-white/95">
                            {formatCurrency(item.price, lang)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Interactive Live Business Telemetry Card Mode */
                <div className="velora-card h-full min-h-[280px] sm:min-h-[340px] rounded-2xl bg-gradient-to-br from-[#FFF9F6] via-white to-[#FFF2EC] border border-orange-200/80 p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FF5416] bg-[#FFF2EC] px-2.5 py-1 rounded-full">
                        <Activity className="w-3.5 h-3.5" />
                        {lang === 'bn' ? 'আজকের লাইভ পারফরম্যান্স' : "Today's Live Telemetry"}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 mt-2">
                        {formatCurrency(totalRevenue, lang)}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {lang === 'bn'
                          ? `${orders.length}টি কনফার্মড অর্ডার • অটো কুরিয়ার সিঙ্কড`
                          : `${orders.length} confirmed orders • Auto-courier synced`}
                      </p>
                    </div>
                    <button
                      onClick={() => setIsDashboardOpen(true)}
                      className="px-3.5 py-2 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm cursor-pointer active:scale-95"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'ফুল কনসোল' : 'Full Console'}</span>
                    </button>
                  </div>

                  {/* Live Courier Bar Preview */}
                  <div className="space-y-3 my-5 bg-white p-4 rounded-2xl border border-orange-100 shadow-xs">
                    {[
                      { name: 'Pathao Express', pct: 96 },
                      { name: 'Steadfast Courier', pct: 94 },
                      { name: 'RedX Nationwide', pct: 95 },
                    ].map((c) => (
                      <div key={c.name}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-bold text-slate-800 flex items-center gap-1.5">
                            <Truck className="w-3.5 h-3.5 text-[#FF5416]" />
                            {c.name}
                          </span>
                          <span className="font-extrabold text-emerald-600">{c.pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                            style={{ width: `${c.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/70">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {lang === 'bn' ? 'COD ফ্রড শিল্ড সক্রিয়' : 'COD Fraud Shield Active'}
                    </span>
                    <button
                      onClick={() => setCardView('showcase')}
                      className="font-bold text-[#FF5416] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{lang === 'bn' ? 'স্মার্ট শোকেস দেখুন' : 'Back to Smart View'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Interactive Highlight Cards */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
              {/* KPI Mini Row */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
                {(activeShopConfig?.heroStats || [
                  { value: { bn: t.hero.stat1Value, en: t.hero.stat1Value }, label: { bn: t.hero.stat1Label, en: t.hero.stat1Label } },
                  { value: { bn: t.hero.stat2Value, en: t.hero.stat2Value }, label: { bn: t.hero.stat2Label, en: t.hero.stat2Label } },
                  { value: { bn: t.hero.stat3Value, en: t.hero.stat3Value }, label: { bn: t.hero.stat3Label, en: t.hero.stat3Label } },
                ]).map((st, idx) => (
                  <div
                    key={idx}
                    className={`velora-card p-2 sm:p-3.5 rounded-xl sm:rounded-2xl border cursor-pointer ${
                      idx === 1
                        ? 'bg-emerald-50/70 border-emerald-100'
                        : 'bg-brand-soft/80 border-slate-200/70'
                    }`}
                  >
                    <p
                      className={`text-xs min-[400px]:text-sm sm:text-xl font-extrabold truncate ${
                        idx === 1 ? 'text-emerald-700' : idx === 2 ? 'text-brand' : 'text-slate-950'
                      }`}
                    >
                      {st.value[lang]}
                    </p>
                    <p className="text-[9.5px] sm:text-[11px] font-semibold text-slate-500 mt-0.5 leading-tight truncate">
                      {st.label[lang]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Clickable Featured Spotlight Card */}
              {featured && (
                <div
                  onClick={() => setActiveProduct(featured)}
                  className="velora-card p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 flex items-center gap-3 sm:gap-4 cursor-pointer group"
                >
                  <img
                    src={featured.image}
                    alt={featured.name[lang]}
                    className={`${
                      featured.bookMeta
                        ? 'w-14 h-20 sm:w-16 sm:h-24 rounded-lg object-cover shadow-md ring-1 ring-black/10'
                        : 'w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover object-top bg-brand-soft'
                    } shrink-0 group-hover:scale-105 transition-transform`}
                  />
                  <div className="min-w-0 flex-1">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-brand bg-brand-soft px-2.5 py-0.5 rounded-full">
                      {featured.badge?.[lang] || t.hero.floatingTag}
                    </span>
                    <p className="text-base font-extrabold text-slate-950 truncate mt-1 group-hover:text-brand transition-colors">
                      {featured.name[lang]}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{featured.tagline[lang]}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-base font-extrabold text-slate-950">
                        {formatCurrency(featured.price, lang)}
                      </span>
                      <span className="text-xs font-bold text-brand inline-flex items-center gap-0.5">
                        {lang === 'bn' ? 'বিস্তারিত' : 'Inspect'} <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick AI Concierge Prompt Bar */}
              <button
                onClick={() => setIsAiOpen(true)}
                className="velora-card w-full p-3.5 rounded-2xl bg-brand-soft/60 border border-slate-200/80 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900 truncate">{t.ai.title}</p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {activeShopConfig?.aiPromptHint?.[lang] ||
                        (lang === 'bn'
                          ? '"৫০০০ টাকার নিচে সেরা পণ্য দেখাও"'
                          : '"Show me the best picks under ৳5,000"')}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-brand shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
