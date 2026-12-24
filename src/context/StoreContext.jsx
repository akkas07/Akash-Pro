import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialDemoOrders, initialProducts, promoCodes } from '../data/products';
import { translations } from '../data/translations';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  lang: 'akash_gh_2027_lang',
  cart: 'akash_gh_2027_cart',
  wishlist: 'akash_gh_2027_wishlist',
  orders: 'akash_gh_2027_orders',
  products: 'akash_gh_2027_products_48_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [lang, setLang] = useState(() => readStorage(STORAGE_KEYS.lang, 'bn'));
  const [products, setProducts] = useState(() => readStorage(STORAGE_KEYS.products, initialProducts));
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, initialDemoOrders));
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
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);

  const t = translations[lang];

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
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);

  const showToast = (message, tone = 'success') => {
    setToast({ id: Date.now(), message, tone });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  };

  const toggleLang = () => setLang((prev) => (prev === 'bn' ? 'en' : 'bn'));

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
    if (subtotal >= 5000 || appliedPromo?.type === 'freeship') return 0;
    return city === 'dhaka' ? 80 : 140;
  };

  const placeOrder = ({ customer, paymentMethod, paymentMeta }) => {
    const shipping = calcShipping(customer.city);
    const total = Math.max(0, subtotal - discount + shipping);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newOrder = {
      id: `AK-2027-${randomNum}`,
      createdAt: new Date().toISOString(),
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

  const addNewProduct = ({ nameBn, nameEn, price, stock, category }) => {
    const fallbackImages = {
      wearables: './images/earbuds-ai.jpg',
      'smart-home': './images/desk-lamp.jpg',
      'desk-tech': './images/mech-keyboard.jpg',
      'eco-wellness': './images/smart-bottle.jpg',
      'everyday-carry': './images/backpack-solar.jpg',
    };
    const numericPrice = Number(price) || 2990;
    const newProd = {
      id: `custom-${Date.now()}`,
      category,
      price: numericPrice,
      originalPrice: Math.round(numericPrice * 1.2),
      rating: 5.0,
      reviewCount: 1,
      stock: Number(stock) || 15,
      image: fallbackImages[category] || './images/hero-smart-2027.jpg',
      badge: { bn: 'নতুন সংযোজন', en: 'Just Launched' },
      tags: ['new', '2027'],
      colors: [{ id: 'signature', name: { bn: 'সিগনেচার এডিশন', en: 'Signature Edition' }, hex: '#FF5416' }],
      name: { bn: nameBn, en: nameEn },
      tagline: {
        bn: '২০২৭ নতুন লঞ্চ — স্টোর ড্যাশবোর্ড থেকে সরাসরি যুক্ত',
        en: '2027 New Launch — Added directly from Merchant Dashboard',
      },
      description: {
        bn: 'আকাশ ২০২৭ এর প্রিমিয়াম কালেকশনের নতুন সংযোজন। ১ বছরের অফিসিয়াল ওয়ারেন্টি ও ফাস্ট ডেলিভারি সুবিধা।',
        en: 'Fresh arrival in the Akash 2027 lineup backed by 12-month warranty and express nationwide delivery.',
      },
      highlights: {
        bn: ['২০২৭ লেটেস্ট ভার্সন', '১২ মাসের অফিসিয়াল ওয়ারেন্টি', '২৪-৪৮ ঘণ্টায় এক্সপ্রেস ডেলিভারি'],
        en: ['Latest 2027 Hardware Revision', '12-Month Official Warranty', '24–48h Express Nationwide Shipping'],
      },
      specs: [
        { label: { bn: 'এডিশন', en: 'Edition' }, value: '2027 Launch' },
        { label: { bn: 'ওয়ারেন্টি', en: 'Warranty' }, value: '12 Months' },
      ],
      reviews: [],
    };
    setProducts((prev) => [newProd, ...prev]);
    showToast(t.dashboard.addSuccess);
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
    addToCart,
    updateCartQuantity,
    removeFromCart,
    wishlist,
    toggleWishlist,
    orders,
    placeOrder,
    advanceOrderStatus,
    addNewProduct,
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
    isDashboardOpen,
    setIsDashboardOpen,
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
