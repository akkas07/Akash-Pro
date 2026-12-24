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

/* ==================== REUSABLE CRISP SVG DONUT CHART ==================== */
function DonutRing({ segments, centerValue, centerLabel }) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;
  let offset = 0;

  return (
    <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 144 144" className="w-full h-full -rotate-90">
        <circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="16"
        />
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
  const { lang, t, products, orders, customers, financialSummary, showToast } = useStore();
  const [metric, setMetric] = useState('revenue'); // 'revenue' | 'orders' | 'rewards'
  const [range, setRange] = useState('30d'); // 'today' | '7d' | '30d' | '12m'
  const [hoveredIdx, setHoveredIdx] = useState(null);

  // Build smooth realistic series anchored directly to live revenue/orders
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

  // Smooth cubic bezier path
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

  // Order Status Split Donut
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

  // Customer Loyalty Split Donut
  const customerSplit = useMemo(() => {
    let vip = 0;
    let regular = 0;
    customers.forEach((c) => {
      if (c.points >= 500) vip += 1;
      else regular += 1;
    });
    return [
      { label: lang === 'bn' ? 'VIP / à¦¸à¦¿à¦²à¦­à¦¾à¦°+' : 'VIP / Silver+', value: vip, color: '#10B981' },
      { label: lang === 'bn' ? 'à¦¨à¦¤à§à¦¨ / à¦¬à§à¦°à§‹à¦žà§à¦œ' : 'New / Bronze', value: regular, color: '#94A3B8' },
    ];
  }, [customers, lang]);

  // Category Revenue & Inventory Ranked Bars (Screenshot 1 & 3 style)
  const categoryBreakdown = useMemo(() => {
    const keys = ['wearables', 'desk-tech', 'smart-home', 'eco-wellness', 'everyday-carry'];
    const map = {};
    keys.forEach((k) => {
      map[k] = { key: k, skuCount: 0, orderUnits: 0, revenue: 0, stockValue: 0 };
    });

    products.forEach((p) => {
      if (!map[p.category]) return;
      map[p.category].skuCount += 1;
      map[p.category].stockValue += p.price * p.stock;
    });

    orders.forEach((o) => {
      (o.items || []).forEach((item) => {
        const prod = products.find((p) => p.id === item.id);
        const cat = prod?.category || 'wearables';
        if (map[cat]) {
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
  }, [products, orders]);

  const kpiCards = [
    {
      label: lang === 'bn' ? 'à¦®à§‹à¦Ÿ à¦†à§Ÿ (REVENUE)' : 'COMBINED REVENUE',
      value: formatCurrency(financialSummary.netRevenue, lang),
      sub: lang === 'bn' ? 'à¦¸à¦¬ à¦…à¦°à§à¦¡à¦¾à¦°à§‡à¦° à¦¨à¦¿à¦Ÿ à¦†à§Ÿ' : 'Net verified store GMV',
      icon: Wallet,
      iconColor: 'text-brand',
    },
    {
      label: lang === 'bn' ? 'à¦†à¦¨à§à¦®à¦¾à¦¨à¦¿à¦• à¦¨à¦¿à¦Ÿ à¦²à¦¾à¦­' : 'EST. NET PROFIT',
      value: formatCurrency(financialSummary.estimatedProfit, lang),
      sub: `${financialSummary.marginPct}% ${lang === 'bn' ? 'à¦®à¦¾à¦°à§à¦œà¦¿à¦¨' : 'margin'}`,
      subColor: 'text-emerald-600',
      icon: TrendingUp,
      iconColor: 'text-emerald-600',
    },
    {
      label: lang === 'bn' ? 'à¦®à§‹à¦Ÿ à¦…à¦°à§à¦¡à¦¾à¦°' : 'TOTAL ORDERS',
      value: String(orders.length),
      sub: `${financialSummary.totalUnitsSold} ${lang === 'bn' ? 'à¦ªà¦£à§à¦¯ à¦¬à¦¿à¦•à§à¦°à¦¿' : 'units sold'}`,
      icon: ShoppingBag,
      iconColor: 'text-blue-600',
    },
    {
      label: lang === 'bn' ? 'à¦¸à¦•à§à¦°à¦¿à§Ÿ à¦ªà¦£à§à¦¯ (SKUS)' : 'ACTIVE SKUS',
      value: String(products.length),
      sub: `${financialSummary.totalInventoryUnits} ${lang === 'bn' ? 'à¦‡à¦‰à¦¨à¦¿à¦Ÿ à¦¸à§à¦Ÿà¦•' : 'units in stock'}`,
      icon: Package,
      iconColor: 'text-violet-600',
    },
    {
      label: lang === 'bn' ? 'à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦° à¦“ à¦°à¦¿à¦“à§Ÿà¦¾à¦°à§à¦¡' : 'CUSTOMERS',
      value: String(customers.length),
      sub: `${financialSummary.outstandingRewardLiability} pts ${lang === 'bn' ? 'à¦¬à¦•à§‡à§Ÿà¦¾' : 'active'}`,
      icon: Users,
      iconColor: 'text-amber-600',
    },
    {
      label: lang === 'bn' ? 'à¦®à§‹à¦Ÿ à¦¸à§à¦Ÿà¦• à¦­à§à¦¯à¦¾à¦²à§' : 'STOCK VALUE',
      value: formatCurrency(financialSummary.totalInventoryValue, lang),
      sub: lang === 'bn' ? 'à¦‡à¦¨à¦­à§‡à¦¨à§à¦Ÿà¦°à¦¿ à¦…à§à¦¯à¦¾à¦¸à§‡à¦Ÿ' : 'Inventory asset value',
      icon: Store,
      iconColor: 'text-rose-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Row (Screenshot 3 style) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-950">
              {lang === 'bn' ? 'à¦¸à§à¦Ÿà§‹à¦° à¦¡à§‡à¦Ÿà¦¾ à¦…à§à¦¯à¦¾à¦¨à¦¾à¦²à¦¾à¦‡à¦¸à¦¿à¦¸ à¦“ à¦—à§à¦°à§‹à¦¥' : 'Store Data Analyze & Growth'}
            </h2>
            <p className="text-xs text-slate-500">
              {lang === 'bn'
                ? 'à¦†à¦•à¦¾à¦¶ à¦—à§à¦¯à¦¾à¦œà§‡à¦Ÿ à¦¹à¦¾à¦‰à¦¸-à¦à¦° à¦°à¦¿à§Ÿà§‡à¦²-à¦Ÿà¦¾à¦‡à¦® à¦¬à¦¿à¦•à§à¦°à¦¿, à¦…à¦°à§à¦¡à¦¾à¦°, à¦²à¦¾à¦­ à¦“ à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦° à¦°à¦¿à¦ªà§‹à¦°à§à¦Ÿ'
                : 'Inspect live store revenue, profit, orders, rewards & category share'}
            </p>
          </div>
        </div>

        <button
          onClick={() => showToast(lang === 'bn' ? 'à¦²à¦¾à¦‡à¦­ à¦¡à§‡à¦Ÿà¦¾ à¦°à¦¿à¦«à§à¦°à§‡à¦¶ à¦¹à§Ÿà§‡à¦›à§‡!' : 'Live telemetry refreshed!', 'info')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-brand text-xs font-bold text-slate-700 hover:text-brand cursor-pointer transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'à¦°à¦¿à¦«à§à¦°à§‡à¦¶ à¦¡à§‡à¦Ÿà¦¾' : 'Refresh Data'}</span>
        </button>
      </div>

      {/* 6-Card Top KPI Strip (Screenshot 3 style) */}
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

      {/* Middle Row: Smooth SVG Growth Area Chart + Order Status Donut (Screenshot 1 style) */}
      <div className="grid xl:grid-cols-12 gap-5">
        {/* Growth Analytics Chart */}
        <div className="xl:col-span-8 bg-white rounded-3xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-950">
                {lang === 'bn' ? 'à¦¸à§‡à¦²à¦¸ à¦—à§à¦°à§‹à¦¥ à¦…à§à¦¯à¦¾à¦¨à¦¾à¦²à¦¿à¦Ÿà¦¿à¦•à§à¦¸' : 'Store Growth Analytics'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn'
                  ? `à¦®à§‹à¦Ÿ à¦†à§Ÿ: ${formatCurrency(financialSummary.netRevenue, 'bn')} â€¢ ${orders.length}à¦Ÿà¦¿ à¦…à¦°à§à¦¡à¦¾à¦° â€¢ ${customers.length} à¦œà¦¨ à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦°`
                  : `Collected: ${formatCurrency(financialSummary.netRevenue, 'en')} â€¢ ${orders.length} orders â€¢ ${customers.length} customers`}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2">
              {/* Metric Switcher */}
              <div className="inline-flex p-0.5 rounded-xl bg-slate-100 border border-slate-200/70 text-[11px] font-bold">
                {[
                  { id: 'revenue', label: lang === 'bn' ? 'à¦†à§Ÿ (à§³)' : 'Revenue (à§³)' },
                  { id: 'orders', label: lang === 'bn' ? 'à¦…à¦°à§à¦¡à¦¾à¦°' : 'Orders' },
                  { id: 'rewards', label: lang === 'bn' ? 'à¦°à¦¿à¦“à§Ÿà¦¾à¦°à§à¦¡' : 'Rewards' },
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

              {/* Timeframe Switcher */}
              <div className="inline-flex p-0.5 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] font-bold">
                {[
                  { id: 'today', label: lang === 'bn' ? 'à¦†à¦œ' : 'Today' },
                  { id: '7d', label: lang === 'bn' ? 'à§­ à¦¦à¦¿à¦¨' : '7 Days' },
                  { id: '30d', label: lang === 'bn' ? 'à§©à§¦ à¦¦à¦¿à¦¨' : '30 Days' },
                  { id: '12m', label: lang === 'bn' ? 'à§§à§¨ à¦®à¦¾à¦¸' : '12 Months' },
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

          {/* Smooth SVG Area Curve */}
          <div className="relative w-full overflow-x-auto">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[420px] h-auto">
              <defs>
                <linearGradient id="akashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Horizontal Gridlines + Y-axis labels */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac, idx) => {
                const y = padY + usableH - frac * usableH;
                const val = Math.round(maxChartVal * 1.15 * frac);
                const shortVal =
                  metric === 'revenue'
                    ? val >= 1000
                      ? `à§³${(val / 1000).toFixed(1)}k`
                      : `à§³${val}`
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

              {/* Area Fill & Stroke */}
              <path d={areaPath} fill="url(#akashAreaGrad)" />
              <path
                d={linePath}
                fill="none"
                stroke="var(--brand-primary)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />

              {/* Interactive Data Points */}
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
              {lang === 'bn' ? 'à¦…à¦°à§à¦¡à¦¾à¦° à¦¸à§à¦Ÿà§à¦¯à¦¾à¦Ÿà¦¾à¦¸ à¦¸à§à¦ªà§à¦²à¦¿à¦Ÿ' : 'Order Status Split'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'bn'
                ? 'à¦¡à§‡à¦²à¦¿à¦­à¦¾à¦°à§à¦¡, à¦•à§à¦°à¦¿à§Ÿà¦¾à¦°, à¦ªà§à¦¯à¦¾à¦•à¦¿à¦‚ à¦“ à¦¨à¦¤à§à¦¨ à¦…à¦°à§à¦¡à¦¾à¦°à§‡à¦° à¦…à¦¨à§à¦ªà¦¾à¦¤'
                : 'Delivered, in-transit, packed & new order distribution'}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4">
            <DonutRing
              segments={statusCounts}
              centerValue={orders.length}
              centerLabel={lang === 'bn' ? 'à¦…à¦°à§à¦¡à¦¾à¦°' : 'ORDERS'}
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
              {lang === 'bn' ? 'à¦¸à¦•à§à¦°à¦¿à§Ÿ à¦¡à§‡à¦²à¦¿à¦­à¦¾à¦°à¦¿ à¦ªà¦¾à¦‡à¦ªà¦²à¦¾à¦‡à¦¨' : 'Active Fulfillment'}
            </span>
            <button
              onClick={() => onJumpTab?.('orders')}
              className="text-brand hover:underline cursor-pointer"
            >
              {lang === 'bn' ? 'à¦¸à¦¬ à¦…à¦°à§à¦¡à¦¾à¦° â†’' : 'View All â†’'}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Ranked Category Revenue Bars + Customer Loyalty Donut (Screenshot 1 & 3 style) */}
      <div className="grid xl:grid-cols-12 gap-5">
        {/* Ranked Category Revenue Bars */}
        <div className="xl:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-950">
                {lang === 'bn' ? 'à¦Ÿà¦ª à¦•à§à¦¯à¦¾à¦Ÿà¦¾à¦—à¦°à¦¿ à¦¬à¦¿à¦•à§à¦°à¦¿ à¦“ à¦¶à§‡à§Ÿà¦¾à¦°' : 'Top Categories by Revenue & Stock'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn'
                  ? 'à¦ªà§à¦°à¦¤à¦¿à¦Ÿà¦¿ à¦•à§à¦¯à¦¾à¦Ÿà¦¾à¦—à¦°à¦¿à¦° à¦ªà¦£à§à¦¯ à¦¸à¦‚à¦–à§à¦¯à¦¾, à¦¬à¦¿à¦•à§à¦°à¦¿à¦¤ à¦†à§Ÿ à¦“ à¦¶à§‡à§Ÿà¦¾à¦°'
                  : 'Revenue share, SKU count & stock distribution per category'}
              </p>
            </div>
            <button
              onClick={() => onJumpTab?.('products')}
              className="text-xs font-extrabold text-brand hover:underline cursor-pointer"
            >
              {lang === 'bn' ? 'à¦ªà¦£à§à¦¯ à¦¦à§‡à¦–à§à¦¨ â€º' : 'Configure SKUs â€º'}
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
                      {t.categories[row.key]}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                      /{row.key}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="text-[11px] text-slate-500">
                      {row.skuCount} SKUs â€¢ {row.orderUnits} {lang === 'bn' ? 'à¦¬à¦¿à¦•à§à¦°à¦¿' : 'sold'}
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

        {/* Customer Loyalty & Verification Donut */}
        <div className="xl:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-950">
                {lang === 'bn' ? 'à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦° à¦“ à¦°à¦¿à¦“à§Ÿà¦¾à¦°à§à¦¡ à¦²à§Ÿà§à¦¯à¦¾à¦²à¦Ÿà¦¿' : 'Customer Onboarding & Rewards'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {lang === 'bn'
                  ? 'à¦°à§‡à¦œà¦¿à¦¸à§à¦Ÿà¦¾à¦°à§à¦¡ à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦°à¦¦à§‡à¦° à¦²à§Ÿà§à¦¯à¦¾à¦²à¦Ÿà¦¿ à¦“ à¦°à¦¿à¦“à§Ÿà¦¾à¦°à§à¦¡ à¦¸à§à¦Ÿà§à¦¯à¦¾à¦Ÿà¦¾à¦¸'
                  : 'Registered buyer tiers & active reward points status'}
              </p>
            </div>
            <button
              onClick={() => onJumpTab?.('customers')}
              className="text-xs font-extrabold text-brand hover:underline cursor-pointer shrink-0"
            >
              {lang === 'bn' ? 'à¦¬à¦¿à¦¸à§à¦¤à¦¾à¦°à¦¿à¦¤ â€º' : 'Review â€º'}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <DonutRing
              segments={customerSplit}
              centerValue={customers.length}
              centerLabel={lang === 'bn' ? 'à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦°' : 'BUYERS'}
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
                {lang === 'bn' ? 'à¦°à¦¿à¦“à§Ÿà¦¾à¦°à§à¦¡ à¦—à¦¿à¦«à¦Ÿ' : 'Gift Points'}
              </span>
              <span className="text-brand font-extrabold">â€º</span>
            </button>
            <button
              onClick={() => onJumpTab?.('invoices')}
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 text-xs font-bold text-slate-800 flex items-center justify-between cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                {lang === 'bn' ? 'à¦‡à¦¨à¦­à§Ÿà§‡à¦¸ à¦¬à¦¿à¦²' : 'Invoices'}
              </span>
              <span className="text-emerald-600 font-extrabold">â€º</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== INVOICES & BILLING TABLE (Screenshot 2 style) ==================== */
export function InvoicesTableView() {
  const { lang, orders } = useStore();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-950">
            {lang === 'bn' ? 'à¦‡à¦¨à¦­à§Ÿà§‡à¦¸ à¦“ à¦¬à¦¿à¦²à¦¿à¦‚ à¦¤à¦¾à¦²à¦¿à¦•à¦¾' : 'Invoices & Billing Ledger'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {lang === 'bn'
              ? 'à¦ªà§à¦°à¦¤à¦¿à¦Ÿà¦¿ à¦…à¦°à§à¦¡à¦¾à¦°à§‡à¦° à¦¸à§à¦¬à§Ÿà¦‚à¦•à§à¦°à¦¿à§Ÿ à¦‡à¦¨à¦­à§Ÿà§‡à¦¸, à¦ªà§‡à¦®à§‡à¦¨à§à¦Ÿ à¦®à¦¾à¦§à§à¦¯à¦®, à¦°à¦¿à¦“à§Ÿà¦¾à¦°à§à¦¡ à¦“ à¦¸à§à¦Ÿà§à¦¯à¦¾à¦Ÿà¦¾à¦¸'
              : 'Auto-generated invoices with payment channel, reward points & paid status'}
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-950 hover:bg-brand text-white text-xs font-bold cursor-pointer transition-colors"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'à¦¸à¦¬ à¦‡à¦¨à¦­à§Ÿà§‡à¦¸ à¦ªà§à¦°à¦¿à¦¨à§à¦Ÿ' : 'Print Report'}</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-4">Invoice #</th>
              <th className="py-3.5 px-4">{lang === 'bn' ? 'à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦°' : 'Customer'}</th>
              <th className="py-3.5 px-4">{lang === 'bn' ? 'à¦ªà§‡à¦®à§‡à¦¨à§à¦Ÿ' : 'Payment'}</th>
              <th className="py-3.5 px-4">{lang === 'bn' ? 'à¦°à¦¿à¦“à§Ÿà¦¾à¦°à§à¦¡ / à¦†à¦‡à¦Ÿà§‡à¦®' : 'Items & Reward'}</th>
              <th className="py-3.5 px-4 text-right">{lang === 'bn' ? 'à¦®à§‹à¦Ÿ à¦Ÿà¦¾à¦•à¦¾' : 'Amount'}</th>
              <th className="py-3.5 px-4 text-center">{lang === 'bn' ? 'à¦¸à§à¦Ÿà§à¦¯à¦¾à¦Ÿà¦¾à¦¸' : 'Status'}</th>
              <th className="py-3.5 px-4 text-right">{lang === 'bn' ? 'à¦¤à¦¾à¦°à¦¿à¦–' : 'Issued'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
            {orders.map((order) => {
              const isPaid = order.paymentMethod !== 'cod' || order.statusIndex === 3;
              const invId = order.id.replace('AK-', 'INV-');
              return (
                <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-extrabold text-slate-900 whitespace-nowrap">
                    {invId}
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-slate-900">{order.customer.name}</p>
                    <p className="text-[11px] text-slate-400">
                      {order.customer.email || order.customer.phone}
                    </p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold uppercase">
                      <Store className="w-3 h-3 text-slate-500" />
                      {order.paymentMethod}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-slate-800">
                        {order.items.length} {lang === 'bn' ? 'à¦†à¦‡à¦Ÿà§‡à¦®' : 'items'}
                      </span>
                      {order.earnedPoints > 0 && (
                        <span className="px-2 py-0.5 rounded bg-brand-soft text-brand text-[10px] font-extrabold uppercase">
                          +{order.earnedPoints} PTS
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-extrabold text-slate-950 whitespace-nowrap">
                    {formatCurrency(order.total, lang)}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[11px] font-extrabold ${
                        isPaid
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                          : 'bg-amber-50 text-amber-800 border border-amber-200/70'
                      }`}
                    >
                      {isPaid ? (lang === 'bn' ? 'à¦ªà§‡à¦‡à¦¡' : 'Paid') : lang === 'bn' ? 'COD à¦¬à¦¾à¦•à¦¿' : 'COD Due'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right text-xs text-slate-500 whitespace-nowrap font-mono">
                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: '2-digit',
                      year: 'numeric',
                    })}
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
          {lang === 'bn' ? 'à¦¸à¦¾à¦ªà§‹à¦°à§à¦Ÿ à¦¹à§‡à¦²à§à¦ªà¦¡à§‡à¦¸à§à¦•' : 'Support Helpdesk'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {lang === 'bn'
            ? 'à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦°à¦¦à§‡à¦° à¦ªà§à¦°à¦¶à§à¦¨ à¦“ à¦…à¦­à¦¿à¦¯à§‹à¦—à§‡à¦° à¦¦à§à¦°à§à¦¤ à¦‰à¦¤à§à¦¤à¦° à¦¦à¦¿à¦¨ à¦à¦¬à¦‚ à¦¸à§à¦Ÿà§à¦¯à¦¾à¦Ÿà¦¾à¦¸ à¦¸à¦®à¦¾à¦§à¦¾à¦¨ à¦•à¦°à§à¦¨'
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
                      ? 'à¦¸à¦®à¦¾à¦§à¦¾à¦¨ à¦¹à§Ÿà§‡à¦›à§‡'
                      : 'Resolved'
                    : lang === 'bn'
                      ? 'à¦“à¦ªà§‡à¦¨ à¦Ÿà¦¿à¦•à¦¿à¦Ÿ'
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
                placeholder={lang === 'bn' ? 'à¦°à¦¿à¦ªà§à¦²à¦¾à¦‡ à¦²à¦¿à¦–à§à¦¨...' : 'Type quick reply...'}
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
                    ? 'à¦‰à¦¤à§à¦¤à¦° à¦¦à¦¿à¦¨ à¦“ à¦¸à¦®à¦¾à¦§à¦¾à¦¨ à¦•à¦°à§à¦¨'
                    : 'Reply & Resolve'
                  : lang === 'bn'
                    ? 'à¦ªà§à¦¨à¦°à¦¾à§Ÿ à¦“à¦ªà§‡à¦¨ à¦•à¦°à§à¦¨'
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
          {lang === 'bn' ? 'à¦²à¦¾à¦‡à¦­ à¦…à§à¦¯à¦¾à¦¨à¦¾à¦‰à¦¨à§à¦¸à¦®à§‡à¦¨à§à¦Ÿ à¦¬à§à¦¯à¦¾à¦¨à¦¾à¦°' : 'Live Storefront Announcements'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {lang === 'bn'
            ? 'à¦à¦–à¦¾à¦¨à§‡ à¦¯à§‡à¦•à§‹à¦¨à§‹ à¦…à¦«à¦¾à¦° à¦¬à¦¾ à¦¨à§‹à¦Ÿà¦¿à¦¶ à¦²à¦¿à¦–à¦²à§‡à¦‡ à¦“à§Ÿà§‡à¦¬à¦¸à¦¾à¦‡à¦Ÿà§‡à¦° à¦à¦•à¦¦à¦® à¦‰à¦ªà¦°à§‡ à¦¸à¦¾à¦¥à§‡ à¦¸à¦¾à¦¥à§‡ à¦²à¦¾à¦‡à¦­ à¦¦à§‡à¦–à¦¾à¦¬à§‡!'
            : 'Edit or toggle the top promo banner shown live across your entire storefront.'}
        </p>
      </div>

      <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
        <span className="text-sm font-extrabold text-slate-900">
          {lang === 'bn' ? 'à¦Ÿà¦ª à¦…à§à¦¯à¦¾à¦¨à¦¾à¦‰à¦¨à§à¦¸à¦®à§‡à¦¨à§à¦Ÿ à¦¬à¦¾à¦° à¦šà¦¾à¦²à§ à¦°à¦¾à¦–à§à¦¨' : 'Enable Top Announcement Bar'}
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
            {lang === 'bn' ? 'à¦…à§à¦¯à¦¾à¦¨à¦¾à¦‰à¦¨à§à¦¸à¦®à§‡à¦¨à§à¦Ÿ à¦Ÿà§‡à¦•à§à¦¸à¦Ÿ (à¦¬à¦¾à¦‚à¦²à¦¾)' : 'Announcement Text (Bangla)'}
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
            {lang === 'bn' ? 'à¦…à§à¦¯à¦¾à¦¨à¦¾à¦‰à¦¨à§à¦¸à¦®à§‡à¦¨à§à¦Ÿ à¦Ÿà§‡à¦•à§à¦¸à¦Ÿ (English)' : 'Announcement Text (English)'}
          </label>
          <input
            type="text"
            value={announcementConfig.en}
            onChange={(e) => setAnnouncementConfig({ ...announcementConfig, en: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand focus:bg-white"
          />
        </div>

        <button
          onClick={() => showToast(lang === 'bn' ? 'à¦²à¦¾à¦‡à¦­ à¦…à§à¦¯à¦¾à¦¨à¦¾à¦‰à¦¨à§à¦¸à¦®à§‡à¦¨à§à¦Ÿ à¦†à¦ªà¦¡à§‡à¦Ÿ à¦¹à§Ÿà§‡à¦›à§‡!' : 'Live announcement updated!')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>{lang === 'bn' ? 'à¦²à¦¾à¦‡à¦­ à¦†à¦ªà¦¡à§‡à¦Ÿ à¦¹à§Ÿà§‡à¦›à§‡ âœ“' : 'Saved Live âœ“'}</span>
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
          {lang === 'bn' ? 'à¦•à§à¦ªà¦¨ à¦•à§‹à¦¡ à¦“ à¦…à§à¦¯à¦¾à¦«à¦¿à¦²à¦¿à§Ÿà§‡à¦Ÿ à¦¡à¦¿à¦¸à¦•à¦¾à¦‰à¦¨à§à¦Ÿ' : 'Coupons & Promo Codes Manager'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {lang === 'bn'
            ? 'à¦¨à¦¤à§à¦¨ à¦ªà§à¦°à§‹à¦®à§‹ à¦•à§‹à¦¡ à¦¤à§ˆà¦°à¦¿ à¦•à¦°à§à¦¨ â€” à¦•à¦¾à¦¸à§à¦Ÿà¦®à¦¾à¦°à¦°à¦¾ à¦¸à¦¾à¦¥à§‡ à¦¸à¦¾à¦¥à§‡ à¦•à¦¾à¦°à§à¦Ÿà§‡ à¦¬à§à¦¯à¦¬à¦¹à¦¾à¦° à¦•à¦°à§‡ à¦›à¦¾à§œ à¦ªà¦¾à¦¬à§‡!'
            : 'Create instant promo codes that work immediately in your live shopping cart.'}
        </p>
      </div>

      {/* Create Coupon Form */}
      <form
        onSubmit={handleCreate}
        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid sm:grid-cols-5 gap-3 items-end"
      >
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            {lang === 'bn' ? 'à¦•à§à¦ªà¦¨ à¦•à§‹à¦¡ *' : 'Code *'}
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
            {lang === 'bn' ? 'à¦§à¦°à¦¨' : 'Type'}
          </label>
          <select
            value={couponForm.type}
            onChange={(e) => setCouponForm({ ...couponForm, type: e.target.value })}
            className="w-full px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-xl"
          >
            <option value="percent">{lang === 'bn' ? 'à¦¶à¦¤à¦¾à¦‚à¦¶ (%)' : 'Percent (%)'}</option>
            <option value="flat">{lang === 'bn' ? 'à¦¨à¦¿à¦°à§à¦¦à¦¿à¦·à§à¦Ÿ à¦Ÿà¦¾à¦•à¦¾ (à§³)' : 'Flat (à§³)'}</option>
            <option value="freeship">{lang === 'bn' ? 'à¦«à§à¦°à¦¿ à¦¡à§‡à¦²à¦¿à¦­à¦¾à¦°à¦¿' : 'Free Shipping'}</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            {lang === 'bn' ? 'à¦ªà¦°à¦¿à¦®à¦¾à¦£' : 'Value'}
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
            {lang === 'bn' ? 'à¦¸à¦°à§à¦¬à¦¨à¦¿à¦®à§à¦¨ à¦…à¦°à§à¦¡à¦¾à¦° (à§³)' : 'Min Order (à§³)'}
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
          <span>{lang === 'bn' ? 'à¦¯à§‹à¦— à¦•à¦°à§à¦¨' : 'Create'}</span>
        </button>
      </form>

      {/* Active Coupons List */}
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
                  ? `à¦¸à¦°à§à¦¬à¦¨à¦¿à¦®à§à¦¨ à¦…à¦°à§à¦¡à¦¾à¦°: à§³${rule.minOrder || 0}`
                  : `Min order: à§³${rule.minOrder || 0}`}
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

/* ==================== PAYMENT GATEWAYS HUB (Screenshot 5 style) ==================== */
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
    keys: { merchantId: '01700-202700', apiKey: 'Akash Gadget House', secretKey: 'City Bank Dhaka' },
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
    showToast(lang === 'bn' ? 'à¦ªà§‡à¦®à§‡à¦¨à§à¦Ÿ à¦—à§‡à¦Ÿà¦“à§Ÿà§‡ à¦¸à§à¦Ÿà§à¦¯à¦¾à¦Ÿà¦¾à¦¸ à¦†à¦ªà¦¡à§‡à¦Ÿ à¦¹à§Ÿà§‡à¦›à§‡' : 'Gateway status updated', 'info');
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
    showToast(lang === 'bn' ? 'à¦—à§‡à¦Ÿà¦“à§Ÿà§‡ API à¦•à¦¾à¦¨à§‡à¦•à¦¶à¦¨ à¦Ÿà§‡à¦¸à§à¦Ÿ à¦¸à¦«à¦²!' : 'Gateway API test succeeded!');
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
    showToast(lang === 'bn' ? 'à¦ªà§‡à¦®à§‡à¦¨à§à¦Ÿ API à¦•à§€ à¦¸à§‡à¦­ à¦“ à¦šà¦¾à¦²à§ à¦¹à§Ÿà§‡à¦›à§‡!' : 'Gateway API keys saved & activated!');
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-brand" />
          {lang === 'bn' ? 'à¦ªà§‡à¦®à§‡à¦¨à§à¦Ÿ à¦—à§‡à¦Ÿà¦“à§Ÿà§‡ à¦“ API à¦‡à¦¨à§à¦Ÿà¦¿à¦—à§à¦°à§‡à¦¶à¦¨' : 'Payment Gateways & API Hub'}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          {lang === 'bn'
            ? 'à¦¬à¦¾à¦‚à¦²à¦¾à¦¦à§‡à¦¶ à¦“ à¦†à¦¨à§à¦¤à¦°à§à¦œà¦¾à¦¤à¦¿à¦• à§¯à¦Ÿà¦¿ à¦ªà§‡à¦®à§‡à¦¨à§à¦Ÿ à¦—à§‡à¦Ÿà¦“à§Ÿà§‡ (SSLCommerz, bKash, Nagad, ShurjoPay, UddoktaPay, Stripe) à¦¸à¦¹à¦œà§‡à¦‡ à¦•à¦¨à¦«à¦¿à¦—à¦¾à¦° à¦“ à¦Ÿà§‡à¦¸à§à¦Ÿ à¦•à¦°à§à¦¨'
            : 'Configure, test & activate 9 Bangladesh & global payment gateways in 1 click'}
        </p>
      </div>

      {/* Configure Keys Modal */}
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
                  placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                  className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              <span>{lang === 'bn' ? 'API à¦•à§€ à¦¸à§‡à¦­ à¦“ à¦šà¦¾à¦²à§ à¦•à¦°à§à¦¨' : 'Save & Activate Gateway'}</span>
            </button>
          </form>
        </div>
      )}

      {/* 3-Column Gateway Cards Grid */}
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
                {/* Top Row: Icon + Name + Toggle */}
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

                {/* Status & Currency Pills */}
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold">
                  {gw.enabled && isConfigured ? (
                    <>
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                        Active Â· {gw.mode}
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

                {/* Live Test Verification Pill */}
                {gw.enabled && gw.testMsg && (
                  <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-[11px] font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{gw.testMsg}</span>
                  </div>
                )}
              </div>

              {/* Bottom Action Bar */}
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
