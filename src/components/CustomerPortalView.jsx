import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Gift,
  Heart,
  LogOut,
  Package,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { getLoyaltyTier, useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';

export default function CustomerPortalView() {
  const {
    lang,
    t,
    currentCustomer,
    logoutCustomer,
    switchView,
    orders,
    products,
    wishlist,
    addToCart,
    openTrackerWithId,
    storeSettings,
  } = useStore();

  const [tab, setTab] = useState('orders');

  if (!currentCustomer) return null;

  const tier = getLoyaltyTier(currentCustomer.points);
  const myOrders = orders.filter(
    (o) =>
      o.customerId === currentCustomer.id ||
      o.customer?.phone?.replace(/\D/g, '') === currentCustomer.phone?.replace(/\D/g, '')
  );
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));
  const tierProgress = tier.next ? Math.min(100, Math.round((currentCustomer.points / tier.next) * 100)) : 100;

  return (
    <section className="py-8 sm:py-12 bg-[#FFF9F6] min-h-[75vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => switchView('store')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-orange-200/80 text-slate-700 hover:text-[#FF5416] text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'bn' ? 'স্টোর প্যানেলে ফিরুন' : 'Back to Store'}</span>
          </button>

          <button
            onClick={logoutCustomer}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>{lang === 'bn' ? 'লগআউট' : 'Sign Out'}</span>
          </button>
        </div>

        {/* Reward Points Hero Card */}
        <div className="hero-coral-grid rounded-[28px] p-6 sm:p-8 text-white shadow-[0_24px_60px_-15px_rgba(255,84,22,0.3)]">
          <div className="grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-extrabold">
                <Award className="w-4 h-4" />
                <span>{tier[lang]}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                {lang === 'bn' ? `স্বাগতম, ${currentCustomer.name}!` : `Welcome, ${currentCustomer.name}!`}
              </h1>
              <p className="text-xs sm:text-sm text-white/90">
                {currentCustomer.email} • {currentCustomer.phone}
              </p>

              {/* Tier Progress */}
              {tier.next && (
                <div className="pt-2 max-w-md">
                  <div className="flex justify-between text-xs font-bold text-white/90 mb-1.5">
                    <span>
                      {lang === 'bn' ? 'পরবর্তী লেভেল প্রগ্রেস' : 'Next Tier Progress'}
                    </span>
                    <span>
                      {currentCustomer.points} / {tier.next} pts
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/25 overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full transition-all duration-500"
                      style={{ width: `${tierProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right Reward Wallet Box */}
            <div className="md:col-span-5 bg-white text-slate-900 rounded-2xl p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF5416] flex items-center gap-1.5">
                  <Gift className="w-4 h-4" />
                  {lang === 'bn' ? 'রিওয়ার্ড ওয়ালেট' : 'Reward Wallet'}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  1 pt = ৳1
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-slate-950">
                  {currentCustomer.points}
                </span>
                <span className="text-sm font-bold text-slate-500">
                  {lang === 'bn' ? 'পয়েন্ট' : 'Points'}
                </span>
              </div>

              <p className="text-xs text-slate-600">
                {lang === 'bn'
                  ? `ক্যাশব্যাক ভ্যালু: ${formatCurrency(currentCustomer.points, 'bn')} • প্রতি অর্ডারে ${storeSettings.rewardRatePercent}% রিওয়ার্ড পাবেন`
                  : `Cashback value: ${formatCurrency(currentCustomer.points, 'en')} • Earn ${storeSettings.rewardRatePercent}% on every order`}
              </p>

              <button
                onClick={() => switchView('store')}
                className="w-full py-2.5 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'শপিং করে আরও রিওয়ার্ড জিতুন' : 'Shop & Earn More Rewards'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="velora-card bg-white p-4 rounded-2xl border border-orange-100">
            <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <Package className="w-4 h-4 text-[#FF5416]" />
              {lang === 'bn' ? 'মোট অর্ডার' : 'Total Orders'}
            </p>
            <p className="text-2xl font-extrabold text-slate-950 mt-1">{myOrders.length}</p>
          </div>
          <div className="velora-card bg-white p-4 rounded-2xl border border-orange-100">
            <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              {lang === 'bn' ? 'মোট কেনাকাটা' : 'Total Spent'}
            </p>
            <p className="text-2xl font-extrabold text-slate-950 mt-1">
              {formatCurrency(currentCustomer.totalSpent || 0, lang)}
            </p>
          </div>
          <div className="velora-card bg-white p-4 rounded-2xl border border-orange-100">
            <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-[#FF5416]" />
              {lang === 'bn' ? 'পছন্দের পণ্য' : 'Saved Wishlist'}
            </p>
            <p className="text-2xl font-extrabold text-slate-950 mt-1">{wishlistProducts.length}</p>
          </div>
        </div>

        {/* Portal Tabs */}
        <div className="bg-white rounded-3xl border border-orange-100 p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
            {[
              { id: 'orders', label: lang === 'bn' ? 'আমার অর্ডারসমূহ' : 'My Orders' },
              { id: 'rewards', label: lang === 'bn' ? 'রিওয়ার্ড হিস্ট্রি' : 'Reward History' },
              { id: 'wishlist', label: lang === 'bn' ? 'পছন্দের তালিকা' : 'Wishlist' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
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
              {myOrders.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-sm font-bold text-slate-700">
                    {lang === 'bn' ? 'আপনার এখনো কোনো অর্ডার নেই।' : 'You have no orders yet.'}
                  </p>
                  <button
                    onClick={() => switchView('store')}
                    className="mt-4 px-5 py-2.5 rounded-full bg-[#FF5416] text-white text-xs font-bold cursor-pointer"
                  >
                    {lang === 'bn' ? 'এখনই শপিং শুরু করুন' : 'Start Shopping'}
                  </button>
                </div>
              ) : (
                myOrders.map((order) => (
                  <div
                    key={order.id}
                    className="velora-card p-4 rounded-2xl bg-[#FFF9F6] border border-orange-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-extrabold text-[#FF5416]">{order.id}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white border border-orange-100 text-[11px] font-bold text-slate-700">
                          {t.tracker.stages[order.statusIndex]}
                        </span>
                        {order.earnedPoints > 0 && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold inline-flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />+{order.earnedPoints} pts
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {order.items.map((i) => `${i.name[lang]} × ${i.quantity}`).join(', ')}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-base font-extrabold text-slate-950">
                        {formatCurrency(order.total, lang)}
                      </span>
                      <button
                        onClick={() => openTrackerWithId(order.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950 hover:bg-[#FF5416] text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'ট্র্যাক' : 'Track'}</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Reward History Tab */}
          {tab === 'rewards' && (
            <div className="space-y-2.5">
              {(currentCustomer.rewardHistory || []).map((entry) => {
                const isPositive = entry.points >= 0;
                return (
                  <div
                    key={entry.id}
                    className="p-3.5 rounded-2xl border border-slate-100 bg-[#FFF9F6] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-[#FFF2EC] text-[#FF5416]'
                        }`}
                      >
                        <Gift className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900">
                          {entry.label[lang]}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {new Date(entry.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-sm font-extrabold px-3 py-1 rounded-full ${
                        isPositive
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-[#FFF2EC] text-[#FF5416]'
                      }`}
                    >
                      {isPositive ? `+${entry.points}` : entry.points} pts
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Wishlist Tab */}
          {tab === 'wishlist' && (
            <div>
              {wishlistProducts.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-10">
                  {lang === 'bn'
                    ? 'আপনার পছন্দের তালিকায় এখনো কোনো পণ্য নেই।'
                    : 'Your wishlist is empty. Tap the heart icon on any product to save it!'}
                </p>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {wishlistProducts.map((p) => (
                    <div
                      key={p.id}
                      className="velora-card p-3.5 rounded-2xl border border-orange-100 bg-white flex items-center gap-3"
                    >
                      <img
                        src={p.image}
                        alt={p.name[lang]}
                        className="w-16 h-16 rounded-xl object-cover bg-[#FFF6F2] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-extrabold text-slate-900 line-clamp-2">
                          {p.name[lang]}
                        </p>
                        <p className="text-sm font-extrabold text-[#FF5416] mt-1">
                          {formatCurrency(p.price, lang)}
                        </p>
                        <button
                          onClick={() => addToCart(p, 1)}
                          className="mt-1.5 px-3 py-1 rounded-full bg-slate-950 hover:bg-[#FF5416] text-white text-[11px] font-bold cursor-pointer"
                        >
                          {t.catalog.addToCart}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
