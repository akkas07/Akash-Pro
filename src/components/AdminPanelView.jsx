import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Box,
  Calculator,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Crown,
  Download,
  Edit3,
  FileText,
  Gift,
  ImagePlus,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  LogOut,
  Megaphone,
  MessageSquare,
  Minus,
  Palette,
  Plus,
  PlusCircle,
  Rocket,
  Search,
  Send,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Trash2,
  TrendingUp,
  Upload,
  Users,
} from 'lucide-react';
import { getLoyaltyTier, SUBSCRIPTION_PLANS, useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';
import { exportOrdersToCsv } from '../lib/integrations';
import {
  AnnouncementsView,
  CouponsManagerView,
  InvoicesTableView,
  PaymentGatewaysView,
  StoreAnalyticsView,
  SupportHelpdeskView,
} from './AdminAnalyticsWidgets';

const STUDIO_GALLERY = [
  { label: 'AI Earbuds', src: './images/earbuds-ai.jpg' },
  { label: 'Smartwatch', src: './images/smartwatch-aura.jpg' },
  { label: 'Desk Lamp', src: './images/desk-lamp.jpg' },
  { label: 'Keyboard', src: './images/mech-keyboard.jpg' },
  { label: 'Islamic Book', src: './images/books/islamic-4.jpg' },
  { label: 'Novel Book', src: './images/books/novel-1.jpg' },
  { label: 'Story Book', src: './images/books/book-open-1.jpg' },
  { label: 'Self-Help', src: './images/books/book-desk-1.jpg' },
  { label: 'Katan Saree', src: './images/fashion/saree-3.jpg' },
  { label: '3-Piece/Kurti', src: './images/fashion/saree-5.jpg' },
  { label: 'Hijab/Abaya', src: './images/fashion/abaya-1.jpg' },
  { label: 'Designer Bag', src: './images/fashion/bags-1.jpg' },
];

export default function AdminPanelView() {
  const {
    lang,
    t,
    products,
    orders,
    customers,
    isAdminAuthenticated,
    loginAdmin,
    loginDemoAdmin,
    logoutAdmin,
    switchView,
    addNewProduct,
    updateProduct,
    adjustStock,
    deleteProduct,
    advanceOrderStatus,
    giftBonusPoints,
    storeSettings,
    setStoreSettings,
    isCloudConfigured,
    financialSummary,
    setIsCustomizerOpen,
    tenants,
    activeTenant,
    activeCategories,
    getCategoryLabel,
    switchTenantShop,
    showToast,
  } = useStore();

  const assignableCategories = activeCategories.filter((c) => c.id !== 'all');

  const [chatReplyInput, setChatReplyInput] = useState('');
  const [liveChats, setLiveChats] = useState([
    {
      id: 'chat-1',
      customer: 'আরিয়ান আহমেদ',
      phone: '01711202700',
      unread: 1,
      messages: [
        { from: 'customer', text: 'ভাইয়া, AuraPods AI Pro টা কি আজকে ঢাকায় ডেলিভারি পাবো?' },
        { from: 'admin', text: 'হ্যাঁ ভাইয়া, আজকে অর্ডার করলে ২৪ ঘণ্টার মধ্যেই পেয়ে যাবেন!' },
      ],
    },
    {
      id: 'chat-2',
      customer: 'Nadia Chowdhury',
      phone: '01819445566',
      unread: 0,
      messages: [{ from: 'customer', text: 'Is the 12-month warranty valid outside Dhaka?' }],
    },
  ]);
  const [selectedChatId, setSelectedChatId] = useState('chat-1');
  const activePlanObj =
    SUBSCRIPTION_PLANS.find((p) => p.id === activeTenant?.planId) || SUBSCRIPTION_PLANS[3];
  const productLimit = activeTenant?.maxProducts || 99999;
  const quotaPct =
    productLimit >= 99999 ? 12 : Math.min(100, Math.round((products.length / productLimit) * 100));

  const [activeTab, setActiveTab] = useState('analytics');
  const [openGroups, setOpenGroups] = useState({ analytics: true, catalog: true, ops: true });
  const [adminEmail, setAdminEmail] = useState('admin@akashgadgethouse.com');
  const [adminPin, setAdminPin] = useState('');
  const [authErr, setAuthErr] = useState('');

  // Add Product Form State
  const [form, setForm] = useState({
    nameBn: '',
    nameEn: '',
    category: 'wearables',
    price: 4990,
    originalPrice: 5990,
    stock: 20,
    badgeBn: 'নতুন ২০২৭',
    badgeEn: 'New 2027',
    taglineBn: '',
    taglineEn: '',
    descBn: '',
    descEn: '',
    highlightsText: '',
    image: './images/earbuds-ai.jpg',
  });

  // Inventory search & inline edit
  const [prodSearch, setProdSearch] = useState('');
  const [editingProd, setEditingProd] = useState(null);

  const totalRevenue = useMemo(() => orders.reduce((s, o) => s + o.total, 0), [orders]);
  const lowStockProducts = useMemo(() => products.filter((p) => p.stock <= 6), [products]);

  const filteredAdminProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      `${p.name.bn} ${p.name.en} ${p.category}`.toLowerCase().includes(q)
    );
  }, [products, prodSearch]);

  // Admin Login Gate
  if (!isAdminAuthenticated) {
    const handleAdminSubmit = (e) => {
      e.preventDefault();
      setAuthErr('');
      const res = loginAdmin(adminEmail, adminPin);
      if (!res.ok) setAuthErr(res.message);
    };

    return (
      <section className="py-12 sm:py-18 bg-[#FFF9F6] min-h-[75vh] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-orange-100 animate-fade-in-up">
          <div className="hero-coral-grid px-6 py-6 text-white text-center">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-extrabold">
              {lang === 'bn' ? 'অ্যাডমিন প্যানেল লগইন' : 'Admin Panel Login'}
            </h1>
            <p className="text-xs text-white/90 mt-1">
              {lang === 'bn'
                ? 'আকাশ গ্যাজেট হাউস — পণ্য, অর্ডার ও কাস্টমার কন্ট্রোল'
                : 'Akash Gadget House — Products, Orders & Rewards Console'}
            </p>
          </div>

          <div className="p-6 space-y-4">
            {authErr && (
              <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {authErr}
              </div>
            )}

            <form onSubmit={handleAdminSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'অ্যাডমিন ইমেইল' : 'Admin Email'}
                </label>
                <input
                  type="text"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'অ্যাডমিন পিন (ডেমো: 2027)' : 'Admin PIN (Demo: 2027)'}
                </label>
                <input
                  type="password"
                  required
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value)}
                  placeholder="2027"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white font-extrabold text-sm shadow-md shadow-orange-500/25 cursor-pointer"
              >
                {lang === 'bn' ? 'অ্যাডমিন প্যানেলে প্রবেশ করুন' : 'Unlock Admin Panel'}
              </button>
            </form>

            <button
              type="button"
              onClick={loginDemoAdmin}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>
                {lang === 'bn' ? '১ ক্লিকে ডেমো অ্যাডমিন অ্যাক্সেস' : '1-Click Demo Admin Access'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => switchView('store')}
              className="w-full py-2 text-xs font-bold text-slate-500 hover:text-[#FF5416] cursor-pointer"
            >
              ← {lang === 'bn' ? 'স্টোরে ফিরে যান' : 'Back to Storefront'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Handle local image file upload (converts to data URL)
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast(
        lang === 'bn' ? 'ছবির সাইজ ২MB-এর কম হলে ভালো হয়' : 'Please pick an image under 2MB',
        'info'
      );
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!form.nameBn.trim()) return;
    addNewProduct(form);
    setForm({
      nameBn: '',
      nameEn: '',
      category: 'wearables',
      price: 4990,
      originalPrice: 5990,
      stock: 20,
      badgeBn: 'নতুন ২০২৭',
      badgeEn: 'New 2027',
      taglineBn: '',
      taglineEn: '',
      descBn: '',
      descEn: '',
      highlightsText: '',
      image: './images/earbuds-ai.jpg',
    });
    setActiveTab('products');
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingProd) return;
    updateProduct(editingProd.id, {
      nameBn: editingProd.nameBn,
      nameEn: editingProd.nameEn,
      price: editingProd.price,
      originalPrice: editingProd.originalPrice,
      stock: editingProd.stock,
      category: editingProd.category,
      taglineBn: editingProd.taglineBn,
      taglineEn: editingProd.taglineBn,
      descBn: editingProd.descBn,
      descEn: editingProd.descBn,
    });
    setEditingProd(null);
  };

  const sidebarGroups = [
    {
      id: 'analytics',
      title: lang === 'bn' ? 'অ্যানালিটিক্স ও হিসাব' : 'ANALYTICS & FINANCE',
      badgeColor: 'bg-orange-100 text-[#FF5416]',
      icon: LayoutDashboard,
      items: [
        { id: 'analytics', label: lang === 'bn' ? 'স্টোর ডেটা অ্যানালাইসিস' : 'Store Data Analyze', icon: TrendingUp },
        { id: 'accounting', label: lang === 'bn' ? 'হিসাব ও একাউন্টিং' : 'Accounting Ledger', icon: Calculator },
        { id: 'invoices', label: lang === 'bn' ? 'ইনভয়েস ও বিলিং' : 'Invoices & Billing', icon: FileText },
      ],
    },
    {
      id: 'catalog',
      title: lang === 'bn' ? 'ক্যাটালগ ও অর্ডার' : 'CATALOG & ORDERS',
      badgeColor: 'bg-emerald-100 text-emerald-700',
      icon: Box,
      items: [
        { id: 'add-product', label: lang === 'bn' ? 'নতুন পণ্য যোগ' : 'Add Product', icon: PlusCircle },
        { id: 'products', label: lang === 'bn' ? `সব পণ্য (${products.length})` : `Products (${products.length})`, icon: Box },
        { id: 'orders', label: lang === 'bn' ? `অর্ডার (${orders.length})` : `Orders (${orders.length})`, icon: ShoppingBag },
        { id: 'customers', label: lang === 'bn' ? `কাস্টমার ও রিওয়ার্ড (${customers.length})` : `Customers (${customers.length})`, icon: Users },
      ],
    },
    {
      id: 'ops',
      title: lang === 'bn' ? 'অপারেশন ও গ্রোথ' : 'OPERATIONS & GROWTH',
      badgeColor: 'bg-amber-100 text-amber-700',
      icon: Megaphone,
      items: [
        { id: 'live-chat', label: lang === 'bn' ? 'লাইভ চ্যাট ইনবক্স' : 'Live Chat Inbox', icon: MessageSquare },
        { id: 'gateways', label: lang === 'bn' ? 'পেমেন্ট গেটওয়ে (৯টি)' : 'Payment Gateways (9)', icon: CreditCard },
        { id: 'helpdesk', label: lang === 'bn' ? 'সাপোর্ট হেল্পডেস্ক' : 'Support Helpdesk', icon: LifeBuoy },
        { id: 'announcements', label: lang === 'bn' ? 'অ্যানাউন্সমেন্ট' : 'Announcements', icon: Megaphone },
        { id: 'coupons', label: lang === 'bn' ? 'কুপন ও অফার' : 'Coupons & Rewards', icon: Tag },
        { id: 'settings', label: lang === 'bn' ? 'স্টোর ও ডিজাইন' : 'Settings & Design', icon: Settings },
      ],
    },
  ];

  const allFlatItems = sidebarGroups.flatMap((g) => g.items);

  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-6 sm:py-10 bg-[#FFF9F6] min-h-[82vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Admin Header Banner + Active Tenant Shop Switcher & Plan Quota */}
        <div className="hero-coral-grid rounded-[26px] p-5 sm:p-6 text-white flex flex-wrap items-center justify-between gap-4 shadow-[0_20px_50px_-15px_rgba(255,84,22,0.28)]">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest bg-white/20 px-2.5 py-0.5 rounded-full">
                  <Crown className="w-3 h-3" />
                  {activePlanObj.name[lang]}
                </span>
                <span className="text-[11px] font-mono bg-black/20 px-2.5 py-0.5 rounded-full">
                  {activeTenant?.domain}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold mt-0.5">{t.brandName}</h1>
              <p className="text-[11px] text-white/90 mt-0.5">
                {lang === 'bn'
                  ? `প্রোডাক্ট কোটা: ${products.length} / ${productLimit >= 99999 ? 'আনলিমিটেড' : productLimit}টি`
                  : `Product Quota: ${products.length} / ${productLimit >= 99999 ? 'Unlimited' : productLimit} SKUs`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tenants.length > 1 && (
              <select
                value={activeTenant?.id}
                onChange={(e) => switchTenantShop(e.target.value)}
                className="px-3 py-2 rounded-full bg-white/15 border border-white/30 text-white text-xs font-bold focus:outline-none cursor-pointer"
              >
                {tenants.map((tn) => (
                  <option key={tn.id} value={tn.id} className="text-slate-900">
                    {lang === 'bn' ? tn.nameBn : tn.nameEn}
                  </option>
                ))}
              </select>
            )}
            <button
              onClick={() => switchView('open-shop')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold cursor-pointer transition-colors"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'প্ল্যান / নতুন শপ' : 'Plans / New Shop'}</span>
            </button>
            <button
              onClick={() => switchView('store')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-brand hover:bg-brand-soft text-xs font-extrabold cursor-pointer active:scale-95 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'লাইভ স্টোর' : 'Visit Store'}</span>
            </button>
            <button
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Plan Product Quota Strip */}
        <div className="bg-white rounded-2xl border border-slate-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0 w-full sm:w-auto sm:min-w-[220px]">
            <span className="text-xs font-extrabold text-slate-800 whitespace-nowrap">
              {activePlanObj.name[lang]} ({products.length}/{productLimit >= 99999 ? '∞' : productLimit})
            </span>
            <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden max-w-xs">
              <div
                className="h-full rounded-full bg-brand transition-all duration-500"
                style={{ width: `${quotaPct}%` }}
              />
            </div>
          </div>
          <button
            onClick={() => switchView('open-shop')}
            className="text-xs font-extrabold text-brand hover:underline cursor-pointer"
          >
            {lang === 'bn' ? 'প্ল্যান আপগ্রেড বা নতুন শপ খুলুন →' : 'Upgrade Plan or Open Another Shop →'}
          </button>
        </div>

        {/* Main Admin Layout */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Grouped Collapsible Sidebar (Screenshot 4 style on desktop, clean pill strip on mobile/tablet) */}
          <aside className="lg:col-span-3 space-y-3">
            {/* Mobile / Tablet Quick Horizontal Tabs */}
            <div className="flex lg:hidden gap-1.5 overflow-x-auto no-scrollbar pb-1 bg-white p-2.5 rounded-2xl border border-slate-200/80">
              {allFlatItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`shrink-0 px-3 py-2 rounded-xl flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active ? 'bg-brand text-white shadow-xs' : 'text-slate-600 hover:bg-brand-soft'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Grouped Collapsible Cards */}
            <div className="hidden lg:block space-y-3">
              {sidebarGroups.map((group) => {
                const GIcon = group.icon;
                const isOpen = !!openGroups[group.id];
                return (
                  <div
                    key={group.id}
                    className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden"
                  >
                    <button
                      onClick={() => toggleGroup(group.id)}
                      className="w-full px-3.5 py-3 flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${group.badgeColor}`}
                        >
                          <GIcon className="w-4 h-4" />
                        </span>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-800 truncate">
                          {group.title}
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0 text-slate-400">
                        <span className="text-[11px] font-bold">{group.items.length}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-2.5 pb-2.5 pt-1 border-t border-slate-100 space-y-1">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const active = activeTab === item.id;
                          return (
                            <button
                              key={item.id}
                              onClick={() => setActiveTab(item.id)}
                              className={`w-full px-3 py-2.5 rounded-xl flex items-center gap-2.5 text-xs font-bold transition-all cursor-pointer ${
                                active
                                  ? 'bg-brand text-white shadow-xs'
                                  : 'text-slate-600 hover:bg-brand-soft hover:text-brand'
                              }`}
                            >
                              <Icon className="w-4 h-4 shrink-0" />
                              <span className="truncate">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Main Workspace Area */}
          <div className="lg:col-span-9 min-w-0 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 p-4 sm:p-7 shadow-xs space-y-6">
            {/* ==================== TAB: EXECUTIVE ANALYTICS ==================== */}
            {activeTab === 'analytics' && (
              <StoreAnalyticsView onJumpTab={(tabId) => setActiveTab(tabId)} />
            )}

            {/* ==================== TAB: INVOICES & BILLING ==================== */}
            {activeTab === 'invoices' && <InvoicesTableView />}

            {/* ==================== TAB: LIVE CHAT INBOX (Screenshot 2) ==================== */}
            {activeTab === 'live-chat' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-brand" />
                      {lang === 'bn' ? 'লাইভ চ্যাট ইনবক্স' : 'Live Chat Inbox'}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {lang === 'bn'
                        ? 'আপনার স্টোরফ্রন্ট থেকে আসা কাস্টমার মেসেজের রিয়েল-টাইম উত্তর দিন'
                        : 'Real-time customer support synced with your live storefront'}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Live Connected
                  </span>
                </div>

                <div className="grid md:grid-cols-12 gap-4 min-h-[380px]">
                  {/* Conversation List */}
                  <div className="md:col-span-5 rounded-2xl border border-slate-200 p-3 space-y-2 bg-slate-50/50">
                    {liveChats.map((ch) => (
                      <button
                        key={ch.id}
                        onClick={() => setSelectedChatId(ch.id)}
                        className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          selectedChatId === ch.id
                            ? 'bg-white border-brand shadow-xs'
                            : 'bg-white/60 border-slate-200/70 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-slate-900">{ch.customer}</span>
                          {ch.unread > 0 && (
                            <span className="px-1.5 py-0.5 rounded-full bg-brand text-white text-[10px] font-extrabold">
                              {ch.unread}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-1">
                          {ch.messages[ch.messages.length - 1]?.text}
                        </p>
                      </button>
                    ))}
                  </div>

                  {/* Active Chat Thread */}
                  <div className="md:col-span-7 rounded-2xl border border-slate-200 flex flex-col justify-between bg-white overflow-hidden">
                    {(() => {
                      const activeChat = liveChats.find((c) => c.id === selectedChatId) || liveChats[0];
                      return (
                        <>
                          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                            <div>
                              <p className="text-sm font-extrabold text-slate-950">{activeChat.customer}</p>
                              <p className="text-[11px] text-slate-500">{activeChat.phone}</p>
                            </div>
                          </div>
                          <div className="flex-1 p-4 space-y-2.5 overflow-y-auto max-h-64 bg-slate-50/40">
                            {activeChat.messages.map((m, i) => (
                              <div
                                key={i}
                                className={`flex ${m.from === 'admin' ? 'justify-end' : 'justify-start'}`}
                              >
                                <div
                                  className={`max-w-[82%] px-3.5 py-2 rounded-2xl text-xs leading-relaxed ${
                                    m.from === 'admin'
                                      ? 'bg-brand text-white rounded-br-sm'
                                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                                  }`}
                                >
                                  {m.text}
                                </div>
                              </div>
                            ))}
                          </div>
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (!chatReplyInput.trim()) return;
                              setLiveChats((prev) =>
                                prev.map((c) =>
                                  c.id === activeChat.id
                                    ? {
                                        ...c,
                                        unread: 0,
                                        messages: [...c.messages, { from: 'admin', text: chatReplyInput.trim() }],
                                      }
                                    : c
                                )
                              );
                              setChatReplyInput('');
                            }}
                            className="p-3 border-t border-slate-100 flex gap-2"
                          >
                            <input
                              type="text"
                              value={chatReplyInput}
                              onChange={(e) => setChatReplyInput(e.target.value)}
                              placeholder={lang === 'bn' ? 'কাস্টমারকে উত্তর লিখুন...' : 'Type a reply...'}
                              className="flex-1 px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:border-brand"
                            />
                            <button
                              type="submit"
                              className="w-9 h-9 rounded-full bg-brand hover:bg-brand-dark text-white flex items-center justify-center cursor-pointer"
                            >
                              <Send className="w-4 h-4" />
                            </button>
                          </form>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB: PAYMENT GATEWAYS HUB ==================== */}
            {activeTab === 'gateways' && <PaymentGatewaysView />}

            {/* ==================== TAB: SUPPORT HELPDESK ==================== */}
            {activeTab === 'helpdesk' && <SupportHelpdeskView />}

            {/* ==================== TAB: LIVE ANNOUNCEMENTS ==================== */}
            {activeTab === 'announcements' && <AnnouncementsView />}

            {/* ==================== TAB: COUPONS & REWARDS ==================== */}
            {activeTab === 'coupons' && <CouponsManagerView />}
            {/* ==================== TAB: ACCOUNTING & FINANCE ==================== */}
            {activeTab === 'accounting' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-950 flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-brand" />
                      {lang === 'bn' ? 'লাইভ হিসাব-নিকাশ ও একাউন্টিং লেজার' : 'Live Financial & Accounting Ledger'}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      {lang === 'bn'
                        ? 'প্রতিটি অর্ডার, ছাড়, রিওয়ার্ড পয়েন্ট, ডেলিভারি চার্জ ও স্টকের নির্ভুল অটোমেটিক হিসাব'
                        : '100% automated reconciliation across orders, discounts, rewards, shipping & stock value'}
                    </p>
                  </div>
                </div>

                {/* Primary Finance KPIs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  <div className="p-4 rounded-2xl bg-brand-soft border border-slate-200/80">
                    <p className="text-xs font-bold text-brand">
                      {lang === 'bn' ? 'মোট পণ্যের বিক্রি (Gross)' : 'Gross Product Sales'}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-950 mt-1">
                      {formatCurrency(financialSummary.grossSubtotal, lang)}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {financialSummary.totalUnitsSold} {lang === 'bn' ? 'টি পণ্য বিক্রি' : 'units sold'}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80">
                    <p className="text-xs font-bold text-emerald-700">
                      {lang === 'bn' ? 'নিট আয় (Net Revenue)' : 'Net Cash Collected'}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-950 mt-1">
                      {formatCurrency(financialSummary.netRevenue, lang)}
                    </p>
                    <p className="text-[11px] text-emerald-700 mt-0.5">
                      {lang === 'bn' ? 'গড় অর্ডার:' : 'Avg Order:'}{' '}
                      {formatCurrency(financialSummary.avgOrderValue, lang)}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200">
                    <p className="text-xs font-bold text-slate-600">
                      {lang === 'bn'
                        ? `আনুমানিক নিট লাভ (${financialSummary.marginPct}%)`
                        : `Est. Net Profit (${financialSummary.marginPct}%)`}
                    </p>
                    <p className="text-2xl font-extrabold text-emerald-600 mt-1">
                      {formatCurrency(financialSummary.estimatedProfit, lang)}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {lang === 'bn' ? 'মোট ছাড় ও রিওয়ার্ড বাদে' : 'After promos & rewards'}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200">
                    <p className="text-xs font-bold text-slate-600">
                      {lang === 'bn' ? 'মোট স্টক ভ্যালু' : 'Total Stock Valuation'}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-950 mt-1">
                      {formatCurrency(financialSummary.totalInventoryValue, lang)}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {financialSummary.totalInventoryUnits} {lang === 'bn' ? 'টি ইউনিট ইন-স্টক' : 'units in stock'}
                    </p>
                  </div>
                </div>

                {/* Exact Equation Breakdown + Payment Channels */}
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-sm">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                      {lang === 'bn' ? 'নির্ভুল ব্যালেন্স শিট হিসাব' : 'Exact Reconciliation Sheet'}
                    </h3>
                    <div className="flex justify-between">
                      <span className="text-slate-600">{lang === 'bn' ? 'মোট সাবটোটাল' : 'Gross Subtotal'}</span>
                      <span className="font-bold text-slate-900">{formatCurrency(financialSummary.grossSubtotal, lang)}</span>
                    </div>
                    <div className="flex justify-between text-rose-600">
                      <span>{lang === 'bn' ? 'প্রোমো কোড ছাড় (-)' : 'Promo Discounts (-)'}</span>
                      <span className="font-bold">-{formatCurrency(financialSummary.totalPromoDiscounts, lang)}</span>
                    </div>
                    <div className="flex justify-between text-rose-600">
                      <span>{lang === 'bn' ? 'রিওয়ার্ড পয়েন্ট ছাড় (-)' : 'Reward Points Redeemed (-)'}</span>
                      <span className="font-bold">-{formatCurrency(financialSummary.totalRewardRedeemed, lang)}</span>
                    </div>
                    <div className="flex justify-between text-emerald-700">
                      <span>{lang === 'bn' ? 'ডেলিভারি চার্জ (+)' : 'Shipping Collected (+)'}</span>
                      <span className="font-bold">+{formatCurrency(financialSummary.totalShippingCollected, lang)}</span>
                    </div>
                    <div className="pt-2.5 border-t border-slate-300 flex justify-between text-base font-extrabold text-slate-950">
                      <span>{lang === 'bn' ? 'সর্বমোট নিট আয় (=)' : 'Exact Net Revenue (=)'}</span>
                      <span>{formatCurrency(financialSummary.netRevenue, lang)}</span>
                    </div>
                    <div className="pt-2 text-xs text-slate-500 flex justify-between">
                      <span>{lang === 'bn' ? 'কাস্টমারদের জমানো রিওয়ার্ড দায়' : 'Customer Reward Liability'}</span>
                      <span className="font-extrabold text-brand">
                        {financialSummary.outstandingRewardLiability} pts (৳{financialSummary.outstandingRewardLiability})
                      </span>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      {lang === 'bn' ? 'পেমেন্ট মাধ্যম অনুযায়ী আয়' : 'Revenue by Payment Method'}
                    </h3>
                    {[
                      { key: 'bkash', label: 'bKash', color: 'bg-[#E2136E]' },
                      { key: 'nagad', label: 'Nagad', color: 'bg-[#FF5416]' },
                      { key: 'card', label: 'Visa / Mastercard', color: 'bg-indigo-600' },
                      { key: 'cod', label: 'Cash on Delivery (COD)', color: 'bg-emerald-600' },
                    ].map((pm) => {
                      const val = financialSummary.byPayment[pm.key] || 0;
                      const pct = financialSummary.netRevenue > 0 ? Math.round((val / financialSummary.netRevenue) * 100) : 0;
                      return (
                        <div key={pm.key}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="font-bold text-slate-800">{pm.label}</span>
                            <span className="font-extrabold text-slate-900">
                              {formatCurrency(val, lang)} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                            <div className={`h-full rounded-full ${pm.color}`} style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB 1: OVERVIEW ==================== */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  <div className="velora-card p-4 rounded-2xl bg-[#FFF4EE] border border-orange-200/70">
                    <p className="text-xs font-bold text-[#FF5416] flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4" />
                      {t.dashboard.totalRevenue}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-950 mt-1.5">
                      {formatCurrency(totalRevenue, lang)}
                    </p>
                  </div>
                  <div className="velora-card p-4 rounded-2xl bg-white border border-slate-200">
                    <p className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                      <ShoppingBag className="w-4 h-4 text-[#FF5416]" />
                      {t.dashboard.totalOrders}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-950 mt-1.5">{orders.length}</p>
                  </div>
                  <div className="velora-card p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
                    <p className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      {lang === 'bn' ? 'রেজিস্টার্ড কাস্টমার' : 'Customers'}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-950 mt-1.5">{customers.length}</p>
                  </div>
                  <div className="velora-card p-4 rounded-2xl bg-white border border-slate-200">
                    <p className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                      <Box className="w-4 h-4 text-[#FF5416]" />
                      {t.dashboard.activeProducts}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-950 mt-1.5">{products.length}</p>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setActiveTab('add-product')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>{lang === 'bn' ? '+ নতুন পণ্য যোগ করুন' : '+ Add New Product'}</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF4EE] border border-orange-200 text-[#FF5416] text-xs sm:text-sm font-extrabold cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{lang === 'bn' ? 'অর্ডার ম্যানেজ করুন' : 'Manage Orders'}</span>
                  </button>
                </div>

                {/* Low Stock Alert */}
                {lowStockProducts.length > 0 && (
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2.5">
                    <p className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      {lang === 'bn'
                        ? `লো-স্টক সতর্কতা (${lowStockProducts.length}টি পণ্যের স্টক ৬টির কম)`
                        : `Low Stock Alert (${lowStockProducts.length} SKUs have ≤ 6 units)`}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {lowStockProducts.slice(0, 6).map((p) => (
                        <button
                          key={p.id}
                          onClick={() => adjustStock(p.id, 10)}
                          className="px-3 py-1.5 rounded-full bg-white border border-amber-200 text-xs font-bold text-slate-800 hover:border-[#FF5416] cursor-pointer"
                          title={lang === 'bn' ? 'ক্লিক করলে +১০ স্টক যোগ হবে' : 'Click to restock +10'}
                        >
                          {p.name[lang].slice(0, 22)}... ({p.stock}) • <span className="text-[#FF5416]">+10</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ==================== TAB 2: ADD NEW PRODUCT ==================== */}
            {activeTab === 'add-product' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-950 flex items-center gap-2">
                    <ImagePlus className="w-5 h-5 text-[#FF5416]" />
                    {lang === 'bn' ? 'স্টোরে নতুন পণ্য যোগ করুন' : 'Add New Product to Storefront'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {lang === 'bn'
                      ? 'এখান থেকে ছবি আপলোড করে বা গ্যালারি থেকে বেছে নিয়ে পণ্য পাবলিশ করলে সাথে সাথে স্টোরের ১ম পেজে দেখা যাবে!'
                      : 'Upload a product photo or pick from our studio gallery—published items appear immediately on Page 1 of your live Store!'}
                  </p>
                </div>

                <div className="grid xl:grid-cols-12 gap-6">
                  {/* Product Form */}
                  <form onSubmit={handleCreateProduct} className="xl:col-span-8 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'পণ্যের নাম (বাংলা) *' : 'Product Name (Bangla) *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={form.nameBn}
                          onChange={(e) => setForm({ ...form, nameBn: e.target.value })}
                          placeholder="যেমন: আকাশ প্রো ওয়্যারলেস নেকব্যান্ড"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'পণ্যের নাম (English)' : 'Product Name (English)'}
                        </label>
                        <input
                          type="text"
                          value={form.nameEn}
                          onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                          placeholder="e.g. Akash Pro Wireless Neckband"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'বিক্রয় মূল্য (৳) *' : 'Sale Price (৳) *'}
                        </label>
                        <input
                          type="number"
                          min={100}
                          required
                          value={form.price}
                          onChange={(e) => setForm({ ...form, price: e.target.value })}
                          className="w-full px-3 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'আগের দাম (৳)' : 'Regular Price (৳)'}
                        </label>
                        <input
                          type="number"
                          min={100}
                          value={form.originalPrice}
                          onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                          className="w-full px-3 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'স্টক পরিমাণ *' : 'Stock Qty *'}
                        </label>
                        <input
                          type="number"
                          min={0}
                          required
                          value={form.stock}
                          onChange={(e) => setForm({ ...form, stock: e.target.value })}
                          className="w-full px-3 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}
                        </label>
                        <select
                          value={
                            assignableCategories.some((c) => c.id === form.category)
                              ? form.category
                              : assignableCategories[0]?.id || 'wearables'
                          }
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                          className="w-full px-2.5 py-2.5 text-xs sm:text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                        >
                          {assignableCategories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat[lang]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'সংক্ষিপ্ত ট্যাগলাইন (কার্ডে দেখাবে)' : 'Short Tagline (Shown on Card)'}
                        </label>
                        <input
                          type="text"
                          value={form.taglineBn}
                          onChange={(e) => setForm({ ...form, taglineBn: e.target.value, taglineEn: e.target.value })}
                          placeholder={lang === 'bn' ? 'যেমন: ৪০ ঘণ্টা ব্যাটারি ও ফাস্ট চার্জিং' : 'e.g. 40h battery & ultra-fast USB-C'}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'ব্যাজ টেক্সট (যেমন: হট ডিল)' : 'Badge Label (e.g. Hot Deal)'}
                        </label>
                        <input
                          type="text"
                          value={form.badgeBn}
                          onChange={(e) => setForm({ ...form, badgeBn: e.target.value, badgeEn: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                        />
                      </div>
                    </div>

                    {/* Full Product Description & Highlights */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'পণ্যের বিস্তারিত বিবরণ *' : 'Full Product Description *'}
                        </label>
                        <textarea
                          rows={4}
                          value={form.descBn}
                          onChange={(e) => setForm({ ...form, descBn: e.target.value, descEn: e.target.value })}
                          placeholder={
                            lang === 'bn'
                              ? 'পণ্যের সম্পূর্ণ বিবরণ, কোয়ালিটি, ব্যবহারের সুবিধা এবং ওয়ারেন্টি সম্পর্কে বিস্তারিত লিখুন...'
                              : 'Write full product details, materials, battery life, and warranty info...'
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white resize-y"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {lang === 'bn' ? 'মূল বৈশিষ্ট্য (প্রতি লাইনে ১টি পয়েন্ট)' : 'Key Highlights (1 per line)'}
                        </label>
                        <textarea
                          rows={4}
                          value={form.highlightsText}
                          onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                          placeholder={
                            lang === 'bn'
                              ? 'ব্লুটুথ ৫.৪ ফাস্ট কানেকশন\n৪০ ঘণ্টা ব্যাটারি ব্যাকআপ\n১২ মাসের অফিসিয়াল ওয়ারেন্টি'
                              : 'Bluetooth 5.4 fast pairing\n40-hour battery life\n12-month official warranty'
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white resize-y"
                        />
                      </div>
                    </div>

                    {/* Image Upload + Studio Picker + URL */}
                    <div className="p-4 rounded-2xl bg-[#FFF9F6] border border-orange-100 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="text-xs font-extrabold text-slate-800">
                          {lang === 'bn' ? 'পণ্যের ছবি নির্বাচন বা আপলোড করুন' : 'Upload or Pick Product Photo'}
                        </label>
                        <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-950 hover:bg-[#FF5416] text-white text-xs font-bold cursor-pointer transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{lang === 'bn' ? 'কম্পিউটার/ফোন থেকে আপলোড' : 'Upload from Device'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>

                      <input
                        type="text"
                        value={form.image.startsWith('data:') ? '(Uploaded Local Photo)' : form.image}
                        onChange={(e) => setForm({ ...form, image: e.target.value })}
                        placeholder="https://... or ./images/earbuds-ai.jpg"
                        className="w-full px-3 py-2 text-xs bg-white border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                      />

                      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-1">
                        {STUDIO_GALLERY.map((g) => (
                          <button
                            type="button"
                            key={g.src}
                            onClick={() => setForm({ ...form, image: g.src })}
                            className={`rounded-xl overflow-hidden border-2 aspect-square cursor-pointer transition-all ${
                              form.image === g.src
                                ? 'border-[#FF5416] ring-2 ring-[#FF5416]/25 scale-95'
                                : 'border-slate-200 hover:border-orange-300'
                            }`}
                            title={g.label}
                          >
                            <img src={g.src} alt={g.label} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white text-sm font-extrabold shadow-lg shadow-orange-500/25 cursor-pointer active:scale-98 transition-all"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>{lang === 'bn' ? 'লাইভ স্টোরে পাবলিশ করুন' : 'Publish to Live Store'}</span>
                    </button>
                  </form>

                  {/* Live Card Preview */}
                  <div className="xl:col-span-4">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                      {lang === 'bn' ? 'লাইভ কার্ড প্রিভিউ' : 'Live Card Preview'}
                    </p>
                    <div className="velora-card bg-white rounded-[24px] border border-orange-200 overflow-hidden shadow-md">
                      <div className="aspect-square bg-[#FFF7F3] m-2.5 mb-0 rounded-2xl overflow-hidden relative">
                        <img
                          src={form.image}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                        {form.badgeBn && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FF5416] text-white text-[11px] font-extrabold">
                            {form.badgeBn}
                          </span>
                        )}
                      </div>
                      <div className="p-4 space-y-1.5">
                        <span className="text-[11px] font-bold text-[#FF5416] bg-[#FFF2EC] px-2.5 py-0.5 rounded-full">
                          {getCategoryLabel(form.category)}
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-950 line-clamp-2">
                          {form.nameBn || (lang === 'bn' ? 'আপনার নতুন পণ্যের নাম' : 'Your New Product Title')}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-2">
                          {form.taglineBn || (lang === 'bn' ? 'পণ্যের সংক্ষিপ্ত বিবরণ এখানে দেখাবে' : 'Short tagline preview')}
                        </p>
                        <div className="pt-2 flex items-baseline justify-between">
                          <span className="text-lg font-extrabold text-slate-950">
                            {formatCurrency(Number(form.price) || 0, lang)}
                          </span>
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            Stock: {form.stock}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB 3: MANAGE PRODUCTS ==================== */}
            {activeTab === 'products' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="relative flex-1 min-w-[220px] max-w-md">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={prodSearch}
                      onChange={(e) => setProdSearch(e.target.value)}
                      placeholder={lang === 'bn' ? 'পণ্য খুঁজুন...' : 'Search products...'}
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416]"
                    />
                  </div>
                  <button
                    onClick={() => setActiveTab('add-product')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FF5416] text-white text-xs font-extrabold cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>{lang === 'bn' ? 'নতুন পণ্য' : 'Add Product'}</span>
                  </button>
                </div>

                {/* Inline Edit Panel */}
                {editingProd && (
                  <form
                    onSubmit={handleSaveEdit}
                    className="p-4 rounded-2xl bg-[#FFF4EE] border border-orange-200 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-extrabold text-[#B93506]">
                        {lang === 'bn' ? 'পণ্য এডিট করুন' : 'Edit Product'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setEditingProd(null)}
                        className="text-xs font-bold text-slate-500 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-4 gap-3">
                      <input
                        type="text"
                        value={editingProd.nameBn}
                        onChange={(e) => setEditingProd({ ...editingProd, nameBn: e.target.value })}
                        placeholder={lang === 'bn' ? 'পণ্যের নাম' : 'Product Name'}
                        className="sm:col-span-2 px-3 py-2 text-xs bg-white border border-orange-200 rounded-xl"
                      />
                      <input
                        type="number"
                        value={editingProd.price}
                        onChange={(e) => setEditingProd({ ...editingProd, price: e.target.value })}
                        className="px-3 py-2 text-xs bg-white border border-orange-200 rounded-xl"
                        placeholder="Price"
                      />
                      <input
                        type="number"
                        value={editingProd.stock}
                        onChange={(e) => setEditingProd({ ...editingProd, stock: e.target.value })}
                        className="px-3 py-2 text-xs bg-white border border-orange-200 rounded-xl"
                        placeholder="Stock"
                      />
                    </div>
                    <input
                      type="text"
                      value={editingProd.taglineBn || ''}
                      onChange={(e) => setEditingProd({ ...editingProd, taglineBn: e.target.value })}
                      placeholder={lang === 'bn' ? 'সংক্ষিপ্ত ট্যাগলাইন' : 'Short Tagline'}
                      className="w-full px-3 py-2 text-xs bg-white border border-orange-200 rounded-xl"
                    />
                    <textarea
                      rows={3}
                      value={editingProd.descBn || ''}
                      onChange={(e) => setEditingProd({ ...editingProd, descBn: e.target.value })}
                      placeholder={lang === 'bn' ? 'পণ্যের বিস্তারিত বিবরণ লিখুন...' : 'Write full product description...'}
                      className="w-full px-3 py-2 text-xs bg-white border border-orange-200 rounded-xl resize-y"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-full bg-[#FF5416] text-white text-xs font-extrabold cursor-pointer"
                    >
                      {lang === 'bn' ? 'সেভ করুন' : 'Save Changes'}
                    </button>
                  </form>
                )}

                <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
                  {filteredAdminProducts.map((p) => (
                    <div
                      key={p.id}
                      className="p-3.5 rounded-2xl border border-slate-200/80 hover:border-orange-200 bg-[#FFF9F6]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={p.image}
                          alt={p.name[lang]}
                          className="w-12 h-12 rounded-xl object-cover bg-white border border-orange-100 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate">{p.name[lang]}</p>
                          <p className="text-xs text-slate-500">
                            {getCategoryLabel(p.category)} •{' '}
                            <span className="font-extrabold text-[#FF5416]">
                              {formatCurrency(p.price, lang)}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {/* Quick Stock Adjuster */}
                        <div className="inline-flex items-center border border-orange-200 rounded-full bg-white">
                          <button
                            onClick={() => adjustStock(p.id, -1)}
                            className="p-1.5 text-slate-600 hover:text-[#FF5416] cursor-pointer"
                            title="Decrease stock"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-extrabold text-slate-900">
                            {p.stock}
                          </span>
                          <button
                            onClick={() => adjustStock(p.id, 1)}
                            className="p-1.5 text-slate-600 hover:text-[#FF5416] cursor-pointer"
                            title="Increase stock"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() =>
                            setEditingProd({
                              id: p.id,
                              nameBn: p.name.bn,
                              nameEn: p.name.en,
                              price: p.price,
                              originalPrice: p.originalPrice,
                              stock: p.stock,
                              category: p.category,
                              taglineBn: p.tagline.bn,
                              descBn: p.description.bn,
                            })
                          }
                          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#FF5416] hover:border-orange-300 cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== TAB 4: ORDERS ==================== */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    <span>
                      {lang === 'bn'
                        ? `মোট ${orders.length}টি অর্ডার • কুরিয়ার বাল্ক আপলোডের জন্য CSV/Excel ডাউনলোড করুন`
                        : `${orders.length} orders • Export CSV/Excel for Steadfast/Pathao bulk upload`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      exportOrdersToCsv(orders, `${activeTenant?.slug || 'akash'}-orders.csv`);
                      showToast(
                        lang === 'bn'
                          ? 'অর্ডার লিস্ট CSV (Excel) ফাইল ডাউনলোড হয়েছে!'
                          : 'Orders CSV (Excel) downloaded!',
                        'success'
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'Excel / CSV ডাউনলোড' : 'Export Orders CSV'}</span>
                  </button>
                </div>

                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="velora-card p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFF9F6]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-extrabold text-[#FF5416]">{order.id}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white border border-orange-100 text-slate-700">
                          {t.tracker.stages[order.statusIndex]}
                        </span>
                        {order.earnedPoints > 0 && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700">
                            +{order.earnedPoints} pts rewarded
                          </span>
                        )}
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

            {/* ==================== TAB 5: CUSTOMERS & REWARDS ==================== */}
            {activeTab === 'customers' && (
              <div className="space-y-3">
                {customers.map((c) => {
                  const tier = getLoyaltyTier(c.points);
                  return (
                    <div
                      key={c.id}
                      className="velora-card p-4 rounded-2xl border border-orange-100 bg-[#FFF9F6] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-extrabold text-slate-950">{c.name}</p>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${tier.color}`}>
                            {tier[lang]}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {c.email} • {c.phone}
                        </p>
                        <p className="text-xs font-semibold text-slate-600 mt-1">
                          {lang === 'bn' ? 'মোট কেনাকাটা:' : 'Total Spent:'}{' '}
                          <span className="font-extrabold text-slate-900">
                            {formatCurrency(c.totalSpent || 0, lang)}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-lg font-extrabold text-[#FF5416]">{c.points} pts</p>
                          <p className="text-[11px] text-slate-500">
                            ≈ {formatCurrency(c.points, lang)}
                          </p>
                        </div>
                        <button
                          onClick={() => giftBonusPoints(c.id, 50)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer active:scale-95"
                        >
                          <Gift className="w-3.5 h-3.5" />
                          <span>+50 pts</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ==================== TAB 6: STORE SETTINGS ==================== */}
            {activeTab === 'settings' && (
              <div className="space-y-6 max-w-2xl">
                <div className="p-4 rounded-2xl bg-brand-soft border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-extrabold text-slate-950 flex items-center gap-2">
                      <Palette className="w-4 h-4 text-brand" />
                      {lang === 'bn' ? 'লাইভ ডিজাইন ও কার্ড স্টাইল স্টুডিও' : 'Live Theme & Card Style Studio'}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {lang === 'bn'
                        ? 'থিম কালার, ৪ ধরনের কার্ড স্টাইল, হিরো লেআউট ও ব্র্যান্ড নাম ১ ক্লিকে বদলান'
                        : 'Switch brand colors, 4 card styles, hero banner & store name live'}
                    </p>
                  </div>
                  <button
                    onClick={() => setIsCustomizerOpen(true)}
                    className="px-4 py-2.5 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer"
                  >
                    {lang === 'bn' ? 'ডিজাইন স্টুডিও খুলুন' : 'Open Design Studio'}
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'ঢাকা ডেলিভারি চার্জ (৳)' : 'Dhaka Delivery Fee (৳)'}
                    </label>
                    <input
                      type="number"
                      value={storeSettings.dhakaShipping}
                      onChange={(e) =>
                        setStoreSettings({ ...storeSettings, dhakaShipping: Number(e.target.value) })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'ঢাকার বাইরে চার্জ (৳)' : 'Outside Dhaka Fee (৳)'}
                    </label>
                    <input
                      type="number"
                      value={storeSettings.outsideShipping}
                      onChange={(e) =>
                        setStoreSettings({ ...storeSettings, outsideShipping: Number(e.target.value) })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'ফ্রি ডেলিভারি সীমা (৳)' : 'Free Delivery Threshold (৳)'}
                    </label>
                    <input
                      type="number"
                      value={storeSettings.freeShipThreshold}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          freeShipThreshold: Number(e.target.value),
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'কাস্টমার রিওয়ার্ড ক্যাশব্যাক (%)' : 'Customer Reward Cashback (%)'}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={25}
                      value={storeSettings.rewardRatePercent}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          rewardRatePercent: Number(e.target.value),
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'গড় প্রফিট মার্জিন (% — হিসাবের জন্য)' : 'Profit Margin (% for Accounting)'}
                    </label>
                    <input
                      type="number"
                      min={5}
                      max={80}
                      value={storeSettings.profitMarginPercent || 28}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          profitMarginPercent: Number(e.target.value),
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'WhatsApp বিজনেস নম্বর (সরাসরি অর্ডার)' : 'WhatsApp Business Number'}
                    </label>
                    <input
                      type="text"
                      value={storeSettings.whatsappNumber || ''}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          whatsappNumber: e.target.value,
                        })
                      }
                      placeholder="01731553022"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'Facebook / Meta Pixel ID (অ্যাড ট্র্যাকিং)' : 'Meta Pixel ID (Facebook Ads)'}
                    </label>
                    <input
                      type="text"
                      value={storeSettings.metaPixelId || ''}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          metaPixelId: e.target.value.trim(),
                        })
                      }
                      placeholder="e.g. 123456789012345"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {lang === 'bn' ? 'Google Analytics 4 (GA4 ID)' : 'Google Analytics 4 Measurement ID'}
                    </label>
                    <input
                      type="text"
                      value={storeSettings.ga4Id || ''}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          ga4Id: e.target.value.trim(),
                        })
                      }
                      placeholder="e.g. G-XXXXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl font-mono"
                    />
                  </div>
                </div>

                {/* Production Launch Readiness Status */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    {lang === 'bn' ? 'প্রোডাকশন বিজনেস ইন্টিগ্রেশন স্ট্যাটাস' : 'Production Business Integrations'}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2 text-xs">
                    {[
                      {
                        label: 'Supabase Cloud DB',
                        ready: isCloudConfigured,
                        hint: isCloudConfigured ? 'Live Connected' : 'Add VITE_SUPABASE_URL in .env',
                      },
                      {
                        label: 'WhatsApp Direct Order',
                        ready: Boolean(storeSettings.whatsappNumber),
                        hint: storeSettings.whatsappNumber || 'Set number above',
                      },
                      {
                        label: 'Meta Pixel / GA4',
                        ready: Boolean(storeSettings.metaPixelId || storeSettings.ga4Id),
                        hint: storeSettings.metaPixelId || storeSettings.ga4Id || 'Enter Pixel/GA4 ID above',
                      },
                      {
                        label: 'Legal Policies & SSLCommerz Ready',
                        ready: true,
                        hint: 'Refund, Privacy, Terms, Delivery Ready',
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-extrabold text-slate-900 truncate">{row.label}</p>
                          <p className="text-[10.5px] text-slate-500 truncate">{row.hint}</p>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                            row.ready
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {row.ready ? 'READY' : 'SETUP'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs font-bold text-emerald-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'সব সেটিংস সাথে সাথে অটো-সেভ হয়ে আপনার লাইভ স্টোরে কার্যকর হয়ে যাবে!'
                      : 'All settings auto-save immediately and reflect across your live Store & Checkout!'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
