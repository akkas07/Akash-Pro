import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CreditCard,
  Globe,
  MessageCircle,
  Send,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const INTEGRATIONS = [
  {
    id: 'woocommerce',
    name: 'Store Sync',
    short: 'WOO',
    x: 12,
    y: 18,
    color: '#7C3AED',
    bg: '#F5F3FF',
    icon: ShoppingCart,
    catBn: 'স্টোর সিঙ্ক',
    catEn: 'Store Sync',
    descBn: 'এক ক্লিকে সব প্রোডাক্ট, স্টক ও প্রাইস আপডেট — স্টোর ও অ্যাডমিন প্যানেল ১০০% রিয়েল-টাইম সিঙ্কড।',
    descEn: 'Real-time product, pricing & inventory sync across storefront, mobile & admin console.',
    target: 'admin',
  },
  {
    id: 'ai',
    name: 'AI Engine',
    short: 'AI',
    x: 31,
    y: 30,
    color: '#D97706',
    bg: '#FFFBEB',
    icon: Bot,
    catBn: 'AI শপিং অ্যাসিস্ট্যান্ট',
    catEn: 'AI Concierge',
    descBn: 'আকাশ AI শপিং গাইড কাস্টমারের বাজেট ও পছন্দ বুঝে মুহূর্তেই সেরা গ্যাজেট সাজেস্ট করে বিক্রি বাড়ায়।',
    descEn: 'Built-in Akash AI concierge matches customer budgets to the right gadgets automatically.',
    target: 'ai',
  },
  {
    id: 'meta',
    name: 'Meta Ads',
    short: '∞',
    x: 50,
    y: 26,
    color: '#2563EB',
    bg: '#EFF6FF',
    icon: Globe,
    catBn: 'ফেসবুক ও ইনস্টাগ্রাম',
    catEn: 'Meta Pixel & CAPI',
    descBn: 'ফেসবুক ও ইনস্টাগ্রাম শপ থেকে সরাসরি অর্ডার কনভার্সন ট্র্যাকিং এবং রিটার্গেটিং ক্যাম্পেইন রেডি।',
    descEn: 'Seamless Facebook & Instagram conversion tracking ready for high-ROAS campaigns.',
    target: 'admin',
  },
  {
    id: 'analytics',
    name: 'Analytics',
    short: 'GA',
    x: 69,
    y: 30,
    color: '#EA580C',
    bg: '#FFF7ED',
    icon: BarChart3,
    catBn: 'লাইভ অ্যানালিটিক্স',
    catEn: 'Live Analytics',
    descBn: 'প্রতিদিনের বিক্রি, নিট লাভ, পেমেন্ট ব্রেকডাউন ও ক্যাটাগরি শেয়ার গ্রাফ আকারে রিয়েল-টাইমে দেখুন।',
    descEn: 'Monitor daily revenue, net profit margins, payment split & top categories in real time.',
    target: 'admin',
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    short: 'Ads',
    x: 88,
    y: 18,
    color: '#16A34A',
    bg: '#F0FDF4',
    icon: Zap,
    catBn: 'গুগল অ্যাডস ও SEO',
    catEn: 'Google Ads & SEO',
    descBn: 'গুগল সার্চ ও শপিং অ্যাডস থেকে হাই-ইন্টেন্ট ক্রেতাদের সরাসরি ১-পেজ চেকআউটে নিয়ে আসুন।',
    descEn: 'Capture high-intent Google shoppers directly into your fast 1-page smart checkout.',
    target: 'store',
  },
  {
    id: 'bkash',
    name: 'bKash',
    short: 'bK',
    x: 12,
    y: 52,
    color: '#E2136E',
    bg: '#FDF2F8',
    icon: CreditCard,
    catBn: 'বিকাশ টোকেনাইজড',
    catEn: 'bKash Merchant PGW',
    descBn: 'বিকাশ টোকেনাইজড চেকআউটের মাধ্যমে গ্রাহকরা ১ ক্লিকে নিরাপদ পেমেন্ট ও ইনস্ট্যান্ট কনফার্মেশন পান।',
    descEn: 'Instant 1-click bKash mobile wallet checkout with automated receipt generation.',
    target: 'admin',
  },
  {
    id: 'sslcommerz',
    name: 'SSLCommerz',
    short: 'SSL',
    x: 31,
    y: 52,
    color: '#1D4ED8',
    bg: '#EFF6FF',
    icon: ShieldCheck,
    catBn: '৩০+ ব্যাংক ও কার্ড',
    catEn: '30+ Bank & Card Channels',
    descBn: 'ভিসা, মাস্টারকার্ড, অ্যামেক্স, রকেট ও নগদসহ বাংলাদেশের সব পেমেন্ট চ্যানেল এক গেটওয়েতে।',
    descEn: 'Accept Visa, Mastercard, Amex, Nagad, Rocket & 30+ Bangladesh banks effortlessly.',
    target: 'admin',
  },
  {
    id: 'messenger',
    name: 'Messenger',
    short: 'MSG',
    x: 69,
    y: 52,
    color: '#7C3AED',
    bg: '#F5F3FF',
    icon: MessageCircle,
    catBn: 'মেসেঞ্জার অর্ডার',
    catEn: 'Messenger Commerce',
    descBn: 'ফেসবুক পেজ ইনবক্স থেকে গ্রাহকদের সরাসরি ১-পেজ চেকআউট লিংক ও অর্ডার ট্র্যাকিং পাঠান।',
    descEn: 'Turn Facebook Messenger inquiries into verified orders with 1-click tracking links.',
    target: 'store',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    short: 'TG',
    x: 88,
    y: 52,
    color: '#0284C7',
    bg: '#F0F9FF',
    icon: Send,
    catBn: 'ইনস্ট্যান্ট অ্যালার্ট',
    catEn: 'Instant Order Alerts',
    descBn: 'নতুন অর্ডার, পেমেন্ট কনফার্মেশন ও লো-স্টক অ্যালার্ট মুহূর্তেই আপনার ফোনে নোটিফিকেশন পাঠায়।',
    descEn: 'Instant Telegram & WhatsApp alerts for new orders, payments & low-stock warnings.',
    target: 'admin',
  },
  {
    id: 'bahok',
    name: 'Nagad',
    short: 'NG',
    x: 12,
    y: 84,
    color: '#F15A29',
    bg: '#FFF4EE',
    icon: CreditCard,
    catBn: 'নগদ মার্চেন্ট API',
    catEn: 'Nagad Merchant API',
    descBn: 'জিরো-ফি নগদ পেমেন্ট ইন্টিগ্রেশন এবং স্বয়ংক্রিয় ট্রানজেকশন ভেরিফিকেশন ও ইনভয়েস আপডেট।',
    descEn: 'Zero-fee Nagad mobile wallet integration with verified merchant settlements.',
    target: 'admin',
  },
  {
    id: 'carrybee',
    name: 'CarryBee',
    short: 'CB',
    x: 31,
    y: 74,
    color: '#CA8A04',
    bg: '#FEFCE8',
    icon: Truck,
    catBn: 'ক্যারিবি এক্সপ্রেস (৯৮%)',
    catEn: 'CarryBee Express (98%)',
    descBn: 'ঢাকায় সেম-ডে এক্সপ্রেস পার্সেল পিকআপ এবং ৯৮% ভেরিফায়েড ডেলিভারি সাকসেস রেট।',
    descEn: 'Same-day Dhaka express courier pickup with 98% verified delivery success rate.',
    target: 'whyus',
  },
  {
    id: 'pathao',
    name: 'Pathao',
    short: 'P',
    x: 50,
    y: 76,
    color: '#DC2626',
    bg: '#FEF2F2',
    icon: Truck,
    catBn: 'পাঠাও কুরিয়ার (৯৬%)',
    catEn: 'Pathao Courier (96%)',
    descBn: 'অটো পার্সেল বুকিং, ফ্রড চেক ও লাইভ কুরিয়ার ট্র্যাকিং — ২৪ ঘণ্টায় ঢাকা ও ৪৮ ঘণ্টায় সারাদেশে।',
    descEn: 'Automated Pathao parcel booking, COD fraud scoring & nationwide live tracking.',
    target: 'whyus',
  },
  {
    id: 'steadfast',
    name: 'Steadfast',
    short: 'SF',
    x: 69,
    y: 74,
    color: '#059669',
    bg: '#ECFDF5',
    icon: Truck,
    catBn: 'স্টেডফাস্ট কুরিয়ার (৯৪%)',
    catEn: 'Steadfast Courier (94%)',
    descBn: 'সারাদেশের ৬৪ জেলায় নির্ভরযোগ্য ক্যাশ অন ডেলিভারি ও অটোমেটিক COD সেটেলমেন্ট সাপোর্ট।',
    descEn: 'Reliable 64-district Cash on Delivery fulfillment with fast merchant settlements.',
    target: 'whyus',
  },
  {
    id: 'redx',
    name: 'RedX',
    short: 'RX',
    x: 88,
    y: 84,
    color: '#E11D48',
    bg: '#FFF1F2',
    icon: Truck,
    catBn: 'রেডএক্স ডেলিভারি (৯৫%)',
    catEn: 'RedX Logistics (95%)',
    descBn: 'বাল্ক পার্সেল হ্যান্ডলিং, স্মার্ট রুট অপটিমাইজেশন এবং রিটার্ন প্রটেকশন অ্যানালিটিক্স।',
    descEn: 'High-volume parcel logistics, smart routing & automated return risk monitoring.',
    target: 'whyus',
  },
];

