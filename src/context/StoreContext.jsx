import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialDemoOrders, initialProducts, promoCodes } from '../data/products';
import {
  bookShopProducts,
  fashionHouseProducts,
  getStarterCatalogByNiche,
  NICHE_CONFIG,
} from '../data/tenantCatalogs';
import { translations } from '../data/translations';
import { isCloudConfigured, syncOrderToCloud } from '../lib/cloudSync';
import { initMarketingTrackers, trackCommerceEvent } from '../lib/integrations';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  lang: 'akash_gh_2027_lang',
  cart: 'akash_gh_2027_cart',
  wishlist: 'akash_gh_2027_wishlist',
  orders: 'akash_gh_2027_orders_v2',
  productsByTenant: 'akash_gh_2027_products_by_tenant_v4',
  customers: 'akash_gh_2027_customers_v1',
  currentCustomerId: 'akash_gh_2027_current_customer_v1',
  adminAuth: 'akash_gh_2027_admin_auth_v1',
  settings: 'akash_gh_2027_settings_v2',
  theme: 'akash_gh_2027_theme_v2',
  promos: 'akash_gh_2027_promos_v1',
  announcement: 'akash_gh_2027_announcement_v1',
  tickets: 'akash_gh_2027_tickets_v1',
  tenants: 'akash_gh_2027_tenants_v3',
  activeTenantId: 'akash_gh_2027_active_tenant_v2',
};

export const SUBSCRIPTION_PLANS = [
  {
    id: 'basic',
    name: { bn: 'বেসিক স্টার্টার', en: 'Basic Starter' },
    badge: { bn: 'নতুন উদ্যোক্তা', en: 'Starter' },
    price: 1499,
    maxProducts: 50,
    cycle: { bn: '৩০ দিন (মাসিক)', en: '30 Days (Monthly)' },
    accent: '#059669',
    features: {
      bn: [
        'সর্বোচ্চ ৫০টি প্রোডাক্ট অ্যাড ও ম্যানেজ',
        'রেডিমেড রেসপন্সিভ স্টোরফ্রন্ট ও ১-পেজ চেকআউট',
        'বিকাশ, নগদ ও ক্যাশ অন ডেলিভারি (COD)',
        'বাংলা ও ইংরেজি POS বিক্রয় রসিদ ও বারকোড',
        'সাব-ডোমেইন (yourshop.akashcloud.shop)',
      ],
      en: [
        'Up to 50 products & live stock control',
        'Ready responsive storefront & 1-page checkout',
        'bKash, Nagad & Cash on Delivery (COD)',
        'Bilingual POS Sales Receipt & barcode',
        'Free subdomain (yourshop.akashcloud.shop)',
      ],
    },
  },
  {
    id: 'silver',
    name: { bn: 'সিলভার গ্রোথ', en: 'Silver Growth' },
    badge: { bn: 'সবচেয়ে জনপ্রিয়', en: 'Most Popular' },
    popular: true,
    price: 2999,
    maxProducts: 100,
    cycle: { bn: '৩০ দিন (মাসিক)', en: '30 Days (Monthly)' },
    accent: '#FF5416',
    features: {
      bn: [
        'সর্বোচ্চ ১০০টি প্রোডাক্ট অ্যাড ও আনলিমিটেড অর্ডার',
        'লাইভ ডিজাইন স্টুডিও ও ৪ ধরনের কার্ড স্টাইল',
        'Pathao, Steadfast ও RedX ফ্রড চেক অটোমেশন',
        'কাস্টমার লগইন ও অটো রিওয়ার্ড পয়েন্ট সিস্টেম',
        'নির্ভুল একাউন্টিং লেজার ও ইনভয়েস বিলিং',
      ],
      en: [
        'Up to 100 products & unlimited orders',
        'Live Theme Studio & 4 Product Card Styles',
        'Pathao, Steadfast & RedX COD fraud shield',
        'Customer Login & Automated Reward Points',
        'Automated Accounting Ledger & Invoices',
      ],
    },
  },
  {
    id: 'premium',
    name: { bn: 'প্রিমিয়াম প্রো', en: 'Premium Pro' },
    badge: { bn: 'হাই গ্রোথ', en: 'High Growth' },
    price: 5999,
    maxProducts: 500,
    cycle: { bn: '৩০ দিন (মাসিক)', en: '30 Days (Monthly)' },
    accent: '#4F46E5',
    features: {
      bn: [
        'সর্বোচ্চ ৫০০টি প্রোডাক্ট ও মাল্টি-পেজ ক্যাটালগ',
        '৯টি পেমেন্ট গেটওয়ে API (SSLCommerz, ShurjoPay, Stripe)',
        'বিল্ট-ইন AI শপিং অ্যাসিস্ট্যান্ট ও লাইভ চ্যাট ইনবক্স',
        'কাস্টম ডোমেইন (.com) + ফ্রি SSL সার্টিফিকেট',
        'গ্রোথ অ্যানালিটিক্স চার্ট ও কাস্টম কুপন ইঞ্জিন',
      ],
      en: [
        'Up to 500 products & multi-page catalog',
        'All 9 Payment Gateways (SSLCommerz, ShurjoPay, Stripe)',
        'Built-in AI Concierge & Live Chat Inbox',
        'Custom domain (.com) + automatic SSL',
        'Executive Growth Charts & Coupon Manager',
      ],
    },
  },
  {
    id: 'enterprise',
    name: { bn: 'এন্টারপ্রাইজ প্রো স্কেল', en: 'Enterprise Pro Scale' },
    badge: { bn: 'আনলিমিটেড VIP', en: 'Unlimited VIP' },
    price: 9999,
    maxProducts: 99999,
    cycle: { bn: '৩০ দিন (মাসিক)', en: '30 Days (Monthly)' },
    accent: '#0F172A',
    features: {
      bn: [
        'আনলিমিটেড প্রোডাক্ট, অর্ডার ও স্টাফ অ্যাকাউন্ট',
        'ডেডিকেটেড ব্র্যান্ড হোয়াইট-লেবেল ও প্রাইওরিটি সার্ভার',
        'মাল্টি-ব্রাঞ্চ POS, অটো কুরিয়ার ও ওয়েবহুক API',
        'ফুল এক্সিকিউটিভ অ্যানালিটিক্স ও VIP ডেডিকেটেড সাপোর্ট',
        '২৪/৭ হেল্পডেস্ক ও কাস্টম ফিচার অনবোর্ডিং',
      ],
      en: [
        'Unlimited products, orders & team seats',
        'Full white-label storefront & priority infrastructure',
        'Multi-branch POS, courier & webhook APIs',
        'Full Executive Analytics & VIP account manager',
        '24/7 priority helpdesk & custom onboarding',
      ],
    },
  },
];

