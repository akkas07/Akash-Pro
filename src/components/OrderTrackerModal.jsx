import React, { useEffect, useState } from 'react';
import { Check, Package, PackageSearch, RefreshCw, Search, Truck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';

export default function OrderTrackerModal() {
  const {
    lang,
    t,
    orders,
    isTrackerOpen,
    setIsTrackerOpen,
    trackerOrderId,
    advanceOrderStatus,
  } = useStore();

  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState('');

  useEffect(() => {
    if (isTrackerOpen) {
      const target = trackerOrderId || orders[0]?.id || '';
      setQuery(target);
      setSelectedId(target);
    }
  }, [isTrackerOpen, trackerOrderId, orders]);

  if (!isTrackerOpen) return null;

  const activeOrder = orders.find(
    (o) => o.id.toLowerCase() === selectedId.trim().toLowerCase()
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setSelectedId(query.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto"
      onClick={() => setIsTrackerOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[92dvh] overflow-y-auto shadow-2xl border border-orange-100 animate-fade-in-up"
      >
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-orange-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <PackageSearch className="w-5 h-5 text-[#FF5416]" />
            <div>
              <h2 className="text-lg font-extrabold text-slate-950">{t.tracker.title}</h2>
              <p className="text-xs text-slate-500">{t.tracker.subtitle}</p>
            </div>
          </div>
          <button
            onClick={() => setIsTrackerOpen(false)}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#FFF2EC] hover:text-[#FF5416] flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.tracker.placeholder}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] font-mono"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#FF5416] hover:bg-[#E64308] text-white text-sm font-bold cursor-pointer"
            >
              {t.tracker.searchBtn}
            </button>
          </form>

          {/* Active Order Tracking Card */}
          {activeOrder ? (
            <div className="rounded-2xl border border-orange-100 bg-[#FFF9F6] p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-orange-100">
                <div>
                  <span className="text-xs text-slate-500">{t.checkout.orderIdLabel}</span>
                  <p className="text-lg font-extrabold text-[#FF5416] font-mono">{activeOrder.id}</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {activeOrder.customer.name} • {activeOrder.customer.address}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-lg font-extrabold text-slate-950">
                    {formatCurrency(activeOrder.total, lang)}
                  </p>
                  <span className="inline-block text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-white border border-orange-100 text-slate-700">
                    {t.tracker.paymentLabel}: {activeOrder.paymentMethod.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* 4-Stage Visual Progress */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {t.tracker.stages.map((stage, idx) => {
                  const completed = idx <= activeOrder.statusIndex;
                  const current = idx === activeOrder.statusIndex;
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        completed
                          ? 'bg-[#FF5416] text-white border-[#FF5416] shadow-sm shadow-orange-500/20'
                          : 'bg-white text-slate-400 border-slate-200'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full mx-auto mb-2 flex items-center justify-center text-xs font-extrabold ${
                          completed ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {completed ? <Check className="w-4 h-4" /> : idx + 1}
                      </div>
                      <p className="text-xs font-bold leading-snug">{stage}</p>
                      {current && (
                        <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full bg-white/25 font-semibold">
                          Live
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Items */}
              <div className="space-y-2 pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.tracker.itemsLabel}
                </p>
                {activeOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-orange-100/80"
                  >
                    <img
                      src={item.image}
                      alt={item.name[lang]}
                      className="w-11 h-11 rounded-lg object-cover bg-[#FFF6F2]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{item.name[lang]}</p>
                      <p className="text-[11px] text-slate-500">
                        {item.color} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-extrabold text-slate-900">
                      {formatCurrency(item.price * item.quantity, lang)}
                    </span>
                  </div>
                ))}
              </div>

              {activeOrder.statusIndex < 3 && (
                <button
                  onClick={() => advanceOrderStatus(activeOrder.id)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950 hover:bg-[#FF5416] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t.tracker.advanceDemo}</span>
                </button>
              )}
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-[#FFF2EC] border border-orange-200 text-[#B93506] text-sm font-semibold text-center">
              {t.tracker.notFound}
            </div>
          )}

          {/* Recent Orders List */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              {t.tracker.recentOrders}
            </p>
            <div className="space-y-2">
              {orders.map((order) => (
                <button
                  key={order.id}
                  onClick={() => {
                    setQuery(order.id);
                    setSelectedId(order.id);
                  }}
                  className={`velora-card w-full p-3.5 rounded-xl border flex items-center justify-between text-left cursor-pointer ${
                    activeOrder?.id === order.id
                      ? 'border-[#FF5416] bg-[#FFF4EE]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-brand-soft flex items-center justify-center text-brand shrink-0">
                      {order.statusIndex === 3 ? (
                        <Package className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Truck className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold font-mono text-slate-900 truncate">{order.id}</p>
                      <p className="text-[11px] sm:text-xs text-slate-500 truncate">
                        {order.customer.name} • {t.tracker.stages[order.statusIndex]}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-900 shrink-0 ml-2">
                    {formatCurrency(order.total, lang)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
