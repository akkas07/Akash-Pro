import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Gift,
  KeyRound,
  LifeBuoy,
  Megaphone,
  Package,
  Plus,
  Printer,
  RefreshCw,
  Settings,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Trash2,
  TrendingUp,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';
import SalesReceiptCard from './SalesReceiptCard';

/* ==================== REUSABLE CRISP SVG DONUT CHART ==================== */
function DonutRing({ segments, centerValue, centerLabel }) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;
  let offset = 0;

  return (
    <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 144 144" className="w-full h-full -rotate-90">
        <circle cx="72" cy="72" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="16" />
        {segments.map((seg, i) => {
          const frac = seg.value / total;
          const dash = Math.max(0, frac * circumference);
          const currentOffset = offset;
          offset += dash;
          if (seg.value <= 0) return null;
          return (
            <circle
              key={i}
              cx="72"
              cy="72"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="16"
              strokeDasharray={`${dash} ${circumference}`}
              strokeDashoffset={-currentOffset}
              strokeLinecap="butt"
              className="transition-all duration-500"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-extrabold text-slate-950 leading-none">{centerValue}</span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1">
          {centerLabel}
        </span>
      </div>
    </div>
  );
}

/* ==================== EXECUTIVE STORE ANALYTICS DASHBOARD ==================== */
export function StoreAnalyticsView({ onJumpTab }) {
  const { lang, t, products, orders, customers, financialSummary, showToast, activeCategories, getCategoryLabel } = useStore();
  const [metric, setMetric] = useState('revenue');
  const [range, setRange] = useState('30d');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const chartData = useMemo(() => {
    const baseRev = Math.max(financialSummary.netRevenue, 12000);
    const baseOrders = Math.max(orders.length, 3);
    const baseRewards = Math.max(financialSummary.totalPointsIssued, 400);

    const presets = {
      today: {
        labels: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00', '21:00'],
        weights: [0.06, 0.14, 0.18, 0.11, 0.24, 0.19, 0.08],
      },
      '7d': {
        labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Today'],
        weights: [0.08, 0.12, 0.09, 0.21, 0.14, 0.17, 0.19],
      },
      '30d': {
        labels: ['Nov 25', 'Nov 29', 'Dec 03', 'Dec 07', 'Dec 11', 'Dec 15', 'Dec 19', 'Dec 24'],
        weights: [0.04, 0.07, 0.06, 0.12, 0.09, 0.23, 0.16, 0.23],
      },
      '12m': {
        labels: ['Feb', 'Apr', 'Jun', 'Aug', 'Oct', 'Dec'],
        weights: [0.09, 0.13, 0.15, 0.17, 0.2, 0.26],
      },
    };

    const p = presets[range] || presets['30d'];
    return p.labels.map((label, idx) => {
      const w = p.weights[idx];
      if (metric === 'orders') return { label, value: Math.max(1, Math.round(baseOrders * w * 3.2)) };
      if (metric === 'rewards') return { label, value: Math.round(baseRewards * w * 2.5) };
      return { label, value: Math.round(baseRev * w * 1.8) };
    });
  }, [range, metric, financialSummary, orders.length]);

  const maxChartVal = Math.max(...chartData.map((d) => d.value), 100);
  const svgW = 620;
  const svgH = 210;
  const padX = 48;
  const padY = 20;
  const usableW = svgW - padX * 1.4;
  const usableH = svgH - padY * 2;

  const points = chartData.map((d, i) => {
    const x = padX + (i / Math.max(1, chartData.length - 1)) * usableW;
    const y = padY + usableH - (d.value / (maxChartVal * 1.15)) * usableH;
    return { x, y, ...d };
  });

  const linePath = points.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cpX = (prev.x + pt.x) / 2;
    return `${acc} C ${cpX} ${prev.y}, ${cpX} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${padY + usableH} L ${points[0].x} ${padY + usableH} Z`
      : '';

  const statusCounts = useMemo(() => {
    const counts = [0, 0, 0, 0];
    orders.forEach((o) => {
      const idx = Math.min(3, Math.max(0, o.statusIndex || 0));
      counts[idx] += 1;
    });
    return [
      { label: t.tracker.stages[3], value: counts[3], color: '#10B981' },
      { label: t.tracker.stages[2], value: counts[2], color: '#3B82F6' },
      { label: t.tracker.stages[1], value: counts[1], color: '#F59E0B' },
      { label: t.tracker.stages[0], value: counts[0], color: '#FF5416' },
    ];
  }, [orders, t]);

  const customerSplit = useMemo(() => {
    let vip = 0;
    let regular = 0;
    customers.forEach((c) => {
      if (c.points >= 500) vip += 1;
      else regular += 1;
    });
    return [
      { label: lang === 'bn' ? 'VIP / সিলভার+' : 'VIP / Silver+', value: vip, color: '#10B981' },
      { label: lang === 'bn' ? 'নতুন / ব্রোঞ্জ' : 'New / Bronze', value: regular, color: '#94A3B8' },
    ];
  }, [customers, lang]);

  const categoryBreakdown = useMemo(() => {
    const keys = activeCategories.filter((c) => c.id !== 'all').map((c) => c.id);
    const map = {};
    keys.forEach((k) => {
      map[k] = { key: k, skuCount: 0, orderUnits: 0, revenue: 0, stockValue: 0 };
    });

    products.forEach((p) => {
      if (!map[p.category]) {
        map[p.category] = { key: p.category, skuCount: 0, orderUnits: 0, revenue: 0, stockValue: 0 };
      }
      map[p.category].skuCount += 1;
      map[p.category].stockValue += p.price * p.stock;
    });

    orders.forEach((o) => {
      (o.items || []).forEach((item) => {
        const prod = products.find((p) => p.id === item.id);
        const cat = prod?.category;
        if (cat && map[cat]) {
          map[cat].orderUnits += item.quantity;
          map[cat].revenue += item.price * item.quantity;
        }
      });
    });

    const list = Object.values(map).sort((a, b) => b.revenue - a.revenue || b.stockValue - a.stockValue);
    const totalRev = list.reduce((s, r) => s + r.revenue, 0);
    const totalStock = list.reduce((s, r) => s + r.stockValue, 0) || 1;
    return list.map((row, idx) => ({
      ...row,
      rank: idx + 1,
      sharePct:
        totalRev > 0
          ? Number(((row.revenue / totalRev) * 100).toFixed(1))
          : Number(((row.stockValue / totalStock) * 100).toFixed(1)),
      barColor: idx === 0 ? 'var(--brand-primary)' : idx === 1 ? '#10B981' : '#3B82F6',
    }));
  }, [products, orders, activeCategories]);

  const kpiCards = [
    {
      label: lang === 'bn' ? 'মোট আয় (REVENUE)' : 'COMBINED REVENUE',
      value: formatCurrency(financialSummary.netRevenue, lang),
      sub: lang === 'bn' ? 'সব অর্ডারের নিট আয়' : 'Net verified store GMV',
      icon: Wallet,
      iconColor: 'text-brand',
    },
    {
      label: lang === 'bn' ? 'আনুমানিক নিট লাভ' : 'EST. NET PROFIT',
      value: formatCurrency(financialSummary.estimatedProfit, lang),
      sub: `${financialSummary.marginPct}% ${lang === 'bn' ? 'মার্জিন' : 'margin'}`,
      subColor: 'text-emerald-600',
      icon: TrendingUp,
      iconColor: 'text-emerald-600',
    },
    {
      label: lang === 'bn' ? 'মোট অর্ডার' : 'TOTAL ORDERS',
      value: String(orders.length),
      sub: `${financialSummary.totalUnitsSold} ${lang === 'bn' ? 'পণ্য বিক্রি' : 'units sold'}`,
      icon: ShoppingBag,
      iconColor: 'text-blue-600',
    },
    {
      label: lang === 'bn' ? 'সক্রিয় পণ্য (SKUS)' : 'ACTIVE SKUS',
      value: String(products.length),
      sub: `${financialSummary.totalInventoryUnits} ${lang === 'bn' ? 'ইউনিট স্টক' : 'units in stock'}`,
      icon: Package,
      iconColor: 'text-violet-600',
    },
    {
      label: lang === 'bn' ? 'কাস্টমার ও রিওয়ার্ড' : 'CUSTOMERS',
      value: String(customers.length),
      sub: `${financialSummary.outstandingRewardLiability} pts ${lang === 'bn' ? 'বকেয়া' : 'active'}`,
      icon: Users,
      iconColor: 'text-amber-600',
    },
    {
      label: lang === 'bn' ? 'মোট স্টক ভ্যালু' : 'STOCK VALUE',
      value: formatCurrency(financialSummary.totalInventoryValue, lang),
      sub: lang === 'bn' ? 'ইনভেন্টরি অ্যাসেট' : 'Inventory asset value',
      icon: Store,
      iconColor: 'text-rose-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-950">
              {lang === 'bn' ? 'স্টোর ডেটা অ্যানালাইসিস ও গ্রোথ' : 'Store Data Analyze & Growth'}
            </h2>
            <p className="text-xs text-slate-500">
              {lang === 'bn'
                ? 'আকাশ গ্যাজেট হাউস-এর রিয়েল-টাইম বিক্রি, অর্ডার, লাভ ও কাস্টমার রিপোর্ট'
                : 'Inspect live store revenue, profit, orders, rewards & category share'}
            </p>
          </div>
        </div>

        <button
          onClick={() => showToast(lang === 'bn' ? 'লাইভ ডেটা রিফ্রেশ হয়েছে!' : 'Live telemetry refreshed!', 'info')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-brand text-xs font-bold text-slate-700 hover:text-brand cursor-pointer transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'রিফ্রেশ ডেটা' : 'Refresh Data'}</span>
        </button>
      </div>

      {/* 6-Card Top KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpiCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="velora-card p-3.5 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 truncate">
                  {card.label}
                </span>
                <Icon className={`w-4 h-4 shrink-0 ${card.iconColor}`} />
              </div>
              <p className="text-lg font-extrabold text-slate-950 mt-2 truncate">{card.value}</p>
              <p className={`text-[11px] font-semibold mt-0.5 truncate ${card.subColor || 'text-slate-500'}`}>
                {card.sub}
              </p>
            </div>
          );
        })}
      </div>

      {/* Middle Row: Smooth SVG Growth Area Chart + Order Status Donut */}
      <div className="grid xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 bg-white rounded-3xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-950">
                {lang === 'bn' ? 'সেলস গ্রোথ অ্যানালিটিক্স' : 'Store Growth Analytics'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn'
                  ? `মোট আয়: ${formatCurrency(financialSummary.netRevenue, 'bn')} • ${orders.length}টি অর্ডার • ${customers.length} জন কাস্টমার`
                  : `Collected: ${formatCurrency(financialSummary.netRevenue, 'en')} • ${orders.length} orders • ${customers.length} customers`}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2">
              <div className="inline-flex p-0.5 rounded-xl bg-slate-100 border border-slate-200/70 text-[11px] font-bold">
                {[
                  { id: 'revenue', label: lang === 'bn' ? 'আয় (৳)' : 'Revenue (৳)' },
                  { id: 'orders', label: lang === 'bn' ? 'অর্ডার' : 'Orders' },
                  { id: 'rewards', label: lang === 'bn' ? 'রিওয়ার্ড' : 'Rewards' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMetric(m.id)}
                    className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                      metric === m.id ? 'bg-white text-slate-950 shadow-2xs' : 'text-slate-500'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex p-0.5 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] font-bold">
                {[
                  { id: 'today', label: lang === 'bn' ? 'আজ' : 'Today' },
                  { id: '7d', label: lang === 'bn' ? '৭ দিন' : '7 Days' },
                  { id: '30d', label: lang === 'bn' ? '৩০ দিন' : '30 Days' },
                  { id: '12m', label: lang === 'bn' ? '১২ মাস' : '12 Months' },
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setRange(r.id)}
                    className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                      range === r.id ? 'bg-brand text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative w-full overflow-x-auto">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[420px] h-auto">
              <defs>
                <linearGradient id="akashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {[0, 0.25, 0.5, 0.75, 1].map((frac, idx) => {
                const y = padY + usableH - frac * usableH;
                const val = Math.round(maxChartVal * 1.15 * frac);
                const shortVal =
                  metric === 'revenue'
                    ? val >= 1000
                      ? `৳${(val / 1000).toFixed(1)}k`
                      : `৳${val}`
                    : String(val);
                return (
                  <g key={idx}>
                    <line
                      x1={padX}
                      y1={y}
                      x2={svgW - 14}
                      y2={y}
                      stroke="#f1f5f9"
                      strokeDasharray={idx === 0 ? undefined : '4 4'}
                    />
                    <text x={4} y={y + 4} fill="#94a3b8" fontSize="10" fontWeight="600">
                      {shortVal}
                    </text>
                  </g>
                );
              })}

              <path d={areaPath} fill="url(#akashAreaGrad)" />
              <path
                d={linePath}
                fill="none"
                stroke="var(--brand-primary)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />

              {points.map((pt, idx) => {
                const active = hoveredIdx === idx;
                return (
                  <g
                    key={idx}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={active ? 6 : 3.5}
                      fill={active ? 'var(--brand-primary)' : '#ffffff'}
                      stroke="var(--brand-primary)"
                      strokeWidth="2.5"
                    />
                    <text
                      x={pt.x}
                      y={svgH - 4}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="10"
                      fontWeight="600"
                    >
                      {pt.label}
                    </text>
                    {active && (
                      <g>
                        <rect
                          x={Math.min(svgW - 110, Math.max(padX, pt.x - 48))}
                          y={Math.max(4, pt.y - 34)}
                          width="96"
                          height="24"
                          rx="8"
                          fill="#0f172a"
                        />
                        <text
                          x={Math.min(svgW - 62, Math.max(padX + 48, pt.x))}
                          y={Math.max(20, pt.y - 18)}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="10"
                          fontWeight="700"
                        >
                          {metric === 'revenue'
                            ? formatCurrency(pt.value, lang)
                            : metric === 'rewards'
                              ? `${pt.value} pts`
                              : `${pt.value} orders`}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Order Status Split Donut Card */}
        <div className="xl:col-span-4 bg-white rounded-3xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-950">
              {lang === 'bn' ? 'অর্ডার স্ট্যাটাস স্প্লিট' : 'Order Status Split'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'bn'
                ? 'ডেলিভার্ড, কুরিয়ার, প্যাকিং ও নতুন অর্ডারের অনুপাত'
                : 'Delivered, in-transit, packed & new order distribution'}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4">
            <DonutRing
              segments={statusCounts}
              centerValue={orders.length}
              centerLabel={lang === 'bn' ? 'অর্ডার' : 'ORDERS'}
            />
            <div className="flex-1 space-y-2 text-xs">
              {statusCounts.map((s, idx) => {
                const pct = orders.length ? Math.round((s.value / orders.length) * 100) : 0;
                return (
                  <div key={idx} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-slate-600 truncate">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                      <span className="truncate">{s.label}</span>
                    </span>
                    <span className="font-extrabold text-slate-900 shrink-0">
                      {s.value} <span className="text-slate-400 font-semibold">({pct}%)</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
            <span className="text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {lang === 'bn' ? 'সক্রিয় ডেলিভারি পাইপলাইন' : 'Active Fulfillment'}
            </span>
            <button
              onClick={() => onJumpTab?.('orders')}
              className="text-brand hover:underline cursor-pointer"
            >
              {lang === 'bn' ? 'সব অর্ডার →' : 'View All →'}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Ranked Category Revenue Bars + Customer Loyalty Donut */}
      <div className="grid xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-950">
                {lang === 'bn' ? 'টপ ক্যাটাগরি বিক্রি ও শেয়ার' : 'Top Categories by Revenue & Stock'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn'
                  ? 'প্রতিটি ক্যাটাগরির পণ্য সংখ্যা, বিক্রিত আয় ও শেয়ার'
                  : 'Revenue share, SKU count & stock distribution per category'}
              </p>
            </div>
            <button
              onClick={() => onJumpTab?.('products')}
              className="text-xs font-extrabold text-brand hover:underline cursor-pointer"
            >
              {lang === 'bn' ? 'পণ্য দেখুন ›' : 'Configure SKUs ›'}
            </button>
          </div>

          <div className="space-y-4">
            {categoryBreakdown.map((row) => (
              <div key={row.key} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 font-extrabold text-[11px] flex items-center justify-center shrink-0">
                      {row.rank}
                    </span>
                    <span className="font-extrabold text-slate-900 truncate">
                      {getCategoryLabel(row.key)}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                      /{row.key}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="text-[11px] text-slate-500">
                      {row.skuCount} SKUs • {row.orderUnits} {lang === 'bn' ? 'বিক্রি' : 'sold'}
                    </span>
                    <span className="font-extrabold text-slate-950">
                      {formatCurrency(row.revenue > 0 ? row.revenue : row.stockValue, lang)}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-extrabold text-[10px]">
                      {row.sharePct}%
                    </span>
                  </div>
                </div>

                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(4, row.sharePct)}%`,
                      backgroundColor: row.barColor,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-950">
                {lang === 'bn' ? 'কাস্টমার ও রিওয়ার্ড লয়্যালটি' : 'Customer Onboarding & Rewards'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn'
                  ? 'রেজিস্টার্ড কাস্টমারদের লয়্যালটি ও রিওয়ার্ড স্ট্যাটাস'
                  : 'Registered buyer tiers & active reward points status'}
              </p>
            </div>
            <button
              onClick={() => onJumpTab?.('customers')}
              className="text-xs font-extrabold text-brand hover:underline cursor-pointer shrink-0"
            >
              {lang === 'bn' ? 'বিস্তারিত ›' : 'Review ›'}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <DonutRing
              segments={customerSplit}
              centerValue={customers.length}
              centerLabel={lang === 'bn' ? 'কাস্টমার' : 'BUYERS'}
            />
            <div className="flex-1 space-y-2.5 text-xs">
              {customerSplit.map((s, i) => {
                const pct = customers.length ? Math.round((s.value / customers.length) * 100) : 0;
                return (
                  <div key={i} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                      <span>{s.label}</span>
                    </span>
                    <span className="font-extrabold text-slate-900">
                      {s.value} <span className="text-slate-400 font-semibold">({pct}%)</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button
              onClick={() => onJumpTab?.('customers')}
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-brand-soft border border-slate-200/80 text-xs font-bold text-slate-800 flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-brand" />
                {lang === 'bn' ? 'রিওয়ার্ড গিফট' : 'Gift Points'}
              </span>
              <span className="text-brand font-extrabold">›</span>
            </button>
            <button
              onClick={() => onJumpTab?.('invoices')}
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 text-xs font-bold text-slate-800 flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                {lang === 'bn' ? 'ইনভয়েস বিল' : 'Invoices'}
              </span>
              <span className="text-emerald-600 font-extrabold">›</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== INVOICES & BILLING TABLE ==================== */
export function InvoicesTableView() {
  const { lang, t, orders } = useStore();
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  return (
    <div className="space-y-4">
      {selectedReceipt && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-start justify-center p-4 py-6 overflow-y-auto"
          onClick={() => setSelectedReceipt(null)}
        >
          <div onClick={(e) => e.stopPropagation()} className="space-y-3 max-w-[410px] w-full">
            <div className="no-print flex items-center justify-between gap-2">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'রসিদ প্রিন্ট করুন' : 'Print Receipt'}</span>
              </button>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="w-8 h-8 rounded-full bg-white text-slate-700 flex items-center justify-center shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <SalesReceiptCard
              order={selectedReceipt}
              lang={lang}
              brandName={t.brandName}
              phone={t.footer.phone}
              address={t.footer.address}
            />
          </div>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-950">
            {lang === 'bn' ? 'ইনভয়েস ও বিলিং তালিকা' : 'Invoices & Billing Ledger'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {lang === 'bn'
              ? 'প্রতিটি অর্ডারের স্বয়ংক্রিয় ইনভয়েস, পেমেন্ট মাধ্যম, রিওয়ার্ড ও স্ট্যাটাস'
              : 'Auto-generated invoices with payment channel, reward points & paid status'}
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-950 hover:bg-brand text-white text-xs font-bold cursor-pointer transition-colors"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'সব ইনভয়েস প্রিন্ট' : 'Print Report'}</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-3">Invoice #</th>
              <th className="py-3 px-3">{lang === 'bn' ? 'কাস্টমার' : 'Customer'}</th>
              <th className="py-3 px-3">{lang === 'bn' ? 'পেমেন্ট' : 'Payment'}</th>
              <th className="py-3 px-3">{lang === 'bn' ? 'রিওয়ার্ড / আইটেম' : 'Items'}</th>
              <th className="py-3 px-3 text-right">{lang === 'bn' ? 'টাকা' : 'Amount'}</th>
              <th className="py-3 px-3 text-center">{lang === 'bn' ? 'স্ট্যাটাস' : 'Status'}</th>
              <th className="py-3 px-3 text-right">{lang === 'bn' ? 'রসিদ' : 'Receipt'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {orders.map((order) => {
              const isPaid = order.paymentMethod !== 'cod' || order.statusIndex === 3;
              const invId = order.id.replace('AK-', 'INV-');
              return (
                <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3 font-mono font-extrabold text-slate-900 whitespace-nowrap">
                    {invId}
                  </td>
                  <td className="py-3 px-3">
                    <p className="font-bold text-slate-900">{order.customer.name}</p>
                    <p className="text-[11px] text-slate-400">
                      {order.customer.email || order.customer.phone}
                    </p>
                  </td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">
                      <Store className="w-3 h-3 text-slate-500" />
                      {order.paymentMethod}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="font-semibold text-slate-800">
                        {order.items.length} {lang === 'bn' ? 'আইটেম' : 'items'}
                      </span>
                      {order.earnedPoints > 0 && (
                        <span className="px-1.5 py-0.5 rounded bg-brand-soft text-brand text-[10px] font-extrabold uppercase">
                          +{order.earnedPoints} PTS
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-extrabold text-slate-950 whitespace-nowrap">
                    {formatCurrency(order.total, lang)}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold whitespace-nowrap ${
                        isPaid
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                          : 'bg-amber-50 text-amber-800 border border-amber-200/70'
                      }`}
                    >
                      {isPaid ? (lang === 'bn' ? 'পেইড' : 'Paid') : lang === 'bn' ? 'COD বাকি' : 'COD Due'}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right whitespace-nowrap">
                    <button
                      onClick={() => setSelectedReceipt(order)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-soft text-brand hover:bg-brand hover:text-white text-[11px] font-extrabold transition-colors cursor-pointer"
                    >
                      <Printer className="w-3 h-3" />
                      <span>{lang === 'bn' ? 'রসিদ' : 'Receipt'}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ==================== OPERATIONS: SUPPORT HELPDESK ==================== */
export function SupportHelpdeskView() {
  const { lang, supportTickets, toggleTicketStatus } = useStore();
  const [replies, setReplies] = useState({});

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 flex items-center gap-2">
          <LifeBuoy className="w-5 h-5 text-brand" />
          {lang === 'bn' ? 'সাপোর্ট হেল্পডেস্ক' : 'Support Helpdesk'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {lang === 'bn'
            ? 'কাস্টমারদের প্রশ্ন ও অভিযোগের দ্রুত উত্তর দিন এবং স্ট্যাটাস সমাধান করুন'
            : 'Respond to buyer inquiries and resolve open support tickets'}
        </p>
      </div>

      <div className="space-y-3">
        {supportTickets.map((tk) => (
          <div
            key={tk.id}
            className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-extrabold text-brand">{tk.id}</span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                    tk.status === 'resolved'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}
                >
                  {tk.status === 'resolved'
                    ? lang === 'bn'
                      ? 'সমাধান হয়েছে'
                      : 'Resolved'
                    : lang === 'bn'
                      ? 'ওপেন টিকিট'
                      : 'Open'}
                </span>
              </div>
              <span className="text-xs text-slate-500">
                {tk.customer} ({tk.email})
              </span>
            </div>

            <p className="text-sm font-bold text-slate-900">{tk.subject[lang]}</p>

            {tk.reply && (
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700">
                <span className="font-extrabold text-emerald-700">Admin Reply: </span>
                {tk.reply}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={replies[tk.id] || ''}
                onChange={(e) => setReplies({ ...replies, [tk.id]: e.target.value })}
                placeholder={lang === 'bn' ? 'রিপ্লাই লিখুন...' : 'Type quick reply...'}
                className="flex-1 min-w-[200px] px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-brand"
              />
              <button
                onClick={() => {
                  toggleTicketStatus(tk.id, replies[tk.id] || '');
                  setReplies({ ...replies, [tk.id]: '' });
                }}
                className="px-4 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer"
              >
                {tk.status === 'open'
                  ? lang === 'bn'
                    ? 'উত্তর দিন ও সমাধান করুন'
                    : 'Reply & Resolve'
                  : lang === 'bn'
                    ? 'পুনরায় ওপেন করুন'
                    : 'Re-open'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== OPERATIONS: LIVE ANNOUNCEMENTS ==================== */
export function AnnouncementsView() {
  const { lang, announcementConfig, setAnnouncementConfig, showToast } = useStore();

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-brand" />
          {lang === 'bn' ? 'লাইভ অ্যানাউন্সমেন্ট ব্যানার' : 'Live Storefront Announcements'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {lang === 'bn'
            ? 'এখানে যেকোনো অফার বা নোটিশ লিখলেই ওয়েবসাইটের একদম উপরে সাথে সাথে লাইভ দেখাবে!'
            : 'Edit or toggle the top promo banner shown live across your entire storefront.'}
        </p>
      </div>

      <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
        <span className="text-sm font-extrabold text-slate-900">
          {lang === 'bn' ? 'টপ অ্যানাউন্সমেন্ট বার চালু রাখুন' : 'Enable Top Announcement Bar'}
        </span>
        <input
          type="checkbox"
          checked={announcementConfig.enabled !== false}
          onChange={(e) => setAnnouncementConfig({ ...announcementConfig, enabled: e.target.checked })}
          className="w-5 h-5 accent-slate-900 cursor-pointer"
        />
      </label>

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            {lang === 'bn' ? 'অ্যানাউন্সমেন্ট টেক্সট (বাংলা)' : 'Announcement Text (Bangla)'}
          </label>
          <input
            type="text"
            value={announcementConfig.bn}
            onChange={(e) => setAnnouncementConfig({ ...announcementConfig, bn: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            {lang === 'bn' ? 'অ্যানাউন্সমেন্ট টেক্সট (English)' : 'Announcement Text (English)'}
          </label>
          <input
            type="text"
            value={announcementConfig.en}
            onChange={(e) => setAnnouncementConfig({ ...announcementConfig, en: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
          />
        </div>

        <button
          onClick={() => showToast(lang === 'bn' ? 'লাইভ অ্যানাউন্সমেন্ট আপডেট হয়েছে!' : 'Live announcement updated!')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>{lang === 'bn' ? 'লাইভ আপডেট হয়েছে ✓' : 'Saved Live ✓'}</span>
        </button>
      </div>
    </div>
  );
}

/* ==================== OPERATIONS: COUPONS & REWARDS MANAGER ==================== */
export function CouponsManagerView() {
  const { lang, dynamicPromos, addPromoCode, deletePromoCode } = useStore();
  const [couponForm, setCouponForm] = useState({
    code: '',
    type: 'percent',
    value: 10,
    minOrder: 1000,
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!couponForm.code.trim()) return;
    addPromoCode(couponForm);
    setCouponForm({ code: '', type: 'percent', value: 10, minOrder: 1000 });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 flex items-center gap-2">
          <Gift className="w-5 h-5 text-brand" />
          {lang === 'bn' ? 'কুপন কোড ও অ্যাফিলিয়েট ডিসকাউন্ট' : 'Coupons & Promo Codes Manager'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {lang === 'bn'
            ? 'নতুন প্রোমো কোড তৈরি করুন — কাস্টমাররা সাথে সাথে কার্টে ব্যবহার করে ছাড় পাবে!'
            : 'Create instant promo codes that work immediately in your live shopping cart.'}
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid sm:grid-cols-5 gap-3 items-end"
      >
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            {lang === 'bn' ? 'কুপন কোড *' : 'Code *'}
          </label>
          <input
            type="text"
            required
            value={couponForm.code}
            onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value })}
            placeholder="EID2027"
            className="w-full px-3 py-2 text-xs font-mono font-bold uppercase bg-white border border-slate-200 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            {lang === 'bn' ? 'ধরন' : 'Type'}
          </label>
          <select
            value={couponForm.type}
            onChange={(e) => setCouponForm({ ...couponForm, type: e.target.value })}
            className="w-full px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-xl"
          >
            <option value="percent">{lang === 'bn' ? 'শতাংশ (%)' : 'Percent (%)'}</option>
            <option value="flat">{lang === 'bn' ? 'নির্দিষ্ট টাকা (৳)' : 'Flat (৳)'}</option>
            <option value="freeship">{lang === 'bn' ? 'ফ্রি ডেলিভারি' : 'Free Shipping'}</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            {lang === 'bn' ? 'পরিমাণ' : 'Value'}
          </label>
          <input
            type="number"
            min={0}
            value={couponForm.value}
            onChange={(e) => setCouponForm({ ...couponForm, value: e.target.value })}
            disabled={couponForm.type === 'freeship'}
            className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl disabled:opacity-40"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            {lang === 'bn' ? 'সর্বনিম্ন অর্ডার (৳)' : 'Min Order (৳)'}
          </label>
          <input
            type="number"
            min={0}
            value={couponForm.minOrder}
            onChange={(e) => setCouponForm({ ...couponForm, minOrder: e.target.value })}
            className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
          />
        </div>
        <button
          type="submit"
          className="py-2.5 px-4 rounded-xl bg-brand hover:bg-brand-dark text-white text-xs font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{lang === 'bn' ? 'যোগ করুন' : 'Create'}</span>
        </button>
      </form>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {Object.entries(dynamicPromos).map(([code, rule]) => (
          <div
            key={code}
            className="velora-card p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-brand" />
                <span className="font-mono font-extrabold text-slate-950">{code}</span>
              </div>
              <p className="text-xs font-bold text-emerald-700 mt-1">{rule.label}</p>
              <p className="text-[11px] text-slate-400">
                {lang === 'bn'
                  ? `সর্বনিম্ন অর্ডার: ৳${rule.minOrder || 0}`
                  : `Min order: ৳${rule.minOrder || 0}`}
              </p>
            </div>
            <button
              onClick={() => deletePromoCode(code)}
              className="p-2 rounded-xl bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 cursor-pointer"
              title="Delete coupon"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== PAYMENT GATEWAYS HUB ==================== */
const INITIAL_GATEWAYS = [
  {
    id: 'sslcommerz',
    badge: 'SSL',
    badgeClass: 'bg-blue-50 text-blue-700',
    name: 'SSLCommerz Gateway',
    sub: 'Cards, bKash, Nagad & BD Net Banking',
    currencies: ['BDT', 'USD'],
    desc: "Bangladesh's #1 payment gateway supporting Visa, Mastercard, Amex, Rocket, bKash, Nagad, and 30+ bank channels.",
    enabled: false,
    mode: 'Sandbox',
    keys: { merchantId: '', apiKey: '', secretKey: '' },
    testMsg: '',
  },
  {
    id: 'eps',
    badge: 'EPS',
    badgeClass: 'bg-indigo-50 text-indigo-700',
    name: 'EPS Payment (Easy Payment System)',
    sub: 'Direct Bank Transfer, Cards & MFS',
    currencies: ['BDT'],
    desc: 'Accept direct BD bank account transfers, debit/credit cards, and MFS wallets with EPS HMAC-SHA512 signed APIs.',
    enabled: false,
    mode: 'Sandbox',
    keys: { merchantId: '', apiKey: '', secretKey: '' },
    testMsg: '',
  },
  {
    id: 'bkash',
    badge: 'bK',
    badgeClass: 'bg-pink-50 text-[#E2136E]',
    name: 'bKash Tokenized Checkout',
    sub: '1-Click Mobile Wallet PGW',
    currencies: ['BDT'],
    desc: 'Official bKash Merchant Tokenized Checkout API for instant wallet authorization, agreement, and refund settlement.',
    enabled: true,
    mode: 'Sandbox',
    keys: { merchantId: 'AKASH_BK_01', apiKey: 'bk_live_demo_8821', secretKey: 'bk_sec_2027' },
    testMsg: 'bKash (SANDBOX) token issued successfully.',
  },
  {
    id: 'nagad',
    badge: 'NG',
    badgeClass: 'bg-orange-50 text-[#FF5416]',
    name: 'Nagad Merchant API',
    sub: 'RSA-Signed Mobile Wallet Checkout',
    currencies: ['BDT'],
    desc: 'Direct Nagad e-commerce PGW integration using Merchant ID, PG Public Key, and Merchant Private Key.',
    enabled: false,
    mode: 'Sandbox',
    keys: { merchantId: '', apiKey: '', secretKey: '' },
    testMsg: '',
  },
  {
    id: 'aamarpay',
    badge: 'aP',
    badgeClass: 'bg-emerald-50 text-emerald-700',
    name: 'aamarPay Gateway',
    sub: 'BD Cards, MFS & Bank EMI',
    currencies: ['BDT', 'USD'],
    desc: 'Fast merchant onboarding payment aggregator supporting bKash, Nagad, Rocket, Visa/Mastercard, and EMI plans.',
    enabled: false,
    mode: 'Sandbox',
    keys: { merchantId: '', apiKey: '', secretKey: '' },
    testMsg: '',
  },
  {
    id: 'shurjopay',
    badge: 'SP',
    badgeClass: 'bg-sky-50 text-sky-700',
    name: 'ShurjoPay Gateway',
    sub: 'Unified BD Cards & Wallet PGW',
    currencies: ['BDT', 'USD'],
    desc: 'ShurjoPay v2 merchant gateway with automatic token issuance, transaction verification, and bank settlement.',
    enabled: true,
    mode: 'Sandbox',
    keys: { merchantId: 'sp_sandbox_akash', apiKey: 'sp_key_2027', secretKey: 'sp_secret_9041' },
    testMsg: 'ShurjoPay (SANDBOX) token issued successfully.',
  },
  {
    id: 'uddoktapay',
    badge: 'UP',
    badgeClass: 'bg-violet-50 text-violet-700',
    name: 'UddoktaPay',
    sub: 'Automated MFS & Self-Hosted API',
    currencies: ['BDT', 'USD'],
    desc: 'Zero-fee automated bKash, Nagad, Rocket & Upay verification using your UddoktaPay panel API Key and Base URL.',
    enabled: false,
    mode: 'Sandbox',
    keys: { merchantId: '', apiKey: '', secretKey: '' },
    testMsg: '',
  },
  {
    id: 'stripe',
    badge: 'ST',
    badgeClass: 'bg-purple-50 text-purple-700',
    name: 'Stripe Global Payments',
    sub: 'Global Cards, Apple Pay & Multi-Currency',
    currencies: ['USD', 'EUR', 'GBP', 'BDT'],
    desc: 'Accept international Visa, Mastercard, Amex, Google Pay, and Apple Pay with Stripe Checkout & Webhook verification.',
    enabled: false,
    mode: 'Sandbox',
    keys: { merchantId: '', apiKey: '', secretKey: '' },
    testMsg: '',
  },
  {
    id: 'manual',
    badge: 'BNK',
    badgeClass: 'bg-slate-100 text-slate-700',
    name: 'Manual Bank / MFS Transfer',
    sub: 'Offline Bank Deposit or Agent/Personal MFS',
    currencies: ['BDT', 'USD'],
    desc: 'Show customers your bank account or personal MFS number at checkout and verify transaction IDs manually.',
    enabled: true,
    mode: 'Live',
    keys: { merchantId: '01731-553022', apiKey: 'Akash Gadget House', secretKey: 'City Bank Dhaka' },
    testMsg: 'Manual MFS & Bank instructions active.',
  },
];

export function PaymentGatewaysView() {
  const { lang, showToast } = useStore();
  const [gateways, setGateways] = useState(() => {
    try {
      const saved = localStorage.getItem('akash_gh_2027_gateways_v1');
      return saved ? JSON.parse(saved) : INITIAL_GATEWAYS;
    } catch {
      return INITIAL_GATEWAYS;
    }
  });
  const [editingGw, setEditingGw] = useState(null);

  const persist = (next) => {
    setGateways(next);
    try {
      localStorage.setItem('akash_gh_2027_gateways_v1', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const toggleGateway = (id) => {
    const next = gateways.map((g) => (g.id === id ? { ...g, enabled: !g.enabled } : g));
    persist(next);
    showToast(lang === 'bn' ? 'পেমেন্ট গেটওয়ে স্ট্যাটাস আপডেট হয়েছে' : 'Gateway status updated', 'info');
  };

  const testGateway = (id) => {
    const next = gateways.map((g) =>
      g.id === id
        ? {
            ...g,
            testMsg: `${g.name.split(' ')[0]} (${g.mode.toUpperCase()}) token issued successfully.`,
          }
        : g
    );
    persist(next);
    showToast(lang === 'bn' ? 'গেটওয়ে API কানেকশন টেস্ট সফল!' : 'Gateway API test succeeded!');
  };

  const handleSaveKeys = (e) => {
    e.preventDefault();
    if (!editingGw) return;
    const next = gateways.map((g) =>
      g.id === editingGw.id
        ? {
            ...editingGw,
            enabled: true,
            testMsg: `${editingGw.name.split(' ')[0]} (${editingGw.mode.toUpperCase()}) keys saved & verified.`,
          }
        : g
    );
    persist(next);
    setEditingGw(null);
    showToast(lang === 'bn' ? 'পেমেন্ট API কী সেভ ও চালু হয়েছে!' : 'Gateway API keys saved & activated!');
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-brand" />
          {lang === 'bn' ? 'পেমেন্ট গেটওয়ে ও API ইন্টিগ্রেশন' : 'Payment Gateways & API Hub'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {lang === 'bn'
            ? 'বাংলাদেশ ও আন্তর্জাতিক ৯টি পেমেন্ট গেটওয়ে (SSLCommerz, bKash, Nagad, ShurjoPay, UddoktaPay, Stripe) সহজেই কনফিগার ও টেস্ট করুন'
            : 'Configure, test & activate 9 Bangladesh & global payment gateways in 1 click'}
        </p>
      </div>

      {editingGw && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingGw(null)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveKeys}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-fade-in-up"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className={`w-9 h-9 rounded-xl font-extrabold text-xs flex items-center justify-center ${editingGw.badgeClass}`}>
                  {editingGw.badge}
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-950">{editingGw.name}</h3>
                  <p className="text-[11px] text-slate-500">{editingGw.sub}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingGw(null)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 text-xs font-bold">
              {['Sandbox', 'Live'].map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setEditingGw({ ...editingGw, mode: m })}
                  className={`py-1.5 rounded-lg cursor-pointer ${
                    editingGw.mode === m ? 'bg-brand text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {m} Mode
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Merchant / Store ID</label>
                <input
                  type="text"
                  required
                  value={editingGw.keys.merchantId}
                  onChange={(e) =>
                    setEditingGw({
                      ...editingGw,
                      keys: { ...editingGw.keys, merchantId: e.target.value },
                    })
                  }
                  placeholder="akash_store_2027"
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">API Key / Public Key</label>
                <input
                  type="text"
                  required
                  value={editingGw.keys.apiKey}
                  onChange={(e) =>
                    setEditingGw({
                      ...editingGw,
                      keys: { ...editingGw.keys, apiKey: e.target.value },
                    })
                  }
                  placeholder="pk_sandbox_xxxxxxxx"
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Secret Key / Password</label>
                <input
                  type="password"
                  value={editingGw.keys.secretKey}
                  onChange={(e) =>
                    setEditingGw({
                      ...editingGw,
                      keys: { ...editingGw.keys, secretKey: e.target.value },
                    })
                  }
                  placeholder="••••••••••••"
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              <span>{lang === 'bn' ? 'API কী সেভ ও চালু করুন' : 'Save & Activate Gateway'}</span>
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {gateways.map((gw) => {
          const savedKeysCount = Object.values(gw.keys || {}).filter((v) => String(v).trim()).length;
          const isConfigured = savedKeysCount > 0;
          return (
            <div
              key={gw.id}
              className={`velora-card bg-white rounded-2xl border p-4.5 flex flex-col justify-between gap-3.5 ${
                gw.enabled ? 'border-emerald-300/90 shadow-sm' : 'border-slate-200/90'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl font-extrabold text-xs flex items-center justify-center shrink-0 ${gw.badgeClass}`}
                    >
                      {gw.badge}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold text-slate-950 truncate">{gw.name}</h3>
                      <p className="text-[11px] text-slate-500 truncate">{gw.sub}</p>
                    </div>
                  </div>

                  {isConfigured && (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={gw.enabled}
                      onClick={() => toggleGateway(gw.id)}
                      className={`relative w-10 h-5.5 rounded-full transition-colors shrink-0 cursor-pointer ${
                        gw.enabled ? 'bg-emerald-600' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform ${
                          gw.enabled ? 'translate-x-4.5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold">
                  {gw.enabled && isConfigured ? (
                    <>
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                        Active · {gw.mode}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700">
                        {savedKeysCount} keys saved
                      </span>
                    </>
                  ) : (
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500">
                      Not Configured
                    </span>
                  )}
                  {gw.currencies.map((cur) => (
                    <span
                      key={cur}
                      className="px-1.5 py-0.5 rounded border border-slate-200 text-slate-500 bg-white"
                    >
                      {cur}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{gw.desc}</p>

                {gw.enabled && gw.testMsg && (
                  <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-[11px] font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{gw.testMsg}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-400 inline-flex items-center gap-1">
                  API Docs <ExternalLink className="w-3 h-3" />
                </span>

                {gw.enabled && isConfigured ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => testGateway(gw.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-extrabold cursor-pointer"
                    >
                      <Zap className="w-3 h-3" />
                      <span>Test</span>
                    </button>
                    <button
                      onClick={() => setEditingGw(gw)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-[11px] font-extrabold cursor-pointer"
                    >
                      <Settings className="w-3 h-3" />
                      <span>Configure Keys</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setEditingGw(gw)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer active:scale-95 transition-all"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Configure API</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