const INITIAL_TENANTS = [
  {
    id: 'tenant-main',
    nameBn: 'আকাশ গ্যাজেট হাউস',
    nameEn: 'Akash Gadget House',
    slug: 'akash-gadget-house',
    domain: 'akash-gadget-house.akashcloud.shop',
    niche: 'gadgets',
    ownerName: 'আকাশ (Main Admin)',
    ownerEmail: 'admin@akashgadgethouse.com',
    ownerPhone: '+880 1731-553022',
    planId: 'enterprise',
    planPrice: 9999,
    maxProducts: 99999,
    gateway: 'SHURJOPAY',
    themePresetId: 'coral',
    invoiceNo: 'INV-202612-MAIN01',
    trxId: 'SAAS-20261224-AKASH01',
    createdAt: '2026-12-01T10:00:00Z',
  },
  {
    id: 'tenant-book-shop',
    nameBn: 'আকাশ বুক শপ',
    nameEn: 'Akash Book Shop',
    slug: 'book-shop',
    domain: 'book-shop.akashcloud.shop',
    niche: 'books',
    ownerName: 'আকাশ বুক হাউস (Premium)',
    ownerEmail: 'books@akashcloud.shop',
    ownerPhone: '+880 1731-553022',
    planId: 'premium',
    planPrice: 5999,
    maxProducts: 500,
    gateway: 'SHURJOPAY',
    themePresetId: 'coral',
    invoiceNo: 'INV-202612-BOOK50',
    trxId: 'SAAS-20261224-BOOK50',
    createdAt: '2026-12-24T08:00:00Z',
  },
  {
    id: 'tenant-fashion-house',
    nameBn: 'আকাশ ফ্যাশন হাউস',
    nameEn: 'Akash Fashion House',
    slug: 'fashion-house',
    domain: 'fashion-house.akashcloud.shop',
    niche: 'fashion',
    ownerName: 'আকাশ ফ্যাশন স্টুডিও (Premium)',
    ownerEmail: 'fashion@akashcloud.shop',
    ownerPhone: '+880 1731-553022',
    planId: 'premium',
    planPrice: 5999,
    maxProducts: 500,
    gateway: 'BKASH',
    themePresetId: 'rose',
    invoiceNo: 'INV-202612-FASH50',
    trxId: 'SAAS-20261224-FASH50',
    createdAt: '2026-12-24T08:30:00Z',
  },
];

const INITIAL_PRODUCTS_BY_TENANT = {
  'tenant-main': initialProducts,
  'tenant-book-shop': bookShopProducts,
  'tenant-fashion-house': fashionHouseProducts,
};

function getShopSlugFromUrl() {
  try {
    return new URLSearchParams(window.location.search).get('shop')?.trim().toLowerCase() || '';
  } catch {
    return '';
  }
}

function getInitialViewFromUrl() {
  try {
    const v = new URLSearchParams(window.location.search).get('view')?.trim().toLowerCase();
    if (['store', 'admin', 'account', 'checkout', 'open-shop'].includes(v)) return v;
    return 'store';
  } catch {
    return 'store';
  }
}

function isPreviewIframeUrl() {
  try {
    return new URLSearchParams(window.location.search).get('preview') === '1';
  } catch {
    return false;
  }
}

function getProductIdFromUrl() {
  try {
    return new URLSearchParams(window.location.search).get('product')?.trim() || '';
  } catch {
    return '';
  }
}

export function buildLiveShopUrl(slug) {
  try {
    const base = `${window.location.origin}${window.location.pathname}`;
    if (!slug || slug === 'akash-gadget-house') return base;
    return `${base}?shop=${encodeURIComponent(slug)}`;
  } catch {
    return slug && slug !== 'akash-gadget-house' ? `?shop=${slug}` : './';
  }
}

function syncBrowserUrlToTenant(tenant) {
  try {
    if (!tenant) return;
    const url = new URL(window.location.href);
    if (tenant.id === 'tenant-main' || tenant.slug === 'akash-gadget-house') {
      url.searchParams.delete('shop');
    } else {
      url.searchParams.set('shop', tenant.slug);
    }
    window.history.replaceState({}, '', url.toString());
  } catch {
    // Ignore history API restrictions
  }
}

const INITIAL_TICKETS = [
  {
    id: 'TKT-2027-104',
    customer: 'আরিয়ান আহমেদ',
    email: 'ariyan@akash.com',
    subject: { bn: 'AuraPods AI Pro ডেলিভারি টাইম জানতে চাই', en: 'Delivery ETA for AuraPods AI Pro' },
    status: 'open',
    priority: 'high',
    createdAt: '2026-12-23T09:15:00Z',
    reply: '',
  },
  {
    id: 'TKT-2027-103',
    customer: 'Nadia Chowdhury',
    email: 'nadia@akash.com',
    subject: { bn: 'রিওয়ার্ড পয়েন্ট কিভাবে ব্যবহার করবো?', en: 'How to redeem reward points at checkout?' },
    status: 'resolved',
    priority: 'normal',
    createdAt: '2026-12-21T14:40:00Z',
    reply: 'চেকআউট পেজের ডান পাশে "রিওয়ার্ড পয়েন্ট ব্যবহার করুন" টগল অন করলেই ছাড় পাবেন।',
  },
];

export const THEME_PRESETS = [
  {
    id: 'coral',
    name: { bn: 'আকাশ ফ্লেম অরেঞ্জ', en: 'Akash Flame Orange' },
    primary: '#EF490D',
    dark: '#D13805',
    soft: '#FFF2EC',
    pageBg: '#FFF9F6',
  },
  {
    id: 'emerald',
    name: { bn: 'এমেরাল্ড প্রো', en: 'Emerald Pro' },
    primary: '#059669',
    dark: '#047857',
    soft: '#ECFDF5',
    pageBg: '#F6FBF9',
  },
  {
    id: 'indigo',
    name: { bn: 'রয়্যাল ইন্ডিগো', en: 'Royal Indigo' },
    primary: '#4F46E5',
    dark: '#4338CA',
    soft: '#EEF2FF',
    pageBg: '#F8F9FF',
  },
  {
    id: 'rose',
    name: { bn: 'রোজ বেরি', en: 'Rose Berry' },
    primary: '#E11D48',
    dark: '#BE123C',
    soft: '#FFF1F2',
    pageBg: '#FFF8F9',
  },
  {
    id: 'amber',
    name: { bn: 'গোল্ডেন অ্যাম্বার', en: 'Golden Amber' },
    primary: '#D97706',
    dark: '#B45309',
    soft: '#FFFBEB',
    pageBg: '#FFFDF7',
  },
  {
    id: 'obsidian',
    name: { bn: 'অবসিডিয়ান ব্ল্যাক', en: 'Obsidian Black' },
    primary: '#0F172A',
    dark: '#020617',
    soft: '#F1F5F9',
    pageBg: '#F8FAFC',
  },
];

export const DEFAULT_THEME = {
  presetId: 'coral',
  primaryColor: '#EF490D',
  darkColor: '#D13805',
  softColor: '#FFF2EC',
  pageBg: '#FFF9F6',
  heroStyle: 'gradient', // 'gradient' | 'dark' | 'minimal'
  cardStyle: 'modern', // 'modern' | 'editorial' | 'dark' | 'horizontal'
  cardRadius: 'rounded', // 'sharp' | 'rounded' | 'soft'
  desktopCols: 4, // 3 | 4
  showRating: true,
  showSwatches: true,
  showBadges: true,
  customBrandBn: '',
  customBrandEn: '',
};

const DEFAULT_SETTINGS = {
  dhakaShipping: 80,
  outsideShipping: 140,
  freeShipThreshold: 5000,
  rewardRatePercent: 5,
  signupBonusPoints: 100,
  profitMarginPercent: 28,
  whatsappNumber: '01731553022',
  metaPixelId: '',
  ga4Id: '',
  otpVerification: true,
  autoFlagHighRisk: true,
  requireAdvanceHighRisk: false,
};

