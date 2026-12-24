import React, { useState } from 'react';
import {
  BarChart3,
  Box,
  CheckCircle2,
  PlusCircle,
  ShoppingBag,
  TrendingUp,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';

export default function BusinessDashboardModal() {
  const {
    lang,
    t,
    products,
    orders,
    isDashboardOpen,
    setIsDashboardOpen,
    advanceOrderStatus,
    addNewProduct,
  } = useStore();

  const [tab, setTab] = useState('orders');
  const [newProd, setNewProd] = useState({
    nameBn: '',
    nameEn: '',
    price: 4500,
    stock: 20,
    category: 'wearables',
  });

  if (!isDashboardOpen) return null;

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const avgOrder = orders.length ? Math.round(totalRevenue / orders.length) : 0;

  const handlePublish = (e) => {
    e.preventDefault();
    if (!newProd.nameBn.trim() || !newProd.nameEn.trim()) return;
    addNewProduct(newProd);
    setNewProd({ nameBn: '', nameEn: '', price: 4500, stock: 20, category: 'wearables' });
    setTab('inventory');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setIsDashboardOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-orange-100 animate-fade-in-up"
      >
        {/* Header in vibrant Velora Coral */}
        <div className="hero-coral-grid px-6 sm:px-8 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold">{t.dashboard.title}</h2>
              <p className="text-xs text-white/85">{t.dashboard.subtitle}</p>
            </div>
          </div>
          <button
            onClick={() => setIsDashboardOpen(false)}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="velora-card p-4 rounded-2xl bg-[#FFF4EE] border border-orange-200/80">
              <p className="text-xs font-bold text-[#FF5416] flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 shrink-0" />
                {t.dashboard.totalRevenue}
              </p>
              <p className="text-xl sm:text-2xl font-extrabold text-slate-950 mt-1.5 truncate">
                {formatCurrency(totalRevenue, lang)}
              </p>
            </div>
            <div className="velora-card p-4 rounded-2xl bg-white border border-slate-200">
              <p className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-[#FF5416] shrink-0" />
                {t.dashboard.totalOrders}
              </p>
              <p className="text-xl sm:text-2xl font-extrabold text-slate-950 mt-1.5">{orders.length}</p>
            </div>
            <div className="velora-card p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
              <p className="text-xs font-bold text-emerald-700">{t.dashboard.avgOrderValue}</p>
              <p className="text-xl sm:text-2xl font-extrabold text-slate-950 mt-1.5 truncate">
                {formatCurrency(avgOrder, lang)}
              </p>
            </div>
            <div className="velora-card p-4 rounded-2xl bg-white border border-slate-200">
              <p className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                <Box className="w-4 h-4 text-[#FF5416] shrink-0" />
                {t.dashboard.activeProducts}
              </p>
              <p className="text-xl sm:text-2xl font-extrabold text-slate-950 mt-1.5">{products.length}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
            {[
              { id: 'orders', label: t.dashboard.ordersTab },
              { id: 'inventory', label: t.dashboard.inventoryTab },
              { id: 'add', label: t.dashboard.addProductTab },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer active:scale-95 ${
                  tab === item.id
                    ? 'bg-[#FF5416] text-white shadow-sm shadow-orange-500/25'
                    : 'bg-[#FFF9F6] text-slate-600 border border-orange-100 hover:text-[#FF5416]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Orders Tab */}
          {tab === 'orders' && (
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="velora-card p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFF9F6]"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-extrabold text-[#FF5416]">{order.id}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white border border-orange-100 text-slate-700">
                        {t.tracker.stages[order.statusIndex]}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {order.customer.name} ({order.customer.phone}) • {order.items.length}{' '}
                      {t.tracker.itemsLabel} • {order.paymentMethod.toUpperCase()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-base font-extrabold text-slate-950">
                      {formatCurrency(order.total, lang)}
                    </span>
                    {order.statusIndex < 3 ? (
                      <button
                        onClick={() => advanceOrderStatus(order.id)}
                        className="px-3.5 py-2 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white text-xs font-bold cursor-pointer active:scale-95"
                      >
                        {lang === 'bn' ? 'পরবর্তী ধাপ →' : 'Next Stage →'}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        {t.tracker.stages[3]}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Inventory Tab */}
          {tab === 'inventory' && (
            <div className="grid sm:grid-cols-2 gap-3">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="velora-card p-3.5 rounded-2xl border border-slate-200 flex items-center gap-3.5 bg-white"
                >
                  <img
                    src={p.image}
                    alt={p.name[lang]}
                    className="w-14 h-14 rounded-xl object-cover bg-[#FFF6F2] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{p.name[lang]}</p>
                    <p className="text-xs text-slate-500">{t.categories[p.category]}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-extrabold text-slate-950">
                      {formatCurrency(p.price, lang)}
                    </p>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        p.stock <= 6
                          ? 'bg-[#FFF2EC] text-[#E64308]'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      Stock: {p.stock}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Add New Product Tab */}
          {tab === 'add' && (
            <form onSubmit={handlePublish} className="max-w-xl space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.dashboard.productNameBn} *
                </label>
                <input
                  type="text"
                  required
                  value={newProd.nameBn}
                  onChange={(e) => setNewProd({ ...newProd, nameBn: e.target.value })}
                  placeholder="যেমন: স্মার্ট AI ডেস্ক অর্গানাইজার"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {t.dashboard.productNameEn} *
                </label>
                <input
                  type="text"
                  required
                  value={newProd.nameEn}
                  onChange={(e) => setNewProd({ ...newProd, nameEn: e.target.value })}
                  placeholder="e.g. Smart AI Desk Organizer"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.dashboard.priceLabel}
                  </label>
                  <input
                    type="number"
                    min={500}
                    required
                    value={newProd.price}
                    onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.dashboard.stockLabel}
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={newProd.stock}
                    onChange={(e) => setNewProd({ ...newProd, stock: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.dashboard.categoryLabel}
                  </label>
                  <select
                    value={newProd.category}
                    onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                  >
                    <option value="wearables">{t.categories.wearables}</option>
                    <option value="smart-home">{t.categories['smart-home']}</option>
                    <option value="desk-tech">{t.categories['desk-tech']}</option>
                    <option value="eco-wellness">{t.categories['eco-wellness']}</option>
                    <option value="everyday-carry">{t.categories['everyday-carry']}</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white text-sm font-bold shadow-md shadow-orange-500/25 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{t.dashboard.createBtn}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
