import React, { useState } from 'react';
import {
  BarChart3,
  Globe,
  Heart,
  Menu,
  PackageSearch,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const {
    lang,
    t,
    toggleLang,
    cartCount,
    wishlist,
    searchQuery,
    setSearchQuery,
    setIsCartOpen,
    openTrackerWithId,
    setIsDashboardOpen,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToShop = () => {
    setMobileMenuOpen(false);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Announcement Strip */}
      <div className="bg-slate-950 text-white text-xs sm:text-sm py-2 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF5416] animate-pulse shrink-0" />
          <p className="truncate font-medium">{t.announcement}</p>
        </div>
      </div>

      {/* Main Nav */}
      <div className="bg-white/95 backdrop-blur-xl border-b border-orange-100/90 shadow-[0_2px_16px_-6px_rgba(255,84,22,0.08)]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0 group">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#FF5416] to-[#FF7844] flex items-center justify-center text-white shadow-md shadow-orange-500/25 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="flex items-baseline gap-1 min-w-0">
              <span className="text-base sm:text-lg xl:text-xl font-extrabold tracking-tight text-slate-950 truncate max-w-[165px] sm:max-w-none">
                {t.brandName}
              </span>
              <span className="hidden sm:inline-block text-[9px] sm:text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-[#FFF2EC] text-[#FF5416] border border-orange-200/80 tracking-wider shrink-0">
                {t.brandTag}
              </span>
            </div>
          </a>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim().length === 1) {
                  document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              placeholder={t.nav.searchPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-full focus:outline-none focus:ring-2 focus:ring-[#FF5416]/25 focus:border-[#FF5416] focus:bg-white transition-all placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Desktop Nav Links & Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <nav className="hidden lg:flex items-center gap-5 mr-1 text-sm font-semibold text-slate-600">
              <button onClick={scrollToShop} className="hover:text-[#FF5416] transition-colors cursor-pointer">
                {t.nav.shop}
              </button>
              <a href="#why-us" className="hover:text-[#FF5416] transition-colors">
                {t.nav.whyUs}
              </a>
              <button
                onClick={() => openTrackerWithId('')}
                className="flex items-center gap-1.5 hover:text-[#FF5416] transition-colors cursor-pointer"
              >
                <PackageSearch className="w-4 h-4" />
                {t.nav.trackOrder}
              </button>
            </nav>

            {/* Console / Storefront Segmented Pill (matching reference UI) */}
            <button
              onClick={() => setIsDashboardOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-[#FFF2EC] text-[#FF5416] border border-orange-200/80 hover:bg-[#FF5416] hover:text-white hover:border-[#FF5416] transition-all cursor-pointer active:scale-95"
              title={t.nav.merchantMode}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{t.nav.merchantMode}</span>
            </button>

            {/* Language Switcher */}
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold bg-white border border-slate-200 text-slate-800 hover:border-[#FF5416] hover:text-[#FF5416] transition-all cursor-pointer active:scale-95"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-[#FF5416]" />
              <span>{lang === 'bn' ? 'EN' : 'বাংলা'}</span>
            </button>

            {/* Wishlist badge */}
            <button
              onClick={scrollToShop}
              className="hidden min-[400px]:flex relative p-2 sm:p-2.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#FF5416]/50 hover:text-[#FF5416] transition-colors cursor-pointer active:scale-95"
              aria-label={t.nav.wishlist}
              title={t.nav.wishlist}
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-[#FF5416] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/25 transition-all cursor-pointer active:scale-95"
              aria-label={t.nav.cart}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.cart}</span>
              <span className="min-w-5 h-5 px-1.5 rounded-full bg-white text-[#FF5416] text-xs font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-full border border-slate-200 bg-white text-slate-700 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-orange-100 bg-white px-4 py-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
              />
            </div>
            <div className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
              <button onClick={scrollToShop} className="text-left px-3 py-2 rounded-lg hover:bg-[#FFF2EC] hover:text-[#FF5416]">
                {t.nav.shop}
              </button>
              <a
                href="#why-us"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#FFF2EC] hover:text-[#FF5416]"
              >
                {t.nav.whyUs}
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openTrackerWithId('');
                }}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#FFF2EC] hover:text-[#FF5416] flex items-center gap-2"
              >
                <PackageSearch className="w-4 h-4 text-[#FF5416]" />
                {t.nav.trackOrder}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsDashboardOpen(true);
                }}
                className="text-left px-3 py-2 rounded-lg bg-[#FF5416] text-white flex items-center gap-2 mt-1"
              >
                <BarChart3 className="w-4 h-4" />
                {t.nav.merchantMode}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
