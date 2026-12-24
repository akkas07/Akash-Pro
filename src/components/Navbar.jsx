import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Copy,
  Globe,
  Link2,
  Menu,
  Monitor,
  PackageSearch,
  Palette,
  Rocket,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Tablet,
  Tag,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const {
    lang,
    t,
    toggleLang,
    activeView,
    switchView,
    setIsCustomizerOpen,
    announcementConfig,
    currentCustomer,
    setIsAuthModalOpen,
    cartCount,
    searchQuery,
    setSearchQuery,
    setIsCartOpen,
    openTrackerWithId,
    tenants,
    activeTenant,
    activeShopConfig,
    productsByTenant,
    switchTenantShop,
    getLiveShopUrl,
    showToast,
    viewportMode,
    setViewportMode,
    isPreviewFrame,
  } = useStore();

  const isSubStore = activeTenant && activeTenant.id !== 'tenant-main';
  const liveAnnouncement = isSubStore
    ? activeShopConfig?.announcement?.[lang]
    : announcementConfig?.[lang] || t.announcement;
  const searchPlaceholder = activeShopConfig?.searchPlaceholder?.[lang] || t.nav.searchPlaceholder;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleGoShop = () => {
    setMobileMenuOpen(false);
    switchView('store');
    setTimeout(() => {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Main Nav */}
      <div className="bg-white/95 backdrop-blur-xl border-b border-orange-100/90 shadow-[0_2px_16px_-6px_rgba(255,84,22,0.08)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-15 sm:h-18 flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Logo */}
          <button
            onClick={() => switchView('store')}
            className="flex items-center gap-1.5 sm:gap-2 min-w-0 shrink group cursor-pointer text-left"
          >
            <div
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform shrink-0"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="flex items-baseline gap-1 min-w-0">
              <span className="text-[13px] min-[400px]:text-sm sm:text-base xl:text-lg font-extrabold tracking-tight text-slate-950 truncate max-w-[110px] min-[400px]:max-w-[145px] sm:max-w-[190px] xl:max-w-none">
                {t.brandName}
              </span>
              <span className="hidden xl:inline-block text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-brand-soft text-brand border border-slate-200/80 tracking-wider shrink-0">
                {t.brandTag}
              </span>
            </div>
          </button>

          {/* Desktop Search */}
          <div className="hidden lg:flex flex-1 max-w-xs xl:max-w-sm relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeView !== 'store') switchView('store');
                if (e.target.value.trim().length === 1) {
                  setTimeout(() => {
                    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                  }, 60);
                }
              }}
              placeholder={searchPlaceholder}
              className="w-full pl-10 pr-8 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:border-brand focus:bg-white transition-all placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right Controls: Store / Admin Segmented Switcher + Customer Login + Cart */}
          <div className="flex items-center gap-1 min-[400px]:gap-1.5 sm:gap-2 shrink-0">
            {/* Segmented Panel Switcher (Store | Admin | Open Shop) */}
            <div className="hidden md:inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200/80">
              <button
                onClick={() => switchView('store')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  activeView === 'store'
                    ? 'bg-brand text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'স্টোর' : 'Store'}</span>
              </button>
              <button
                onClick={() => switchView('admin')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  activeView === 'admin'
                    ? 'bg-brand text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'অ্যাডমিন' : 'Admin'}</span>
              </button>
              <button
                onClick={() => switchView('open-shop')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                  activeView === 'open-shop'
                    ? 'bg-brand text-white shadow-xs'
                    : 'text-slate-700 hover:text-brand'
                }`}
              >
                <Rocket className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'নতুন শপ খুলুন' : 'Open Shop'}</span>
              </button>
            </div>

            {/* Live Design Studio Button */}
            <button
              onClick={() => setIsCustomizerOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full text-xs font-extrabold bg-brand-soft border border-slate-200/80 text-brand hover:bg-brand hover:text-white transition-all cursor-pointer active:scale-95"
              title={lang === 'bn' ? 'ডিজাইন ও কার্ড স্টাইল বদলান' : 'Customize Design & Cards'}
            >
              <Palette className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{lang === 'bn' ? 'ডিজাইন' : 'Design'}</span>
            </button>

            {/* Order Track quick button on xl */}
            <button
              onClick={() => openTrackerWithId('')}
              className="hidden xl:inline-flex items-center gap-1 px-2.5 py-2 rounded-full text-xs font-bold text-slate-600 hover:text-[#FF5416] hover:bg-[#FFF4EE] transition-colors cursor-pointer"
            >
              <PackageSearch className="w-4 h-4" />
              <span>{t.nav.trackOrder}</span>
            </button>

            {/* Customer Login / Rewards Portal Pill */}
            {currentCustomer ? (
              <button
                onClick={() => switchView('account')}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs font-extrabold border transition-all cursor-pointer active:scale-95 ${
                  activeView === 'account'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-400'
                }`}
                title={lang === 'bn' ? 'কাস্টমার ও রিওয়ার্ড প্যানেল' : 'Customer & Rewards Panel'}
              >
                <Award className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline max-w-[75px] truncate">
                  {currentCustomer.name.split(' ')[0]}
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-white text-emerald-700 text-[10px] font-extrabold">
                  {currentCustomer.points} pts
                </span>
              </button>
            ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-2 sm:px-3.5 py-2 rounded-full text-xs font-extrabold bg-white border border-orange-200 text-slate-800 hover:border-brand hover:text-brand hover:bg-brand-soft transition-all cursor-pointer active:scale-95"
              aria-label={lang === 'bn' ? 'লগইন / রিওয়ার্ড' : 'Login'}
            >
              <User className="w-3.5 h-3.5 text-brand" />
              <span className="hidden sm:inline">{lang === 'bn' ? 'লগইন / রিওয়ার্ড' : 'Login'}</span>
            </button>
            )}

            {/* Language Switcher */}
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white border border-slate-200 text-slate-800 hover:border-brand hover:text-brand transition-all cursor-pointer active:scale-95"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-brand" />
              <span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer active:scale-95"
              aria-label={t.nav.cart}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{t.nav.cart}</span>
              <span className="min-w-5 h-5 px-1.5 rounded-full bg-white text-brand text-[11px] sm:text-xs font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-full border border-slate-200 bg-white text-slate-700 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Live Multi-Shop Pipeline Strip (1-Click Shop Switcher + Shareable URL) */}
        {tenants.length > 1 && (
          <div className="bg-slate-50/95 border-t border-slate-200/70">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-500 pr-1.5">
                  <Store className="w-3 h-3 text-brand" />
                  {lang === 'bn' ? 'লাইভ শপসমূহ:' : 'Live Shops:'}
                </span>
                {tenants.map((tn) => {
                  const isActive = tn.id === activeTenant?.id;
                  const count = (productsByTenant[tn.id] || []).length;
                  const isBook = tn.niche === 'books';
                  const isFashion = tn.niche === 'fashion';
                  return (
                    <button
                      key={tn.id}
                      onClick={() => {
                        switchTenantShop(tn.id);
                        if (activeView === 'open-shop') switchView('store');
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                        isActive
                          ? 'bg-brand text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-700 hover:border-brand hover:text-brand'
                      }`}
                    >
                      {isBook ? (
                        <BookOpen className="w-3 h-3 shrink-0" />
                      ) : isFashion ? (
                        <Sparkles className="w-3 h-3 shrink-0" />
                      ) : (
                        <Store className="w-3 h-3 shrink-0" />
                      )}
                      <span>{lang === 'bn' ? tn.nameBn : tn.nameEn}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                          isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Side: Compact Light Coupon Chip + PC/Tab/Mobile Switcher + Shareable Link */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {announcementConfig?.enabled !== false && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText('LAUNCH2027');
                      showToast(
                        lang === 'bn'
                          ? 'কুপন কোড "LAUNCH2027" কপি হয়েছে • চেকআউটে ১৫% ছাড় পাবেন!'
                          : 'Coupon "LAUNCH2027" copied • Get 15% OFF at checkout!',
                        'success'
                      );
                    }}
                    title={liveAnnouncement}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-soft border border-dashed border-brand/45 text-brand hover:bg-brand hover:text-white hover:border-brand text-[11px] font-extrabold whitespace-nowrap transition-all cursor-pointer"
                  >
                    <Tag className="w-3 h-3 shrink-0" />
                    <span className="font-mono tracking-wide">LAUNCH2027</span>
                    <span className="hidden sm:inline opacity-90">
                      • {lang === 'bn' ? '১৫% ছাড়' : '15% OFF'}
                    </span>
                  </button>
                )}

                {!isPreviewFrame && viewportMode === 'desktop' && (
                  <div
                    role="tablist"
                    aria-label={lang === 'bn' ? 'রেসপন্সিভ ডিভাইস প্রিভিউ' : 'Responsive device preview'}
                    className="inline-flex items-center p-0.5 rounded-full bg-white border border-slate-200/90 shadow-2xs shrink-0"
                  >
                    {[
                      { id: 'desktop', icon: Monitor, bn: 'পিসি', en: 'PC', title: 'Desktop / PC (100%)' },
                      { id: 'tablet', icon: Tablet, bn: 'ট্যাব', en: 'Tab', title: 'Tablet (768px)' },
                      { id: 'mobile', icon: Smartphone, bn: 'মোবাইল', en: 'Mobile', title: 'Mobile (390px)' },
                    ].map((dev) => {
                      const Icon = dev.icon;
                      const active = viewportMode === dev.id;
                      return (
                        <button
                          key={dev.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          title={dev.title}
                          onClick={() => setViewportMode(dev.id)}
                          className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-[10.5px] sm:text-[11px] font-extrabold transition-all cursor-pointer ${
                            active
                              ? 'bg-brand text-white shadow-xs'
                              : 'text-slate-600 hover:bg-brand-soft hover:text-brand'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span className="hidden md:inline">{lang === 'bn' ? dev.bn : dev.en}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <button
                  onClick={() => {
                    const url = getLiveShopUrl(activeTenant?.slug);
                    navigator.clipboard?.writeText(url);
                    showToast(
                      lang === 'bn' ? `শপ লিংক কপি হয়েছে: ${url}` : `Copied shop link: ${url}`,
                      'info'
                    );
                  }}
                  className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-brand text-[11px] font-mono font-bold text-slate-600 hover:text-brand transition-colors cursor-pointer shrink-0"
                  title={lang === 'bn' ? 'এই শপের শেয়ারযোগ্য লিংক কপি করুন' : 'Copy shareable link for this shop'}
                >
                  <Link2 className="w-3 h-3 text-brand" />
                  <span>
                    {activeTenant?.id === 'tenant-main' ? '/ (Main)' : `?shop=${activeTenant?.slug}`}
                  </span>
                  <Copy className="w-3 h-3 opacity-70" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-orange-100 bg-white px-4 py-4 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeView !== 'store') switchView('store');
                }}
                placeholder={searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-brand"
              />
            </div>

            {/* Mobile Panel Switch Buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={handleGoShop}
                className={`py-2.5 px-2 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 ${
                  activeView === 'store'
                    ? 'bg-brand text-white'
                    : 'bg-brand-soft text-brand'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'স্টোর' : 'Store'}</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  switchView('admin');
                }}
                className={`py-2.5 px-2 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 ${
                  activeView === 'admin'
                    ? 'bg-brand text-white'
                    : 'bg-slate-950 text-white'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'অ্যাডমিন' : 'Admin'}</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  switchView('open-shop');
                }}
                className={`py-2.5 px-2 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 ${
                  activeView === 'open-shop'
                    ? 'bg-brand text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                <Rocket className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'নতুন শপ' : 'Open Shop'}</span>
              </button>
            </div>

            <div className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (currentCustomer) switchView('account');
                  else setIsAuthModalOpen(true);
                }}
                className="text-left px-3 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-between"
              >
                <span className="flex items-center gap-2 font-bold">
                  <Award className="w-4 h-4 text-emerald-600" />
                  {currentCustomer
                    ? `${currentCustomer.name} (${currentCustomer.points} pts)`
                    : lang === 'bn'
                      ? 'কাস্টমার লগইন / রিওয়ার্ড (+১০০ পয়েন্ট)'
                      : 'Customer Login / Rewards (+100 pts)'}
                </span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsCustomizerOpen(true);
                }}
                className="text-left px-3 py-2.5 rounded-xl bg-brand-soft text-brand flex items-center gap-2 font-bold"
              >
                <Palette className="w-4 h-4 text-brand" />
                {lang === 'bn' ? 'ডিজাইন ও কার্ড স্টাইল বদলান' : 'Customize Design & Cards'}
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openTrackerWithId('');
                }}
                className="text-left px-3 py-2 rounded-lg hover:bg-brand-soft hover:text-brand flex items-center gap-2"
              >
                <PackageSearch className="w-4 h-4 text-brand" />
                {t.nav.trackOrder}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
