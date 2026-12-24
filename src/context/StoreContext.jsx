import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialDemoOrders, initialProducts, promoCodes } from '../data/products';
import { translations } from '../data/translations';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  lang: 'akash_gh_2027_lang',
  cart: 'akash_gh_2027_cart',
  wishlist: 'akash_gh_2027_wishlist',
  orders: 'akash_gh_2027_orders_v2',
  products: 'akash_gh_2027_products_48_v2',
  customers: 'akash_gh_2027_customers_v1',
  currentCustomerId: 'akash_gh_2027_current_customer_v1',
  adminAuth: 'akash_gh_2027_admin_auth_v1',
  settings: 'akash_gh_2027_settings_v1',
};

const DEFAULT_SETTINGS = {
  dhakaShipping: 80,
  outsideShipping: 140,
  freeShipThreshold: 5000,
  rewardRatePercent: 5, // 5% of total spent -> reward points (1 pt = ৳1)
  signupBonusPoints: 100,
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

export function getLoyaltyTier(points = 0) {
  if (points >= 3000) return { id: 'platinum', bn: 'প্ল্যাটিনাম VIP', en: 'Platinum VIP', next: null, color: 'text-violet-700 bg-violet-50 border-violet-200' };
  if (points >= 1500) return { id: 'gold', bn: 'গোল্ড মেম্বার', en: 'Gold Member', next: 3000, color: 'text-amber-700 bg-amber-50 border-amber-200' };
  if (points >= 500) return { id: 'silver', bn: 'সিলভার মেম্বার', en: 'Silver Member', next: 1500, color: 'text-slate-700 bg-slate-100 border-slate-300' };
  return { id: 'bronze', bn: 'ব্রোঞ্জ মেম্বার', en: 'Bronze Member', next: 500, color: 'text-[#B93506] bg-[#FFF2EC] border-orange-200' };
}

export function StoreProvider({ children }) {
  const [lang, setLang] = useState(() => readStorage(STORAGE_KEYS.lang, 'bn'));
  const [activeView, setActiveView] = useState('store'); // 'store' | 'admin' | 'account'

  const [products, setProducts] = useState(() => readStorage(STORAGE_KEYS.products, initialProducts));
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
  const [storeSettings, setStoreSettings] = useState(() =>
    readStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );

  const [appliedPromo, setAppliedPromo] = useState(null);
  const [toast, setToast] = useState(null);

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

  const t = translations[lang];

  const currentCustomer = useMemo(
    () => customers.find((c) => c.id === currentCustomerId) || null,
    [customers, currentCustomerId]
  );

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
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // Ignore quota exceeded if user uploads very large image
    }
  }, [products]);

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

    const bonus = Number(storeSettings.signupBonusPoints) || 100;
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
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? {
              ...c,
              points: c.points + amount,
              rewardHistory: [
                {
                  id: `rh-${Date.now()}`,
                  date: new Date().toISOString(),
                  points: amount,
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
      lang === 'bn' ? `+${amount} রিওয়ার্ড পয়েন্ট যোগ করা হয়েছে!` : `Gifted +${amount} reward points!`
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

  // ==================== CART & PROMOS ====================
  const addToCart = (product, quantity = 1, colorObj = null) => {
    if (product.stock <= 0) return;
    const chosenColor = colorObj || product.colors?.[0] || { id: 'default', name: { bn: 'স্ট্যান্ডার্ড', en: 'Standard' } };
    const cartKey = `${product.id}__${chosenColor.id}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          color: chosenColor.name,
          quantity,
          maxStock: product.stock,
        },
      ];
    });

    showToast(
      lang === 'bn'
        ? `"${product.name.bn}" কার্টে যোগ হয়েছে`
        : `Added "${product.name.en}" to cart`
    );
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

  const applyPromoCode = (codeInput) => {
    const code = codeInput.trim().toUpperCase();
    const rule = promoCodes[code];
    if (!rule) {
      return { ok: false, message: t.cart.promoInvalid };
    }
    if (subtotal < rule.minOrder) {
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

  const clearPromo = () => setAppliedPromo(null);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const discount = useMemo(() => {
    if (!appliedPromo || subtotal === 0) return 0;
    if (appliedPromo.type === 'percent') return Math.round((subtotal * appliedPromo.value) / 100);
    if (appliedPromo.type === 'flat') return Math.min(subtotal, appliedPromo.value);
    return 0;
  }, [appliedPromo, subtotal]);

  const calcShipping = (city = 'dhaka') => {
    if (subtotal === 0) return 0;
    if (subtotal >= storeSettings.freeShipThreshold || appliedPromo?.type === 'freeship') return 0;
    return city === 'dhaka' ? storeSettings.dhakaShipping : storeSettings.outsideShipping;
  };

  const calcRewardEarn = (payableTotal) => {
    if (payableTotal <= 0) return 0;
    const rate = Number(storeSettings.rewardRatePercent) || 5;
    return Math.max(10, Math.round((payableTotal * rate) / 100));
  };

  // ==================== PLACE ORDER + REWARD POINTS ====================
  const placeOrder = ({ customer, paymentMethod, paymentMeta, useRewardPoints = false }) => {
    const shipping = calcShipping(customer.city);
    const beforeRewardTotal = Math.max(0, subtotal - discount + shipping);
    const maxRedeemable = currentCustomer ? Math.min(currentCustomer.points, Math.floor(beforeRewardTotal * 0.5)) : 0;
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
        price: item.price,
        quantity: item.quantity,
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

    // Deduct stock
    setProducts((prev) =>
      prev.map((prod) => {
        const orderedQty = cart
          .filter((item) => item.id === prod.id)
          .reduce((acc, i) => acc + i.quantity, 0);
        return orderedQty > 0 ? { ...prod, stock: Math.max(0, prod.stock - orderedQty) } : prod;
      })
    );

    // Credit & debit Customer Reward Points if logged in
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
    const fallbackImages = {
      wearables: './images/earbuds-ai.jpg',
      'smart-home': './images/desk-lamp.jpg',
      'desk-tech': './images/mech-keyboard.jpg',
      'eco-wellness': './images/smart-bottle.jpg',
      'everyday-carry': './images/backpack-solar.jpg',
    };
    const numericPrice = Number(price) || 2990;
    const numericOriginal = Number(originalPrice) || Math.round(numericPrice * 1.18);
    const chosenImage = image?.trim() || fallbackImages[category] || './images/hero-smart-2027.jpg';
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
      stock: Math.max(0, Number(stock) || 15),
      image: chosenImage,
      badge: {
        bn: badgeBn?.trim() || 'নতুন সংযোজন',
        en: badgeEn?.trim() || 'Just Launched',
      },
      tags: ['new', '2027'],
      colors: [
        { id: 'obsidian', name: { bn: 'অবসিডিয়ান ব্ল্যাক', en: 'Obsidian Black' }, hex: '#1e293b' },
        { id: 'coral', name: { bn: 'আকাশ কোরাল', en: 'Akash Coral' }, hex: '#FF5416' },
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
          price: updates.price !== undefined ? Number(updates.price) : p.price,
          originalPrice:
            updates.originalPrice !== undefined ? Number(updates.originalPrice) : p.originalPrice,
          stock: updates.stock !== undefined ? Math.max(0, Number(updates.stock)) : p.stock,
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
    products,
    filteredProducts,
    cart,
    cartCount,
    subtotal,
    discount,
    appliedPromo,
    applyPromoCode,
    clearPromo,
    calcShipping,
    calcRewardEarn,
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
    isCheckoutOpen,
    setIsCheckoutOpen,
    isTrackerOpen,
    setIsTrackerOpen,
    trackerOrderId,
    openTrackerWithId,
    isAuthModalOpen,
    setIsAuthModalOpen,
    // Keep alias so existing components opening dashboard switch directly to full Admin Panel!
    isDashboardOpen: activeView === 'admin',
    setIsDashboardOpen: (open) => switchView(open ? 'admin' : 'store'),
    isAiOpen,
    setIsAiOpen,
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
