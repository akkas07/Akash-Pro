import React from 'react';
import { Award, BookOpen, CheckCircle2, Gift, Ruler, ShieldCheck, Sparkles, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const FEATURED_AUTHORS = [
  { name: 'হুমায়ূন আহমেদ', tag: 'উপন্যাস সম্রাট', query: 'হুমায়ূন আহমেদ' },
  { name: 'আরিফ আজাদ', tag: 'ইসলামী সাহিত্য', query: 'আরিফ আজাদ' },
  { name: 'রবীন্দ্রনাথ ঠাকুর', tag: 'চিরায়ত সাহিত্য', query: 'রবীন্দ্রনাথ' },
  { name: 'সত্যজিৎ রায়', tag: 'ফেলুদা সমগ্র', query: 'সত্যজিৎ' },
  { name: 'ইমাম বুখারী', tag: 'সহীহ হাদীস', query: 'বুখারী' },
  { name: 'জেমস ক্লিয়ার', tag: 'আত্ম-উন্নয়ন', query: 'জেমস ক্লিয়ার' },
  { name: 'আনিসুল হক', tag: 'মুক্তিযুদ্ধ ও উপন্যাস', query: 'আনিসুল হক' },
  { name: 'রকিব হাসান', tag: 'তিন গোয়েন্দা', query: 'রকিব হাসান' },
];

const FASHION_SIZES = [
  { size: 'S (36)', chest: '36"', length: '40"–42"', waist: '30"', fit: 'স্লিম ফিট' },
  { size: 'M (38)', chest: '38"', length: '42"–44"', waist: '32"', fit: 'রেগুলার ফিট' },
  { size: 'L (40)', chest: '40"', length: '44"–46"', waist: '34"', fit: 'কমফোর্ট ফিট' },
  { size: 'XL (42)', chest: '42"', length: '45"–47"', waist: '36"', fit: 'রিল্যাক্সড ফিট' },
  { size: 'XXL (44)', chest: '44"', length: '46"–48"', waist: '38"', fit: 'প্লাস ফিট' },
];

export default function StoreAuthenticShowcase() {
  const { lang, activeTenant, setSearchQuery, setSelectedCategory } = useStore();
  const niche = activeTenant?.niche;

  const filterByQuery = (q) => {
    setSelectedCategory('all');
    setSearchQuery(q);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (niche === 'books') {
    return (
      <section className="py-14 sm:py-18 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Popular Authors Quick-Filter Wall */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
                  <BookOpen className="w-3.5 h-3.5" />
                  {lang === 'bn' ? 'জনপ্রিয় লেখক কর্নার' : 'POPULAR AUTHORS CORNER'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
                  {lang === 'bn' ? 'পছন্দের লেখকের বই ১ ক্লিকে খুঁজুন' : 'Browse Books by Renowned Authors'}
                </h2>
              </div>
              <button
                onClick={() => filterByQuery('')}
                className="text-xs font-extrabold text-brand hover:underline cursor-pointer"
              >
                {lang === 'bn' ? 'সব ৫০টি বই দেখুন →' : 'View All 50 Books →'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
              {FEATURED_AUTHORS.map((author) => (
                <button
                  key={author.name}
                  onClick={() => filterByQuery(author.query)}
                  className="velora-card p-3 sm:p-4 rounded-2xl bg-slate-50 hover:bg-brand-soft border border-slate-200/80 hover:border-brand text-left flex items-center gap-2.5 sm:gap-3 cursor-pointer transition-all"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand text-white font-extrabold text-xs sm:text-sm flex items-center justify-center shrink-0">
                    {author.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-extrabold text-slate-950 truncate">{author.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{author.tag}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Gift Wrap & Reader Guarantee Strip */}
          <div className="rounded-3xl p-6 sm:p-8 bg-slate-950 text-white grid md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-extrabold">
                <Gift className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'প্রিয়জনকে বই উপহার দিন' : 'GIFT BOOKS WITH LOVE'}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                {lang === 'bn'
                  ? 'প্রতিটি বইয়ে ফ্রি বুকমার্ক, বাবল-র‍্যাপ সুরক্ষা ও ৫% রিওয়ার্ড পয়েন্ট!'
                  : 'Free Bookmark, Bubble-Wrap Protection & 5% Reader Rewards on Every Order!'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === 'bn'
                  ? 'আকাশ বুক শপের প্রতিটি বই সরাসরি মূল প্রকাশনী থেকে সংগৃহীত। ঢাকার ভেতরে ২৪ ঘণ্টায় এবং সারাদেশে ৪৮ ঘণ্টায় ক্যাশ অন ডেলিভারিতে বই পৌঁছে যাবে।'
                  : 'Every title is sourced directly from verified publishers—delivered within 24h in Dhaka and 48h across Bangladesh.'}
              </p>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-white/10 border border-white/10 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
                <span>{lang === 'bn' ? '১০০% অরিজিনাল প্রকাশনী গ্যারান্টি' : '100% Original Publisher Editions'}</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/10 border border-white/10 flex items-center gap-2.5">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{lang === 'bn' ? 'কুপন "LAUNCH2027"-এ ১৫% ছাড়' : '15% OFF with code "LAUNCH2027"'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (niche === 'fashion') {
    return (
      <section className="py-14 sm:py-18 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 items-start">
          {/* Boutique Size Guide Chart */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl border border-slate-200/80 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand bg-brand-soft px-3 py-1 rounded-full">
                  <Ruler className="w-3.5 h-3.5" />
                  {lang === 'bn' ? 'বুটিক সাইজ চার্ট (ইঞ্চি)' : 'BOUTIQUE SIZE GUIDE (INCHES)'}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 mt-2">
                  {lang === 'bn' ? 'থ্রি-পিস, কুর্তি ও আবায়া পারফেক্ট ফিট গাইড' : '3-Piece, Kurti & Abaya Size Guide'}
                </h2>
              </div>
            </div>

            <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200/80">
              <table className="w-full min-w-[380px] text-xs sm:text-sm text-left">
                <thead className="bg-slate-100/80 text-[11px] uppercase text-slate-500">
                  <tr>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-extrabold">{lang === 'bn' ? 'সাইজ' : 'Size'}</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-extrabold">{lang === 'bn' ? 'বডি / চেস্ট' : 'Chest'}</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-extrabold">{lang === 'bn' ? 'লম্বা' : 'Length'}</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-extrabold">{lang === 'bn' ? 'কোমর' : 'Waist'}</th>
                    <th className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-extrabold">{lang === 'bn' ? 'ফিট' : 'Fit'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FASHION_SIZES.map((row) => (
                    <tr key={row.size} className="hover:bg-brand-soft/40">
                      <td className="px-2.5 sm:px-4 py-2.5 font-extrabold text-brand whitespace-nowrap">{row.size}</td>
                      <td className="px-2.5 sm:px-4 py-2.5 font-semibold text-slate-800 whitespace-nowrap">{row.chest}</td>
                      <td className="px-2.5 sm:px-4 py-2.5 text-slate-600 whitespace-nowrap">{row.length}</td>
                      <td className="px-2.5 sm:px-4 py-2.5 text-slate-600 whitespace-nowrap">{row.waist}</td>
                      <td className="px-2.5 sm:px-4 py-2.5 text-slate-500 whitespace-nowrap">{row.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500">
              {lang === 'bn'
                ? '★ শাড়ির দৈর্ঘ্য: ১২ হাত + আলাদা ম্যাচিং ব্লাউজ পিস। আবায়া লম্বা: ৫২ / ৫৪ / ৫৬ ইঞ্চি উপলব্ধ।'
                : '★ Sarees include full 12 Haat drape + unstitched blouse piece. Abayas available in 52/54/56" length.'}
            </p>
          </div>

          {/* Fabric Authenticity & Boutique Promise */}
          <div className="lg:col-span-5 rounded-3xl bg-slate-950 text-white p-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              {lang === 'bn' ? 'আকাশ ফ্যাশন কোয়ালিটি প্রমিস' : 'AKASH FASHION QUALITY PROMISE'}
            </span>
            <h3 className="text-xl font-extrabold leading-snug">
              {lang === 'bn'
                ? 'ডেলিভারি ম্যানের সামনে কাপড় ও রঙ চেক করে নিন!'
                : 'Check Fabric & Shade Right at Your Doorstep!'}
            </h3>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="p-3 rounded-2xl bg-white/8 border border-white/10 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>
                  {lang === 'bn'
                    ? 'হাতে বোনা ঢাকাই জামদানি, মিরপুর কাতান, অরিজিনাল সুইস লন ও দুবাই চেরি ফ্যাব্রিক — ১০০% রঙপাকা গ্যারান্টি।'
                    : 'Authentic Dhakai Jamdani, Mirpur Katan, Swiss Lawn & Dubai Cherry fabrics with colorfast guarantee.'}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-white/8 border border-white/10 flex items-start gap-2.5">
                <Tag className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {lang === 'bn'
                    ? 'যেকোনো সাইজ সমস্যায় ৭ দিনের মধ্যে ফ্রি এক্সচেঞ্জ সুবিধা + "LAUNCH2027" কোডে ১৫% ফ্ল্যাট ছাড়।'
                    : '7-day effortless size exchange + 15% flat discount using promo code "LAUNCH2027".'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}