const INITIAL_DEMO_CUSTOMERS = [
  {
    id: 'cust-demo-1',
    name: 'আরিয়ান আহমেদ',
    phone: '01711202700',
    email: 'ariyan@akash.com',
    password: '1234',
    address: 'বাড়ি ১৮, রোড ৭, ধানমন্ডি, ঢাকা',
    city: 'dhaka',
    points: 425,
    totalSpent: 5516,
    joinedAt: '2026-12-15T10:00:00Z',
    rewardHistory: [
      {
        id: 'rh-1',
        date: '2026-12-22T14:20:00Z',
        points: 325,
        type: 'earn',
        label: { bn: 'অর্ডার AK-2027-9041 থেকে ক্যাশব্যাক', en: 'Purchase reward from AK-2027-9041' },
      },
      {
        id: 'rh-0',
        date: '2026-12-15T10:00:00Z',
        points: 100,
        type: 'bonus',
        label: { bn: 'নতুন অ্যাকাউন্ট ওয়েলকাম বোনাস', en: 'New account welcome bonus' },
      },
    ],
  },
  {
    id: 'cust-demo-2',
    name: 'Nadia Chowdhury',
    phone: '01819445566',
    email: 'nadia@akash.com',
    password: '1234',
    address: 'Agrabad C/A, Chattogram',
    city: 'outside',
    points: 680,
    totalSpent: 7540,
    joinedAt: '2026-12-12T09:30:00Z',
    rewardHistory: [
      {
        id: 'rh-2',
        date: '2026-12-20T09:45:00Z',
        points: 380,
        type: 'earn',
        label: { bn: 'অর্ডার AK-2027-8812 থেকে ক্যাশব্যাক', en: 'Purchase reward from AK-2027-8812' },
      },
      {
        id: 'rh-3',
        date: '2026-12-14T11:00:00Z',
        points: 200,
        type: 'bonus',
        label: { bn: 'VIP লয়্যালটি বোনাস', en: 'VIP loyalty bonus' },
      },
      {
        id: 'rh-4',
        date: '2026-12-12T09:30:00Z',
        points: 100,
        type: 'bonus',
        label: { bn: 'নতুন অ্যাকাউন্ট ওয়েলকাম বোনাস', en: 'New account welcome bonus' },
      },
    ],
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function darkenHex(hex, percent = 14) {
  try {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return hex;
    const num = parseInt(clean, 16);
    const r = Math.max(0, Math.round(((num >> 16) & 255) * (1 - percent / 100)));
    const g = Math.max(0, Math.round(((num >> 8) & 255) * (1 - percent / 100)));
    const b = Math.max(0, Math.round((num & 255) * (1 - percent / 100)));
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  } catch {
    return hex;
  }
}

function hexToGlow(hex) {
  try {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, 0.24)`;
  } catch {
    return 'rgba(255, 84, 22, 0.22)';
  }
}

export function getLoyaltyTier(points = 0) {
  if (points >= 3000) return { id: 'platinum', bn: 'প্ল্যাটিনাম VIP', en: 'Platinum VIP', next: null, color: 'text-violet-700 bg-violet-50 border-violet-200' };
  if (points >= 1500) return { id: 'gold', bn: 'গোল্ড মেম্বার', en: 'Gold Member', next: 3000, color: 'text-amber-700 bg-amber-50 border-amber-200' };
  if (points >= 500) return { id: 'silver', bn: 'সিলভার মেম্বার', en: 'Silver Member', next: 1500, color: 'text-slate-700 bg-slate-100 border-slate-300' };
  return { id: 'bronze', bn: 'ব্রোঞ্জ মেম্বার', en: 'Bronze Member', next: 500, color: 'text-[#B93506] bg-[#FFF2EC] border-orange-200' };
}

export function StoreProvider({ children }) {
  const [lang, setLang] = useState(() => readStorage(STORAGE_KEYS.lang, 'bn'));
  const [activeView, setActiveView] = useState(() => getInitialViewFromUrl()); // 'store' | 'admin' | 'account' | 'checkout' | 'open-shop'
  const isPreviewFrame = isPreviewIframeUrl();
  const [viewportMode, setViewportMode] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'

  const [tenants, setTenants] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.tenants, INITIAL_TENANTS);
    const savedIds = new Set(saved.map((item) => item.id));
    const missingPreseeded = INITIAL_TENANTS.filter((item) => !savedIds.has(item.id));
    return missingPreseeded.length > 0 ? [...saved, ...missingPreseeded] : saved;
  });

  const [activeTenantId, setActiveTenantId] = useState(() => {
    const urlSlug = getShopSlugFromUrl();
    const savedTenants = readStorage(STORAGE_KEYS.tenants, INITIAL_TENANTS);
    const allKnown = [
      ...savedTenants,
      ...INITIAL_TENANTS.filter((t0) => !savedTenants.some((st) => st.id === t0.id)),
    ];
    if (urlSlug) {
      const matched = allKnown.find((tn) => tn.slug.toLowerCase() === urlSlug);
      if (matched) return matched.id;
    }
    return readStorage(STORAGE_KEYS.activeTenantId, 'tenant-main');
  });

  const [productsByTenant, setProductsByTenant] = useState(() => {
    const savedMap = readStorage(STORAGE_KEYS.productsByTenant, {});
    return {
      ...INITIAL_PRODUCTS_BY_TENANT,
      ...savedMap,
    };
  });

  const activeTenant = useMemo(
    () => tenants.find((tn) => tn.id === activeTenantId) || tenants[0],
    [tenants, activeTenantId]
  );

  const products = useMemo(
    () => productsByTenant[activeTenant?.id] || initialProducts,
    [productsByTenant, activeTenant?.id]
  );

  const setProducts = (updater) => {
    const tid = activeTenant?.id || 'tenant-main';
    setProductsByTenant((prev) => {
      const currentList = prev[tid] || initialProducts;
      const nextList = typeof updater === 'function' ? updater(currentList) : updater;
      return { ...prev, [tid]: nextList };
    });
  };

  const activeShopConfig = useMemo(
    () => NICHE_CONFIG[activeTenant?.niche] || NICHE_CONFIG.gadgets,
    [activeTenant?.niche]
  );

  const activeCategories = activeShopConfig.categories;

  const getCategoryLabel = (catId) => {
    const found = activeCategories.find((c) => c.id === catId);
    if (found) return found[lang] || found.en;
    for (const cfg of Object.values(NICHE_CONFIG)) {
      const m = cfg.categories.find((c) => c.id === catId);
      if (m) return m[lang] || m.en;
    }
    return translations[lang]?.categories?.[catId] || catId;
  };

  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, initialDemoOrders));
  const [customers, setCustomers] = useState(() => readStorage(STORAGE_KEYS.customers, INITIAL_DEMO_CUSTOMERS));
  const [currentCustomerId, setCurrentCustomerId] = useState(() =>
    readStorage(STORAGE_KEYS.currentCustomerId, null)
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() =>
    readStorage(STORAGE_KEYS.adminAuth, false)
  );
  const [storeSettings, setStoreSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...readStorage(STORAGE_KEYS.settings, {}),
  }));
  const [themeConfig, setThemeConfig] = useState(() => {
    const urlSlug = getShopSlugFromUrl();
    const savedTheme = { ...DEFAULT_THEME, ...readStorage(STORAGE_KEYS.theme, {}) };
    if (urlSlug) {
      const savedTenants = readStorage(STORAGE_KEYS.tenants, INITIAL_TENANTS);
      const allKnown = [
        ...savedTenants,
        ...INITIAL_TENANTS.filter((t0) => !savedTenants.some((st) => st.id === t0.id)),
      ];
      const matched = allKnown.find((tn) => tn.slug.toLowerCase() === urlSlug);
      const preset = THEME_PRESETS.find((p) => p.id === matched?.themePresetId);
      if (preset) {
        return {
          ...savedTheme,
          presetId: preset.id,
          primaryColor: preset.primary,
          darkColor: preset.dark,
          softColor: preset.soft,
          pageBg: preset.pageBg,
          customBrandBn: '',
          customBrandEn: '',
        };
      }
    }
    return savedTheme;
  });
  const [dynamicPromos, setDynamicPromos] = useState(() =>
    readStorage(STORAGE_KEYS.promos, promoCodes)
  );
  const [announcementConfig, setAnnouncementConfig] = useState(() =>
    readStorage(STORAGE_KEYS.announcement, {
      enabled: true,
      bn: '২০২৭ লঞ্চ অফার: "LAUNCH2027" কোডে ১৫% ছাড় + ৳৫,০০০+ অর্ডারে ফ্রি Pathao/Steadfast ডেলিভারি!',
      en: '2027 Launch Offer: Use "LAUNCH2027" for 15% OFF + Free Pathao/Steadfast Express over ৳5,000!',
    })
  );
  const [supportTickets, setSupportTickets] = useState(() =>
    readStorage(STORAGE_KEYS.tickets, INITIAL_TICKETS)
  );

  const [appliedPromo, setAppliedPromo] = useState(null);
  const [toast, setToast] = useState(null);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [preselectedPlanId, setPreselectedPlanId] = useState(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(25000);
  const [onlyInStock, setOnlyInStock] = useState(false);

  // Modals / Drawers
  const [activeProduct, setActiveProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [trackerOrderId, setTrackerOrderId] = useState('');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [activePolicyTab, setActivePolicyTab] = useState(null); // 'refund' | 'delivery' | 'privacy' | 'terms' | null

  // Boot Meta Pixel & GA4 if configured in Admin Settings or .env
  useEffect(() => {
    initMarketingTrackers({
      metaPixelId: storeSettings.metaPixelId,
      ga4Id: storeSettings.ga4Id,
    });
  }, [storeSettings.metaPixelId, storeSettings.ga4Id]);

  // Deep-link support: auto-open shared ?product=<id> URL on initial load
  useEffect(() => {
    const pid = getProductIdFromUrl();
    if (!pid || !products?.length) return;
    const matched = products.find((p) => p.id === pid);
    if (matched) setActiveProduct(matched);
  }, [activeTenant?.id]);

  // Track product view + keep shareable ?product= URL in sync
  useEffect(() => {
    if (activeProduct) {
      trackCommerceEvent('view_item', {
        value: activeProduct.price,
        content_ids: [activeProduct.id],
        content_name: activeProduct.name?.en || activeProduct.name?.bn,
      });
    }
    try {
      const url = new URL(window.location.href);
      if (activeProduct?.id) url.searchParams.set('product', activeProduct.id);
      else url.searchParams.delete('product');
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API restrictions
    }
  }, [activeProduct]);

  const buildProductShareUrl = (productId) => {
    try {
      const url = new URL(buildLiveShopUrl(activeTenant?.slug), window.location.href);
      if (productId) url.searchParams.set('product', productId);
      return url.toString();
    } catch {
      return `?shop=${activeTenant?.slug || 'book-shop'}&product=${productId}`;
    }
  };

  // Merge active tenant shop name (or custom brand override) cleanly into translations
  const t = useMemo(() => {
    const base = translations[lang];
    const customName = lang === 'bn' ? themeConfig.customBrandBn : themeConfig.customBrandEn;
    if (customName?.trim()) return { ...base, brandName: customName.trim() };
    if (activeTenant) {
      return {
        ...base,
        brandName: lang === 'bn' ? activeTenant.nameBn : activeTenant.nameEn,
      };
    }
    return base;
  }, [lang, themeConfig.customBrandBn, themeConfig.customBrandEn, activeTenant]);

  const currentCustomer = useMemo(
    () => customers.find((c) => c.id === currentCustomerId) || null,
    [customers, currentCustomerId]
  );

  // Apply live CSS Theme Variables whenever themeConfig changes
  useEffect(() => {
    const root = document.documentElement;
    const radiusMap = { sharp: '10px', rounded: '24px', soft: '32px' };
    root.style.setProperty('--brand-primary', themeConfig.primaryColor);
    root.style.setProperty('--brand-primary-dark', themeConfig.darkColor || darkenHex(themeConfig.primaryColor));
    root.style.setProperty('--brand-soft', themeConfig.softColor);
    root.style.setProperty('--brand-glow', hexToGlow(themeConfig.primaryColor));
    root.style.setProperty('--page-bg', themeConfig.pageBg);
    root.style.setProperty('--card-radius', radiusMap[themeConfig.cardRadius] || '24px');
    localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(themeConfig));
  }, [themeConfig]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.productsByTenant, JSON.stringify(productsByTenant));
    } catch {
      // Ignore quota exceeded if user uploads very large image
    }
  }, [productsByTenant]);

  // Keep browser document.title & ?shop=<slug> URL synced with active shop
  useEffect(() => {
    if (!activeTenant) return;
    document.title = `${lang === 'bn' ? activeTenant.nameBn : activeTenant.nameEn} — Akash 2027`;
    syncBrowserUrlToTenant(activeTenant);
  }, [activeTenant, lang]);

  // Handle browser back/forward URL navigation between ?shop=<slug> stores
  useEffect(() => {
    const onPopState = () => {
      const slug = getShopSlugFromUrl();
      const target = slug
        ? tenants.find((tn) => tn.slug.toLowerCase() === slug)
        : tenants.find((tn) => tn.id === 'tenant-main');
      if (target && target.id !== activeTenantId) {
        setActiveTenantId(target.id);
        setSelectedCategory('all');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [tenants, activeTenantId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.currentCustomerId, JSON.stringify(currentCustomerId));
  }, [currentCustomerId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.adminAuth, JSON.stringify(isAdminAuthenticated));
  }, [isAdminAuthenticated]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(storeSettings));
  }, [storeSettings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.promos, JSON.stringify(dynamicPromos));
  }, [dynamicPromos]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.announcement, JSON.stringify(announcementConfig));
  }, [announcementConfig]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.tickets, JSON.stringify(supportTickets));
  }, [supportTickets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.tenants, JSON.stringify(tenants));
  }, [tenants]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.activeTenantId, JSON.stringify(activeTenantId));
  }, [activeTenantId]);

  const showToast = (message, tone = 'success') => {
    setToast({ id: Date.now(), message, tone });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  };

  const toggleLang = () => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'));

  const switchView = (view) => {
    if (view === 'account' && !currentCustomer) {
      setIsAuthModalOpen(true);
      return;
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openShopWithPlan = (planId = null) => {
    setPreselectedPlanId(planId);
    switchView('open-shop');
  };

  // ==================== THEME HELPERS ====================
  const applyThemePreset = (presetId) => {
    const preset = THEME_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setThemeConfig((prev) => ({
      ...prev,
      presetId: preset.id,
      primaryColor: preset.primary,
      darkColor: preset.dark,
      softColor: preset.soft,
      pageBg: preset.pageBg,
    }));
    showToast(
      lang === 'bn'
        ? `"${preset.name.bn}" থিম অ্যাপ্লাই হয়েছে!`
        : `Applied "${preset.name.en}" theme!`
    );
  };

  const updateTheme = (partial) => {
    setThemeConfig((prev) => {
      const next = { ...prev, ...partial };
      if (partial.primaryColor) {
        next.presetId = 'custom';
        next.darkColor = darkenHex(partial.primaryColor, 14);
      }
      return next;
    });
  };

  const resetTheme = () => {
    setThemeConfig(DEFAULT_THEME);
    showToast(lang === 'bn' ? 'ডিফল্ট ডিজাইন রিস্টোর হয়েছে' : 'Default design restored', 'info');
  };

  // ==================== CUSTOMER AUTH & REWARDS ====================
  const registerCustomer = ({ name, phone, email, password, address = '', city = 'dhaka' }) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim().replace(/\s+/g, '');
    const exists = customers.find(
      (c) =>
        (cleanEmail && c.email.toLowerCase() === cleanEmail) ||
        (cleanPhone && c.phone === cleanPhone)
    );
    if (exists) {
      return {
        ok: false,
        message:
          lang === 'bn'
            ? 'এই ইমেইল বা ফোন নম্বরে আগে থেকেই অ্যাকাউন্ট আছে! অনুগ্রহ করে লগইন করুন।'
            : 'An account with this email or phone already exists. Please log in.',
      };
    }

    const bonus = Math.max(0, Math.round(Number(storeSettings.signupBonusPoints) || 100));
    const newCustomer = {
      id: `cust-${Date.now()}`,
      name: name.trim(),
      phone: cleanPhone,
      email: cleanEmail,
      password,
      address: address.trim(),
      city,
      points: bonus,
      totalSpent: 0,
      joinedAt: new Date().toISOString(),
      rewardHistory: [
        {
          id: `rh-${Date.now()}`,
          date: new Date().toISOString(),
          points: bonus,
          type: 'bonus',
          label: {
            bn: `নতুন অ্যাকাউন্ট ওয়েলকাম বোনাস (+${bonus} পয়েন্ট)`,
            en: `New account welcome bonus (+${bonus} pts)`,
          },
        },
      ],
    };

    setCustomers((prev) => [newCustomer, ...prev]);
    setCurrentCustomerId(newCustomer.id);
    setIsAuthModalOpen(false);
    showToast(
      lang === 'bn'
        ? `স্বাগতম ${newCustomer.name}! +${bonus} রিওয়ার্ড পয়েন্ট বোনাস পেয়েছেন!`
        : `Welcome ${newCustomer.name}! You earned +${bonus} Welcome Reward Points!`
    );
    return { ok: true, customer: newCustomer };
  };

  const loginCustomer = ({ identifier, password }) => {
    const q = identifier.trim().toLowerCase();
    const match = customers.find(
      (c) =>
        (c.email.toLowerCase() === q || c.phone.toLowerCase() === q) &&
        c.password === password
    );
    if (!match) {
      return {
        ok: false,
        message:
          lang === 'bn'
            ? 'ইমেইল/ফোন অথবা পাসওয়ার্ড সঠিক নয়। ডেমো অ্যাকাউন্ট ব্যবহার করে দেখুন!'
            : 'Invalid email/phone or password. Try the 1-click Demo Customer login!',
      };
    }
    setCurrentCustomerId(match.id);
    setIsAuthModalOpen(false);
    showToast(
      lang === 'bn'
        ? `স্বাগতম ${match.name}! আপনার রিওয়ার্ড ব্যালেন্স: ${match.points} পয়েন্ট`
        : `Welcome back, ${match.name}! Balance: ${match.points} pts`
    );
    return { ok: true, customer: match };
  };

  const loginDemoCustomer = () => {
    const demo = customers.find((c) => c.id === 'cust-demo-1') || customers[0];
    if (demo) {
      setCurrentCustomerId(demo.id);
      setIsAuthModalOpen(false);
      showToast(
        lang === 'bn'
          ? `ডেমো কাস্টমার লগইন সফল (${demo.points} রিওয়ার্ড পয়েন্ট)`
          : `Logged in as ${demo.name} (${demo.points} pts)`
      );
    }
  };

  const logoutCustomer = () => {
    setCurrentCustomerId(null);
    if (activeView === 'account') setActiveView('store');
    showToast(lang === 'bn' ? 'সফলভাবে লগআউট হয়েছেন' : 'Logged out successfully', 'info');
  };

  const giftBonusPoints = (customerId, amount = 50, reasonBn = 'অ্যাডমিন স্পেশাল রিওয়ার্ড বোনাস', reasonEn = 'Admin special reward bonus') => {
    const pts = Math.max(1, Math.round(Number(amount) || 50));
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? {
              ...c,
              points: c.points + pts,
              rewardHistory: [
                {
                  id: `rh-${Date.now()}`,
                  date: new Date().toISOString(),
                  points: pts,
                  type: 'bonus',
                  label: { bn: reasonBn, en: reasonEn },
                },
                ...(c.rewardHistory || []),
              ],
            }
          : c
      )
    );
    showToast(
      lang === 'bn' ? `+${pts} রিওয়ার্ড পয়েন্ট যোগ করা হয়েছে!` : `Gifted +${pts} reward points!`
    );
  };

  // ==================== ADMIN AUTH ====================
  const loginAdmin = (email, pin) => {
    const ok =
      (email.trim().toLowerCase() === 'admin@akashgadgethouse.com' ||
        email.trim().toLowerCase() === 'admin') &&
      pin.trim() === '2027';
    if (!ok) {
      return {
        ok: false,
        message:
          lang === 'bn'
            ? 'সঠিক অ্যাডমিন ইমেইল (admin@akashgadgethouse.com) এবং পিন (2027) দিন।'
            : 'Use admin@akashgadgethouse.com and PIN 2027 (or click Demo Admin).',
      };
    }
    setIsAdminAuthenticated(true);
    showToast(lang === 'bn' ? 'অ্যাডমিন প্যানেল আনলক হয়েছে!' : 'Admin Panel unlocked!');
    return { ok: true };
  };

  const loginDemoAdmin = () => {
    setIsAdminAuthenticated(true);
    showToast(lang === 'bn' ? 'অ্যাডমিন প্যানেল চালু হয়েছে!' : 'Admin Panel ready!');
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    setActiveView('store');
    showToast(lang === 'bn' ? 'অ্যাডমিন লগআউট সম্পন্ন' : 'Admin logged out', 'info');
  };

  // ==================== CART, PROMOS & STRICT ACCOUNTING ====================
  const addToCart = (product, quantity = 1, colorObj = null) => {
    if (product.stock <= 0) return;
    const safeQty = Math.max(1, Math.round(Number(quantity) || 1));
    const chosenColor = colorObj || product.colors?.[0] || { id: 'default', name: { bn: 'স্ট্যান্ডার্ড', en: 'Standard' } };
    const cartKey = `${product.id}__${chosenColor.id}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: Math.min(product.stock, item.quantity + safeQty) }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          price: Math.round(Number(product.price) || 0),
          image: product.image,
          color: chosenColor.name,
          quantity: Math.min(product.stock, safeQty),
          maxStock: product.stock,
        },
      ];
    });

    showToast(
      lang === 'bn'
        ? `"${product.name.bn}" কার্টে যোগ হয়েছে`
        : `Added "${product.name.en}" to cart`
    );
    trackCommerceEvent('add_to_cart', {
      value: Math.round(Number(product.price) || 0) * safeQty,
      content_ids: [product.id],
      content_name: product.name?.en || product.name?.bn,
    });
  };

  const updateCartQuantity = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: Math.max(0, Math.min(item.maxStock || 20, item.quantity + delta)) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(
        exists
          ? lang === 'bn'
            ? 'পছন্দের তালিকা থেকে সরানো হয়েছে'
            : 'Removed from wishlist'
          : lang === 'bn'
            ? 'পছন্দের তালিকায় যুক্ত হয়েছে'
            : 'Saved to wishlist',
        'info'
      );
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + Math.round(item.price) * Math.round(item.quantity), 0),
    [cart]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + Math.round(item.quantity), 0), [cart]);

  const applyPromoCode = (codeInput) => {
    const code = codeInput.trim().toUpperCase();
    const rule = dynamicPromos[code];
    if (!rule) {
      return { ok: false, message: t.cart.promoInvalid };
    }
    if (subtotal < (rule.minOrder || 0)) {
      return {
        ok: false,
        message:
          lang === 'bn'
            ? `এই কোডটি কমপক্ষে ৳${rule.minOrder} অর্ডারে প্রযোজ্য`
            : `Minimum order of ৳${rule.minOrder} required for ${code}`,
      };
    }
    setAppliedPromo({ code, ...rule });
    showToast(t.cart.promoApplied);
    return { ok: true, message: t.cart.promoApplied };
  };

  const addPromoCode = ({ code, type, value, minOrder = 0 }) => {
    const clean = code.trim().toUpperCase().replace(/\s+/g, '');
    if (!clean) return;
    const numericVal = Math.max(0, Math.round(Number(value) || 0));
    const label =
      type === 'percent'
        ? `${numericVal}% OFF`
        : type === 'flat'
          ? `৳${numericVal} OFF`
          : 'Free Shipping';
    setDynamicPromos((prev) => ({
      ...prev,
      [clean]: { type, value: numericVal, minOrder: Math.max(0, Math.round(Number(minOrder) || 0)), label },
    }));
    showToast(lang === 'bn' ? `নতুন কুপন "${clean}" চালু হয়েছে!` : `Coupon "${clean}" created!`);
  };

  const deletePromoCode = (code) => {
    setDynamicPromos((prev) => {
      const copy = { ...prev };
      delete copy[code];
      return copy;
    });
    showToast(lang === 'bn' ? `কুপন "${code}" মুছে ফেলা হয়েছে` : `Coupon "${code}" deleted`, 'info');
  };

  const toggleTicketStatus = (ticketId, replyText = '') => {
    setSupportTickets((prev) =>
      prev.map((tk) =>
        tk.id === ticketId
          ? {
              ...tk,
              status: tk.status === 'open' ? 'resolved' : 'open',
              reply: replyText || tk.reply,
            }
          : tk
      )
    );
    showToast(lang === 'bn' ? 'সাপোর্ট টিকিট আপডেট হয়েছে' : 'Support ticket updated', 'info');
  };

  const clearPromo = () => setAppliedPromo(null);

  const discount = useMemo(() => {
    if (!appliedPromo || subtotal === 0) return 0;
    if (subtotal < (appliedPromo.minOrder || 0)) return 0;
    if (appliedPromo.type === 'percent') {
      return Math.min(subtotal, Math.round((subtotal * appliedPromo.value) / 100));
    }
    if (appliedPromo.type === 'flat') return Math.min(subtotal, Math.round(appliedPromo.value));
    return 0;
  }, [appliedPromo, subtotal]);

  const calcShipping = (city = 'dhaka') => {
    if (subtotal === 0) return 0;
    const threshold = Math.max(0, Math.round(Number(storeSettings.freeShipThreshold) || 5000));
    if (subtotal >= threshold || appliedPromo?.type === 'freeship') return 0;
    return city === 'dhaka'
      ? Math.max(0, Math.round(Number(storeSettings.dhakaShipping) || 80))
      : Math.max(0, Math.round(Number(storeSettings.outsideShipping) || 140));
  };

  const calcRewardEarn = (payableTotal) => {
    if (payableTotal <= 0) return 0;
    const rate = Math.max(0, Math.min(25, Number(storeSettings.rewardRatePercent) || 5));
    return Math.max(0, Math.round((payableTotal * rate) / 100));
  };

  // ==================== EXACT LIVE FINANCIAL ACCOUNTING SUMMARY ====================
  const financialSummary = useMemo(() => {
    let grossSubtotal = 0;
    let totalPromoDiscounts = 0;
    let totalRewardRedeemed = 0;
    let totalShippingCollected = 0;
    let netRevenue = 0;
    let totalPointsIssued = 0;
    let totalUnitsSold = 0;
    const byPayment = { bkash: 0, nagad: 0, card: 0, cod: 0 };

    orders.forEach((o) => {
      const sub = Math.round(Number(o.subtotal) || 0);
      const disc = Math.round(Number(o.discount) || 0);
      const red = Math.round(Number(o.redeemedPoints) || 0);
      const ship = Math.round(Number(o.shipping) || 0);
      const exactTotal = Math.max(0, sub - disc + ship - red);
      const recordedTotal = Math.round(Number(o.total) || exactTotal);

      grossSubtotal += sub;
      totalPromoDiscounts += disc;
      totalRewardRedeemed += red;
      totalShippingCollected += ship;
      netRevenue += recordedTotal;
      totalPointsIssued += Math.round(Number(o.earnedPoints) || 0);
      totalUnitsSold += (o.items || []).reduce((acc, i) => acc + Math.round(Number(i.quantity) || 0), 0);

      const pm = (o.paymentMethod || 'cod').toLowerCase();
      if (byPayment[pm] !== undefined) byPayment[pm] += recordedTotal;
      else byPayment.cod += recordedTotal;
    });

    const marginPct = Math.max(5, Math.min(80, Number(storeSettings.profitMarginPercent) || 28));
    const productNetSales = Math.max(0, grossSubtotal - totalPromoDiscounts - totalRewardRedeemed);
    const estimatedProfit = Math.round((productNetSales * marginPct) / 100);
    const totalInventoryUnits = products.reduce((sum, p) => sum + Math.max(0, Math.round(Number(p.stock) || 0)), 0);
    const totalInventoryValue = products.reduce(
      (sum, p) => sum + Math.round(Number(p.price) || 0) * Math.max(0, Math.round(Number(p.stock) || 0)),
      0
    );
    const outstandingRewardLiability = customers.reduce(
      (sum, c) => sum + Math.max(0, Math.round(Number(c.points) || 0)),
      0
    );

    return {
      grossSubtotal,
      totalPromoDiscounts,
      totalRewardRedeemed,
      totalDiscountsCombined: totalPromoDiscounts + totalRewardRedeemed,
      totalShippingCollected,
      netRevenue,
      avgOrderValue: orders.length > 0 ? Math.round(netRevenue / orders.length) : 0,
      estimatedProfit,
      marginPct,
      totalUnitsSold,
      totalPointsIssued,
      outstandingRewardLiability,
      totalInventoryUnits,
      totalInventoryValue,
      byPayment,
    };
  }, [orders, products, customers, storeSettings.profitMarginPercent]);

  // ==================== PLACE ORDER + REWARD POINTS ====================
  const placeOrder = ({ customer, paymentMethod, paymentMeta, useRewardPoints = false }) => {
    const shipping = calcShipping(customer.city);
    const beforeRewardTotal = Math.max(0, subtotal - discount + shipping);
    const maxRedeemable = currentCustomer
      ? Math.min(currentCustomer.points, Math.floor(beforeRewardTotal * 0.5))
      : 0;
    const redeemedPoints = useRewardPoints && currentCustomer ? maxRedeemable : 0;
    const total = Math.max(0, beforeRewardTotal - redeemedPoints);
    const earnedPoints = currentCustomer ? calcRewardEarn(total) : 0;

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `AK-2027-${randomNum}`;

    const newOrder = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customerId: currentCustomer?.id || null,
      customer,
      paymentMethod,
      paymentMeta,
      statusIndex: 0,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: Math.round(item.price),
        quantity: Math.round(item.quantity),
        color: item.color[lang] || item.color.en,
        image: item.image,
      })),
      subtotal,
      discount,
      redeemedPoints,
      earnedPoints,
      shipping,
      total,
    };

    setProducts((prev) =>
      prev.map((prod) => {
        const orderedQty = cart
          .filter((item) => item.id === prod.id)
          .reduce((acc, i) => acc + i.quantity, 0);
        return orderedQty > 0 ? { ...prod, stock: Math.max(0, prod.stock - orderedQty) } : prod;
      })
    );

    if (currentCustomer) {
      setCustomers((prev) =>
        prev.map((c) => {
          if (c.id !== currentCustomer.id) return c;
          const newHistory = [...(c.rewardHistory || [])];
          if (redeemedPoints > 0) {
            newHistory.unshift({
              id: `rh-red-${Date.now()}`,
              date: new Date().toISOString(),
              points: -redeemedPoints,
              type: 'redeem',
              label: {
                bn: `অর্ডার ${orderId}-এ রিওয়ার্ড ব্যবহার`,
                en: `Redeemed on order ${orderId}`,
              },
            });
          }
          if (earnedPoints > 0) {
            newHistory.unshift({
              id: `rh-earn-${Date.now() + 1}`,
              date: new Date().toISOString(),
              points: earnedPoints,
              type: 'earn',
              label: {
                bn: `অর্ডার ${orderId} থেকে রিওয়ার্ড অর্জন`,
                en: `Earned from order ${orderId}`,
              },
            });
          }
          return {
            ...c,
            address: customer.address || c.address,
            city: customer.city || c.city,
            points: Math.max(0, c.points - redeemedPoints + earnedPoints),
            totalSpent: (c.totalSpent || 0) + total,
            rewardHistory: newHistory,
          };
        })
      );
    }

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setAppliedPromo(null);

    // Cloud DB sync (automatically runs when Supabase .env keys are configured) + Ads Purchase Event
    syncOrderToCloud(newOrder, activeTenant?.id || 'tenant-main');
    trackCommerceEvent('purchase', {
      value: total,
      transaction_id: orderId,
      content_ids: newOrder.items.map((i) => i.id),
      content_name: newOrder.items.map((i) => i.name?.en || i.name?.bn).join(', '),
    });

    return newOrder;
  };

  const advanceOrderStatus = (orderId) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, statusIndex: Math.min(3, order.statusIndex + 1) }
          : order
      )
    );
    showToast(t.dashboard.statusUpdated, 'info');
  };

  // ==================== MULTI-TENANT SHOP CREATION & SUBSCRIPTION ====================
  const createTenantShop = ({
    shopNameBn,
    shopNameEn,
    slug,
    niche = 'gadgets',
    ownerName,
    ownerEmail,
    ownerPhone,
    planId = 'silver',
    gateway = 'SHURJOPAY',
    themePresetId = 'coral',
  }) => {
    const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId) || SUBSCRIPTION_PLANS[1];
    const cleanSlug =
      (slug || shopNameEn || shopNameBn || 'my-shop')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || `shop-${Math.floor(100 + Math.random() * 900)}`;
    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const now = new Date();
    const yyyymm = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
    const yyyymmdd = `${yyyymm}${String(now.getDate()).padStart(2, '0')}`;

    const newTenant = {
      id: `tenant-${Date.now()}`,
      nameBn: shopNameBn.trim(),
      nameEn: (shopNameEn || shopNameBn).trim(),
      slug: cleanSlug,
      domain: `${cleanSlug}.akashcloud.shop`,
      niche,
      ownerName: ownerName.trim() || 'Merchant Owner',
      ownerEmail: ownerEmail.trim() || 'owner@akashcloud.shop',
      ownerPhone: ownerPhone.trim() || '+880 1700-000000',
      planId: plan.id,
      planPrice: plan.price,
      maxProducts: plan.maxProducts,
      gateway: gateway.toUpperCase(),
      themePresetId,
      invoiceNo: `INV-${yyyymm}-${randomCode}`,
      trxId: `SAAS-${yyyymmdd}-${randomCode}`,
      createdAt: now.toISOString(),
    };

    setTenants((prev) => [newTenant, ...prev]);
    setProductsByTenant((prev) => ({
      ...prev,
      [newTenant.id]: getStarterCatalogByNiche(niche, initialProducts).map((item, idx) => ({
        ...item,
        id: `${cleanSlug}-${idx + 1}`,
      })),
    }));
    setActiveTenantId(newTenant.id);
    setSelectedCategory('all');
    setSearchQuery('');
    setMaxPrice(25000);
    setIsAdminAuthenticated(true);
    syncBrowserUrlToTenant(newTenant);

    // Apply the chosen theme preset & clear old custom override so the new shop name shines immediately!
    const preset = THEME_PRESETS.find((p) => p.id === themePresetId);
    if (preset) {
      setThemeConfig((prev) => ({
        ...prev,
        presetId: preset.id,
        primaryColor: preset.primary,
        darkColor: preset.dark,
        softColor: preset.soft,
        pageBg: preset.pageBg,
        customBrandBn: '',
        customBrandEn: '',
      }));
    }

    showToast(
      lang === 'bn'
        ? `অভিনন্দন! "${newTenant.nameBn}" শপটি সফলভাবে চালু হয়েছে!`
        : `Congratulations! "${newTenant.nameEn}" is now LIVE!`
    );
    return newTenant;
  };

  const switchTenantShop = (tenantId) => {
    const found = tenants.find((tn) => tn.id === tenantId);
    if (!found) return;
    setActiveTenantId(found.id);
    setSelectedCategory('all');
    setSearchQuery('');
    setMaxPrice(25000);
    setOnlyInStock(false);
    syncBrowserUrlToTenant(found);
    const preset = THEME_PRESETS.find((p) => p.id === found.themePresetId);
    if (preset) {
      setThemeConfig((prev) => ({
        ...prev,
        presetId: preset.id,
        primaryColor: preset.primary,
        darkColor: preset.dark,
        softColor: preset.soft,
        pageBg: preset.pageBg,
        customBrandBn: '',
        customBrandEn: '',
      }));
    }
    showToast(
      lang === 'bn'
        ? `সক্রিয় শপ: ${found.nameBn}`
        : `Switched to store: ${found.nameEn}`,
      'info'
    );
  };

  const upgradeTenantPlan = (planId) => {
    const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
    if (!plan || !activeTenant) return;
    setTenants((prev) =>
      prev.map((tn) =>
        tn.id === activeTenant.id
          ? { ...tn, planId: plan.id, planPrice: plan.price, maxProducts: plan.maxProducts }
          : tn
      )
    );
    showToast(
      lang === 'bn'
        ? `প্ল্যান "${plan.name.bn}"-এ আপগ্রেড হয়েছে!`
        : `Upgraded to ${plan.name.en}!`
    );
  };

  // ==================== ADMIN PRODUCT CRUD ====================
  const addNewProduct = ({
    nameBn,
    nameEn,
    price,
    originalPrice,
    stock,
    category,
    image,
    badgeBn,
    badgeEn,
    taglineBn,
    taglineEn,
    descBn,
    descEn,
    highlightsText,
  }) => {
    const maxAllowed = activeTenant?.maxProducts || 99999;
    if (products.length >= maxAllowed) {
      showToast(
        lang === 'bn'
          ? `আপনার বর্তমান প্ল্যানের সীমা (${maxAllowed}টি পণ্য) পূর্ণ হয়েছে! আরও পণ্য যোগ করতে প্ল্যান আপগ্রেড করুন।`
          : `Plan product limit (${maxAllowed} SKUs) reached! Upgrade your plan to add more.`,
        'info'
      );
      return null;
    }
    const fallbackImages = {
      ...NICHE_CONFIG.gadgets.fallbackImages,
      ...NICHE_CONFIG.books.fallbackImages,
      ...NICHE_CONFIG.fashion.fallbackImages,
    };
    const numericPrice = Math.max(1, Math.round(Number(price) || 2990));
    const numericOriginal = Math.round(Number(originalPrice) || Math.round(numericPrice * 1.18));
    const chosenImage = image?.trim() || fallbackImages[category] || activeShopConfig.heroImage;
    const parsedHighlights = (highlightsText || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const newProd = {
      id: `akash-${Date.now()}`,
      category,
      price: numericPrice,
      originalPrice: numericOriginal > numericPrice ? numericOriginal : Math.round(numericPrice * 1.15),
      rating: 5.0,
      reviewCount: 1,
      stock: Math.max(0, Math.round(Number(stock) || 15)),
      image: chosenImage,
      badge: {
        bn: badgeBn?.trim() || 'নতুন সংযোজন',
        en: badgeEn?.trim() || 'Just Launched',
      },
      tags: ['new', '2027'],
      colors: [
        { id: 'obsidian', name: { bn: 'অবসিডিয়ান ব্ল্যাক', en: 'Obsidian Black' }, hex: '#1e293b' },
        { id: 'coral', name: { bn: 'আকাশ কোরাল', en: 'Akash Coral' }, hex: themeConfig.primaryColor },
      ],
      name: { bn: nameBn.trim(), en: (nameEn || nameBn).trim() },
      tagline: {
        bn: taglineBn?.trim() || 'আকাশ গ্যাজেট হাউস ২০২৭ নতুন লঞ্চ — ১২ মাসের অফিসিয়াল ওয়ারেন্টি',
        en: taglineEn?.trim() || 'New 2027 Launch at Akash Gadget House — 12-Month Warranty',
      },
      description: {
        bn:
          descBn?.trim() ||
          'আকাশ গ্যাজেট হাউস-এর প্রিমিয়াম কালেকশনের নতুন সংযোজন। ১ বছরের অফিসিয়াল ওয়ারেন্টি ও সারাদেশে ফাস্ট ডেলিভারি সুবিধা।',
        en:
          (descEn || descBn)?.trim() ||
          'Fresh arrival in the Akash Gadget House 2027 lineup backed by 12-month warranty and express nationwide delivery.',
      },
      highlights: {
        bn:
          parsedHighlights.length > 0
            ? parsedHighlights
            : ['২০২৭ লেটেস্ট ভার্সন', '১২ মাসের অফিসিয়াল ওয়ারেন্টি', '২৪-৪৮ ঘণ্টায় এক্সপ্রেস ডেলিভারি'],
        en:
          parsedHighlights.length > 0
            ? parsedHighlights
            : ['Latest 2027 Hardware Revision', '12-Month Official Warranty', '24–48h Express Nationwide Shipping'],
      },
      specs: [
        { label: { bn: 'এডিশন', en: 'Edition' }, value: '2027 Launch' },
        { label: { bn: 'ওয়ারেন্টি', en: 'Warranty' }, value: '12 Months' },
      ],
      reviews: [],
    };
    setProducts((prev) => [newProd, ...prev]);
    showToast(t.dashboard.addSuccess);
    return newProd;
  };

  const updateProduct = (productId, updates) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        return {
          ...p,
          price: updates.price !== undefined ? Math.max(1, Math.round(Number(updates.price))) : p.price,
          originalPrice:
            updates.originalPrice !== undefined
              ? Math.max(1, Math.round(Number(updates.originalPrice)))
              : p.originalPrice,
          stock: updates.stock !== undefined ? Math.max(0, Math.round(Number(updates.stock))) : p.stock,
          category: updates.category || p.category,
          image: updates.image || p.image,
          name: {
            bn: updates.nameBn ?? p.name.bn,
            en: updates.nameEn ?? p.name.en,
          },
          tagline: {
            bn: updates.taglineBn ?? p.tagline.bn,
            en: updates.taglineEn ?? p.tagline.en,
          },
          description: {
            bn: updates.descBn ?? p.description.bn,
            en: updates.descEn ?? p.description.en,
          },
        };
      })
    );
    showToast(lang === 'bn' ? 'পণ্যের তথ্য আপডেট হয়েছে!' : 'Product updated!');
  };

  const adjustStock = (productId, delta) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p
      )
    );
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((item) => item.id !== productId));
    showToast(lang === 'bn' ? 'পণ্যটি স্টোর থেকে মুছে ফেলা হয়েছে' : 'Product removed from store', 'info');
  };

  const openTrackerWithId = (id = '') => {
    setTrackerOrderId(id);
    setIsTrackerOpen(true);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (p.price > maxPrice) return false;
      if (onlyInStock && p.stock <= 0) return false;
      if (q) {
        const hay = `${p.name.bn} ${p.name.en} ${p.tagline.bn} ${p.tagline.en} ${p.category} ${(p.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [products, selectedCategory, maxPrice, onlyInStock, searchQuery, sortBy]);

  const value = {
    lang,
    t,
    toggleLang,
    activeView,
    setActiveView,
    switchView,
    themeConfig,
    applyThemePreset,
    updateTheme,
    resetTheme,
    isCustomizerOpen,
    setIsCustomizerOpen,
    products,
    productsByTenant,
    filteredProducts,
    activeShopConfig,
    activeCategories,
    getCategoryLabel,
    getLiveShopUrl: buildLiveShopUrl,
    cart,
    cartCount,
    subtotal,
    discount,
    appliedPromo,
    applyPromoCode,
    clearPromo,
    dynamicPromos,
    addPromoCode,
    deletePromoCode,
    announcementConfig,
    setAnnouncementConfig,
    supportTickets,
    toggleTicketStatus,
    tenants,
    activeTenant,
    createTenantShop,
    switchTenantShop,
    upgradeTenantPlan,
    preselectedPlanId,
    setPreselectedPlanId,
    openShopWithPlan,
    calcShipping,
    calcRewardEarn,
    financialSummary,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    wishlist,
    toggleWishlist,
    orders,
    placeOrder,
    advanceOrderStatus,
    addNewProduct,
    updateProduct,
    adjustStock,
    deleteProduct,
    customers,
    currentCustomer,
    registerCustomer,
    loginCustomer,
    loginDemoCustomer,
    logoutCustomer,
    giftBonusPoints,
    isAdminAuthenticated,
    loginAdmin,
    loginDemoAdmin,
    logoutAdmin,
    storeSettings,
    setStoreSettings,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    maxPrice,
    setMaxPrice,
    onlyInStock,
    setOnlyInStock,
    activeProduct,
    setActiveProduct,
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen: activeView === 'checkout',
    setIsCheckoutOpen: (open) => {
      if (open) {
        setIsCartOpen(false);
        setActiveProduct(null);
        switchView('checkout');
      } else if (activeView === 'checkout') {
        switchView('store');
      }
    },
    isTrackerOpen,
    setIsTrackerOpen,
    trackerOrderId,
    openTrackerWithId,
    isAuthModalOpen,
    setIsAuthModalOpen,
    isDashboardOpen: activeView === 'admin',
    setIsDashboardOpen: (open) => switchView(open ? 'admin' : 'store'),
    isAiOpen,
    setIsAiOpen,
    activePolicyTab,
    setActivePolicyTab,
    buildProductShareUrl,
    isCloudConfigured,
    viewportMode,
    setViewportMode,
    isPreviewFrame,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
