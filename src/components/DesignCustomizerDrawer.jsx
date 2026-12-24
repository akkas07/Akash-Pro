import React from 'react';
import {
  Check,
  LayoutGrid,
  Palette,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { THEME_PRESETS, useStore } from '../context/StoreContext';

export default function DesignCustomizerDrawer() {
  const {
    lang,
    themeConfig,
    applyThemePreset,
    updateTheme,
    resetTheme,
    isCustomizerOpen,
    setIsCustomizerOpen,
  } = useStore();

  if (!isCustomizerOpen) return null;

  const cardStyles = [
    {
      id: 'modern',
      bn: 'মডার্ন গ্লো',
      en: 'Modern Glow',
      descBn: 'সাদা কার্ড + স্মুথ গ্লো হোভার',
      descEn: 'Clean white + luminous hover',
    },
    {
      id: 'editorial',
      bn: 'মিনিমাল ক্লিন',
      en: 'Minimal Clean',
      descBn: 'শার্প বর্ডার + ফুল বাটন',
      descEn: 'Crisp border + full CTA',
    },
    {
      id: 'dark',
      bn: 'ডার্ক লাক্সারি',
      en: 'Dark Luxury',
      descBn: 'প্রিমিয়াম ডার্ক টেক লুক',
      descEn: 'Deep obsidian tech card',
    },
    {
      id: 'horizontal',
      bn: 'কম্প্যাক্ট লিস্ট',
      en: 'Compact List',
      descBn: 'পাশাপাশি ছবি ও বিবরণ',
      descEn: 'Side-by-side rapid view',
    },
  ];

  const heroStyles = [
    { id: 'gradient', bn: 'ব্র্যান্ড গ্রেডিয়েন্ট', en: 'Brand Gradient' },
    { id: 'dark', bn: 'ডার্ক প্রো', en: 'Dark Obsidian' },
    { id: 'minimal', bn: 'লাইট মিনিমাল', en: 'Light Minimal' },
  ];

  const radiusOptions = [
    { id: 'sharp', bn: 'শার্প', en: 'Sharp' },
    { id: 'rounded', bn: 'রাউন্ডেড', en: 'Rounded' },
    { id: 'soft', bn: 'এক্সট্রা সফট', en: 'Extra Soft' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex justify-end"
      onClick={() => setIsCustomizerOpen(false)}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-[100dvh] shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div
          className="px-4 sm:px-6 py-4 sm:py-5 text-white flex items-center justify-between gap-2"
          style={{ backgroundColor: 'var(--brand-primary)' }}
        >
          <div className="flex items-center gap-2.5">
            <Palette className="w-5 h-5" />
            <div>
              <h2 className="text-base sm:text-lg font-extrabold">
                {lang === 'bn' ? 'লাইভ ডিজাইন ও কার্ড স্টুডিও' : 'Live Design & Card Studio'}
              </h2>
              <p className="text-[11px] text-white/90">
                {lang === 'bn'
                  ? 'যেকোনো কালার ও কার্ড স্টাইল ক্লিক করলেই সাথে সাথে বদলে যাবে'
                  : 'Customize colors, card style & layout live—accounting stays intact'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCustomizerOpen(false)}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Controls */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6">
          {/* 1. Color Theme Presets */}
          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {lang === 'bn' ? '১. কালার থিম বেছে নিন' : '1. Brand Color Theme'}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {THEME_PRESETS.map((preset) => {
                const active = themeConfig.presetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => applyThemePreset(preset.id)}
                    className={`p-3 rounded-2xl border-2 flex items-center gap-2.5 text-left transition-all cursor-pointer active:scale-98 ${
                      active
                        ? 'border-slate-950 bg-slate-50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: preset.primary }}
                    >
                      {active && <Check className="w-4 h-4" />}
                    </span>
                    <span className="text-xs font-extrabold text-slate-900 truncate">
                      {preset.name[lang]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Custom Color Picker */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
              <div className="text-xs">
                <p className="font-extrabold text-slate-800">
                  {lang === 'bn' ? 'নিজের পছন্দের কালার পিক করুন' : 'Custom Brand Color'}
                </p>
                <p className="text-[11px] font-mono text-slate-500">{themeConfig.primaryColor}</p>
              </div>
              <input
                type="color"
                value={themeConfig.primaryColor}
                onChange={(e) => updateTheme({ primaryColor: e.target.value })}
                className="w-11 h-9 rounded-lg border border-slate-300 cursor-pointer bg-white p-0.5"
              />
            </div>
          </div>

          {/* 2. Product Card Style */}
          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5" />
              {lang === 'bn' ? '২. প্রোডাক্ট কার্ড স্টাইল' : '2. Product Card Style'}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {cardStyles.map((cs) => {
                const active = themeConfig.cardStyle === cs.id;
                return (
                  <button
                    key={cs.id}
                    onClick={() => updateTheme({ cardStyle: cs.id })}
                    className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer active:scale-98 ${
                      active
                        ? 'border-brand bg-brand-soft'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <p className="text-xs font-extrabold text-slate-900">{lang === 'bn' ? cs.bn : cs.en}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {lang === 'bn' ? cs.descBn : cs.descEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Hero Style */}
          <div className="space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {lang === 'bn' ? '৩. হিরো ব্যানার স্টাইল' : '3. Hero Banner Style'}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {heroStyles.map((hs) => {
                const active = themeConfig.heroStyle === hs.id;
                return (
                  <button
                    key={hs.id}
                    onClick={() => updateTheme({ heroStyle: hs.id })}
                    className={`py-2.5 px-2 rounded-xl text-xs font-extrabold border-2 transition-all cursor-pointer ${
                      active
                        ? 'border-brand bg-brand text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {lang === 'bn' ? hs.bn : hs.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Corner Radius & Columns */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {lang === 'bn' ? 'কর্নার স্টাইল' : 'Corner Radius'}
              </p>
              <div className="flex flex-col gap-1.5">
                {radiusOptions.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => updateTheme({ cardRadius: r.id })}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border text-left cursor-pointer ${
                      themeConfig.cardRadius === r.id
                        ? 'border-brand bg-brand-soft text-brand'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    {lang === 'bn' ? r.bn : r.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {lang === 'bn' ? 'ডেস্কটপ কলাম' : 'Desktop Grid'}
              </p>
              <div className="flex flex-col gap-1.5">
                {[3, 4].map((cols) => (
                  <button
                    key={cols}
                    onClick={() => updateTheme({ desktopCols: cols })}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border text-left cursor-pointer ${
                      themeConfig.desktopCols === cols
                        ? 'border-brand bg-brand-soft text-brand'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    {lang === 'bn' ? `${cols} কলাম গ্রিড` : `${cols} Columns`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5. Card Element Toggles */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {lang === 'bn' ? 'কার্ডে যা যা দেখাবে' : 'Card Elements'}
            </p>
            {[
              { key: 'showRating', bn: 'রেটিং ও রিভিউ দেখান', en: 'Show Star Rating' },
              { key: 'showSwatches', bn: 'কালার অপশন দেখান', en: 'Show Color Swatches' },
              { key: 'showBadges', bn: 'ডিসকাউন্ট ও ব্যাজ দেখান', en: 'Show Badges & Discount' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-slate-800 cursor-pointer"
              >
                <span>{lang === 'bn' ? item.bn : item.en}</span>
                <input
                  type="checkbox"
                  checked={!!themeConfig[item.key]}
                  onChange={(e) => updateTheme({ [item.key]: e.target.checked })}
                  className="w-4 h-4 accent-slate-900 cursor-pointer"
                />
              </label>
            ))}
          </div>

          {/* 6. Custom Store Name Live Override */}
          <div className="space-y-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand" />
              {lang === 'bn' ? 'নিজের প্রতিষ্ঠানের নাম বদলান' : 'Customize Store Name'}
            </p>
            <input
              type="text"
              value={themeConfig.customBrandBn}
              onChange={(e) => updateTheme({ customBrandBn: e.target.value })}
              placeholder="আকাশ গ্যাজেট হাউস"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
            />
            <input
              type="text"
              value={themeConfig.customBrandEn}
              onChange={(e) => updateTheme({ customBrandEn: e.target.value })}
              placeholder="Akash Gadget House"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
            />
          </div>
        </div>

        {/* Footer Reset */}
        <div className="p-4 border-t border-slate-200 flex items-center gap-2.5 bg-white">
          <button
            onClick={resetTheme}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'রিসেট' : 'Reset'}</span>
          </button>
          <button
            onClick={() => setIsCustomizerOpen(false)}
            className="flex-1 py-2.5 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-extrabold cursor-pointer"
          >
            {lang === 'bn' ? 'ডিজাইন সেভ হয়েছে ✓' : 'Done & Saved ✓'}
          </button>
        </div>
      </aside>
    </div>
  );
}
