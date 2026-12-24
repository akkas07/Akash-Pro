import React, { useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { syncNewsletterToCloud } from '../lib/cloudSync';

export default function Footer() {
  const { lang, t, activeTenant, activeCategories, activeShopConfig, setSelectedCategory, openTrackerWithId, setIsDashboardOpen, setActivePolicyTab } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const foot = activeShopConfig?.footer;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    syncNewsletterToCloud(email.trim(), activeTenant?.id || 'tenant-main');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-white border-t border-orange-100 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-100">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-sm"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-slate-950">
                {t.brandName}{' '}
                <span className="text-xs font-extrabold px-1.5 py-0.5 rounded bg-brand-soft text-brand">
                  {t.brandTag}
                </span>
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{foot?.about?.[lang] || t.footer.about}</p>
            <div className="space-y-2 text-xs text-slate-500">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand shrink-0" />
                {foot?.address?.[lang] || t.footer.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand shrink-0" />
                <a href="tel:+8801731553022" className="hover:text-brand font-semibold transition-colors">
                  {foot?.phone || t.footer.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <a
                  href="https://wa.me/8801731553022"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 hover:underline font-bold"
                >
                  {lang === 'bn' ? 'WhatsApp সরাসরি চ্যাট (01731-553022)' : 'WhatsApp Direct Chat (01731-553022)'}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand shrink-0" />
                {foot?.email || t.footer.email}
              </p>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900">{t.footer.quickLinks}</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              {activeCategories
                .filter((c) => c.id !== 'all')
                .map((cat) => (
                  <li key={cat.id}>
                    <a
                      href="#shop"
                      onClick={() => setSelectedCategory(cat.id)}
                      className="hover:text-brand transition-colors"
                    >
                      {cat[lang]}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900">{t.footer.support}</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button
                  onClick={() => openTrackerWithId('')}
                  className="hover:text-[#FF5416] transition-colors cursor-pointer"
                >
                  {t.nav.trackOrder}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsDashboardOpen(true)}
                  className="hover:text-[#FF5416] transition-colors cursor-pointer"
                >
                  {t.nav.merchantMode}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyTab('refund')}
                  className="hover:text-brand transition-colors cursor-pointer text-left"
                >
                  {lang === 'bn' ? 'রিটার্ন ও রিফান্ড নীতি' : 'Return & Refund Policy'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyTab('delivery')}
                  className="hover:text-brand transition-colors cursor-pointer text-left"
                >
                  {lang === 'bn' ? 'ডেলিভারি নীতিমালা' : 'Delivery Policy'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyTab('privacy')}
                  className="hover:text-brand transition-colors cursor-pointer text-left"
                >
                  {lang === 'bn' ? 'গোপনীয়তা নীতি' : 'Privacy Policy'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyTab('terms')}
                  className="hover:text-brand transition-colors cursor-pointer text-left"
                >
                  {lang === 'bn' ? 'শর্তাবলী' : 'Terms & Conditions'}
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900">{t.footer.newsletterTitle}</h4>
            <p className="text-sm text-slate-600">{t.footer.newsletterDesc}</p>
            {subscribed ? (
              <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                {t.footer.subscribed}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.newsletterPlaceholder}
                  className="flex-1 min-w-0 px-4 py-2.5 text-sm bg-[#FFF9F6] border border-orange-200/80 rounded-full focus:outline-none focus:border-brand"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-bold transition-colors cursor-pointer shrink-0"
                >
                  {t.footer.subscribe}
                </button>
              </form>
            )}

            {/* Payment & Courier Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-3">
              {['bKash', 'Nagad', 'Pathao', 'Steadfast', 'Safe COD'].map((badge) => (
                <span
                  key={badge}
                  className="px-2.5 py-1 rounded-md bg-brand-soft border border-slate-200/70 text-[11px] font-bold text-slate-700"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>{foot?.rights?.[lang] || t.footer.rights}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-semibold">
            <button onClick={() => setActivePolicyTab('privacy')} className="hover:text-brand cursor-pointer">
              {lang === 'bn' ? 'গোপনীয়তা' : 'Privacy'}
            </button>
            <span>•</span>
            <button onClick={() => setActivePolicyTab('refund')} className="hover:text-brand cursor-pointer">
              {lang === 'bn' ? 'রিফান্ড নীতি' : 'Refund Policy'}
            </button>
            <span>•</span>
            <button onClick={() => setActivePolicyTab('terms')} className="hover:text-brand cursor-pointer">
              {lang === 'bn' ? 'শর্তাবলী' : 'Terms'}
            </button>
          </div>
          <p>{t.brandName} • Powered by Akash Commerce Cloud</p>
        </div>
      </div>
    </footer>
  );
}