function buildCurvePath(node) {
  const cx = 500;
  const cy = 260;
  const nx = node.x * 10;
  const ny = node.y * 5.2;

  // Smooth organic S-curve from center hub to outer node
  const dx = nx - cx;
  const dy = ny - cy;
  const cp1x = cx + dx * 0.42;
  const cp1y = cy + dy * 0.12;
  const cp2x = cx + dx * 0.62;
  const cp2y = ny - dy * 0.08;

  return `M ${cx} ${cy} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${nx} ${ny}`;
}

export default function EcosystemHubSection() {
  const { lang, t, switchView, setIsAiOpen } = useStore();
  const [activeIndex, setActiveIndex] = useState(5); // Start on bKash
  const [isUserHovering, setIsUserHovering] = useState(false);

  // Automatic smooth hover rotation every 2.5 seconds (pauses when user hovers)
  useEffect(() => {
    if (isUserHovering) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % INTEGRATIONS.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isUserHovering]);

  const activeNode = INTEGRATIONS[activeIndex];
  const ActiveIcon = activeNode.icon;

  const handleAction = (node) => {
    if (node.target === 'ai') setIsAiOpen(true);
    else if (node.target === 'admin') switchView('admin');
    else if (node.target === 'whyus') {
      document.getElementById('why-us')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-22 bg-white border-y border-slate-200/70 relative overflow-hidden">
      {/* Subtle warm top glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[220px] rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: 'var(--brand-primary)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-soft text-brand text-xs font-extrabold tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'অটোমেটেড ইকোসিস্টেম হাব' : 'AUTOMATED COMMERCE ECOSYSTEM'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-slate-950 tracking-tight leading-tight">
            {lang === 'bn'
              ? 'আপনার পুরো ব্যবসার জন্য এক স্মার্ট সিস্টেম'
              : 'One system for your whole business'}
          </h2>
          <p className="text-slate-500 mt-2.5 text-sm sm:text-base">
            {lang === 'bn'
              ? 'প্রথম পণ্য থেকে হাজারতম অর্ডার — পেমেন্ট, কুরিয়ার, AI ও মার্কেটিং সব অটো-কানেক্টেড।'
              : 'From the first product to the thousandth order — payments, couriers, AI & analytics connected.'}
          </p>
        </div>

        {/* ==================== DESKTOP & TABLET INTERACTIVE RADIAL HUB ==================== */}
        <div
          className="hidden md:block relative w-full max-w-5xl mx-auto aspect-[1000/520] select-none"
          onMouseLeave={() => setIsUserHovering(false)}
        >
          {/* SVG Animated Curved Connections + Flowing Energy Orbs */}
          <svg
            viewBox="0 0 1000 520"
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="hubOrbGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {INTEGRATIONS.map((node, idx) => {
              const pathD = buildCurvePath(node);
              const isActive = idx === activeIndex;
              const dur = `${2.6 + (idx % 4) * 0.55}s`;
              return (
                <g key={node.id}>
                  {/* Base subtle connection wire */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isActive ? 'var(--brand-primary)' : '#e2e8f0'}
                    strokeWidth={isActive ? '2.4' : '1.3'}
                    className="transition-all duration-500"
                  />

                  {/* Active glowing animated flow dash */}
                  {isActive && (
                    <path
                      d={pathD}
                      fill="none"
                      stroke="var(--brand-primary)"
                      strokeWidth="3.2"
                      strokeDasharray="18 220"
                      strokeLinecap="round"
                      filter="url(#hubOrbGlow)"
                      className="ecosystem-beam-flow"
                    />
                  )}

                  {/* Continuous ambient glowing energy dots travelling along paths */}
                  {(isActive || idx % 2 === 0) && (
                    <circle
                      r={isActive ? '5.2' : '3'}
                      fill="var(--brand-primary)"
                      filter={isActive ? 'url(#hubOrbGlow)' : undefined}
                      opacity={isActive ? '1' : '0.65'}
                    >
                      <animateMotion
                        dur={isActive ? '1.8s' : dur}
                        repeatCount="indefinite"
                        path={pathD}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Center Glowing Brand Hub */}
          <button
            onClick={() => switchView('admin')}
            style={{
              left: '50%',
              top: '50%',
              boxShadow: '0 0 0 12px color-mix(in srgb, var(--brand-primary) 10%, transparent), 0 18px 44px -8px var(--brand-glow)',
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-24 h-24 rounded-[26px] bg-white border-2 border-brand/25 flex flex-col items-center justify-center gap-1 hover:scale-108 active:scale-95 transition-transform cursor-pointer group"
            title={t.brandName}
          >
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-md"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-extrabold text-slate-900 tracking-tight">
              {lang === 'bn' ? 'আকাশ হাব' : 'Akash Hub'}
            </span>
          </button>

          {/* 14 Interactive Integration Nodes (Auto-Hovering + Manual Hover/Click) */}
          {INTEGRATIONS.map((node, idx) => {
            const Icon = node.icon;
            const isActive = idx === activeIndex;
            const labelAbove = node.y < 38;

            return (
              <div
                key={node.id}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
              >
                {labelAbove && (
                  <span
                    className={`mb-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all duration-300 ${
                      isActive
                        ? 'bg-slate-950 text-white shadow-sm -translate-y-0.5'
                        : 'bg-slate-100/90 text-slate-600'
                    }`}
                  >
                    {node.name}
                  </span>
                )}

                <button
                  type="button"
                  onMouseEnter={() => {
                    setIsUserHovering(true);
                    setActiveIndex(idx);
                  }}
                  onClick={() => {
                    setIsUserHovering(true);
                    setActiveIndex(idx);
                  }}
                  style={
                    isActive
                      ? {
                          boxShadow:
                            '0 0 0 6px color-mix(in srgb, var(--brand-primary) 16%, transparent), 0 14px 30px -8px var(--brand-glow)',
                        }
                      : undefined
                  }
                  className={`w-13 h-13 rounded-full bg-white border flex items-center justify-center transition-all duration-350 cursor-pointer ${
                    isActive
                      ? 'border-brand scale-118 -translate-y-1'
                      : 'border-slate-200/90 shadow-md hover:scale-110'
                  }`}
                  aria-label={node.name}
                >
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-transform"
                    style={{ backgroundColor: node.bg, color: node.color }}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </span>
                </button>

                {!labelAbove && (
                  <span
                    className={`mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all duration-300 ${
                      isActive
                        ? 'bg-slate-950 text-white shadow-sm translate-y-0.5'
                        : 'bg-slate-100/90 text-slate-600'
                    }`}
                  >
                    {node.name}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* ==================== MOBILE CLEAN AUTO-HOVER GRID ==================== */}
        <div className="md:hidden grid grid-cols-2 min-[460px]:grid-cols-3 gap-2.5 mb-5">
          {INTEGRATIONS.map((node, idx) => {
            const Icon = node.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => {
                  setIsUserHovering(true);
                  setActiveIndex(idx);
                }}
                className={`p-3 rounded-2xl border flex items-center gap-2.5 text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'border-brand bg-brand-soft shadow-md -translate-y-0.5'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: node.bg, color: node.color }}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-xs font-extrabold text-slate-900 truncate">{node.name}</span>
              </button>
            );
          })}
        </div>

        {/* ==================== LIVE AUTO-UPDATING SPOTLIGHT CARD ==================== */}
        <div className="max-w-2xl mx-auto mt-4">
          <div
            key={activeNode.id}
            className="bg-[#FFF9F6] border border-slate-200/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm animate-fade-in-up"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-xs"
                style={{ backgroundColor: activeNode.bg, color: activeNode.color }}
              >
                <ActiveIcon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-950">
                    {activeNode.name}
                  </h3>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    ● {lang === 'bn' ? 'লাইভ কানেক্টেড' : 'Connected · Live'}
                  </span>
                  <span className="text-[11px] font-bold text-brand">
                    {lang === 'bn' ? activeNode.catBn : activeNode.catEn}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {lang === 'bn' ? activeNode.descBn : activeNode.descEn}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleAction(activeNode)}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer active:scale-95 transition-all"
            >
              <span>{lang === 'bn' ? 'চেক করুন' : 'Explore'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-center text-xs text-slate-400 mt-3 font-medium">
            {lang === 'bn'
              ? 'অটোমেটিক হাইলাইট চলছে • যেকোনো আইকনে হোভার বা ক্লিক করে বিস্তারিত দেখুন'
              : 'Auto-highlighting live • Hover or click any integration to see how it works'}
          </p>
        </div>
      </div>
    </section>
  );
}
