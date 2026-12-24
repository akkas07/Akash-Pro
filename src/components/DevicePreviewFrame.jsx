import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  Monitor,
  RotateCw,
  Smartphone,
  Sparkles,
  Store,
  Tablet,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const DEVICE_SPECS = {
  tablet: {
    width: 768,
    height: 1024,
    labelBn: 'ট্যাবলেট ভিউ',
    labelEn: 'Tablet View',
    radius: 'rounded-[34px]',
    bezelPadding: 'p-3.5 sm:p-4',
  },
  mobile: {
    width: 390,
    height: 844,
    labelBn: 'মোবাইল ভিউ',
    labelEn: 'Mobile View',
    radius: 'rounded-[44px]',
    bezelPadding: 'p-3',
  },
};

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
    return `rgba(${r}, ${g}, ${b}, 0.28)`;
  } catch {
    return 'rgba(239, 73, 13, 0.28)';
  }
}

export default function DevicePreviewFrame({ children }) {
  const {
    lang,
    t,
    themeConfig,
    viewportMode,
    setViewportMode,
    activeTenant,
    tenants,
    switchTenantShop,
  } = useStore();

  const iframeRef = useRef(null);
  const [mountNode, setMountNode] = useState(null);
  const [isLandscape, setIsLandscape] = useState(false);
  const [windowDims, setWindowDims] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    setIsLandscape(false);
  }, [viewportMode]);

  useEffect(() => {
    const onResize = () =>
      setWindowDims({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Build self-contained srcDoc with exact <base href> & copied stylesheets/fonts
  // so Tailwind media queries (390px / 768px) trigger natively with ZERO network reload or frame blocking.
  const srcDoc = useMemo(() => {
    if (typeof document === 'undefined') return '';
    const baseHref = new URL('./', window.location.href).href;
    const styleNodes = Array.from(
      document.querySelectorAll('link[rel="stylesheet"], style')
    )
      .map((node) => {
        if (node.tagName === 'LINK' && node.href) {
          return `<link rel="stylesheet" href="${node.href}" />`;
        }
        return node.outerHTML;
      })
      .join('\n');

    return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <base href="${baseHref}" />
    ${styleNodes}
  </head>
  <body class="antialiased" style="margin:0;overflow-x:clip;">
    <div id="akash-preview-root"></div>
  </body>
</html>`;
  }, []);

  const syncIframeTheme = (doc) => {
    if (!doc?.documentElement || !themeConfig) return;
    const root = doc.documentElement;
    const radiusMap = { sharp: '10px', rounded: '24px', soft: '32px' };
    root.lang = lang;
    root.style.setProperty('--brand-primary', themeConfig.primaryColor);
    root.style.setProperty(
      '--brand-primary-dark',
      themeConfig.darkColor || darkenHex(themeConfig.primaryColor)
    );
    root.style.setProperty('--brand-soft', themeConfig.softColor);
    root.style.setProperty('--brand-glow', hexToGlow(themeConfig.primaryColor));
    root.style.setProperty('--page-bg', themeConfig.pageBg);
    root.style.setProperty(
      '--card-radius',
      radiusMap[themeConfig.cardRadius] || '24px'
    );
    if (doc.body) {
      doc.body.style.backgroundColor = themeConfig.pageBg;
    }
  };

  const attachMountNode = () => {
    const doc = iframeRef.current?.contentDocument;
    if (!doc) return;
    syncIframeTheme(doc);
    const rootEl = doc.getElementById('akash-preview-root');
    if (rootEl) setMountNode(rootEl);
  };

  // Sync live theme / language changes into the preview iframe
  useEffect(() => {
    const doc = iframeRef.current?.contentDocument;
    if (doc) syncIframeTheme(doc);
  }, [themeConfig, lang, mountNode]);

  // Fallback attach if iframe loaded synchronously before React attached onLoad
  useEffect(() => {
    const timer = setTimeout(attachMountNode, 60);
    return () => clearTimeout(timer);
  }, [srcDoc]);

  const spec = DEVICE_SPECS[viewportMode] || DEVICE_SPECS.mobile;
  const frameW = isLandscape ? spec.height : spec.width;
  const frameH = isLandscape ? spec.width : spec.height;
  const viewportH = Math.min(frameH, Math.max(560, windowDims.h - 155));

  // Gracefully scale down if the user's browser window is narrower than the simulated device
  const availableW = Math.max(300, windowDims.w - 48);
  const scale =
    frameW + 32 > availableW
      ? Number((availableW / (frameW + 32)).toFixed(3))
      : 1;

  const modes = [
    { id: 'desktop', icon: Monitor, bn: 'পিসি', en: 'PC', dim: '100%' },
    { id: 'tablet', icon: Tablet, bn: 'ট্যাব', en: 'Tablet', dim: '768px' },
    { id: 'mobile', icon: Smartphone, bn: 'মোবাইল', en: 'Mobile', dim: '390px' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Top Interactive Responsive Preview Control Bar */}
      <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-xl border-b border-white/10 px-3 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Brand & Active Shop Switcher */}
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md shrink-0"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="hidden md:block leading-tight">
              <p className="text-xs font-extrabold text-white truncate max-w-[160px]">
                {t.brandName}
              </p>
              <p className="text-[10px] text-slate-400">
                {lang === 'bn' ? 'লাইভ রেসপন্সিভ প্রিভিউ' : 'Live Responsive Preview'}
              </p>
            </div>

            {tenants.length > 1 && (
              <div className="hidden lg:flex items-center gap-1 ml-2 pl-2 border-l border-white/10">
                {tenants.map((tn) => {
                  const active = tn.id === activeTenant?.id;
                  return (
                    <button
                      key={tn.id}
                      onClick={() => switchTenantShop(tn.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-brand text-white'
                          : 'bg-white/8 text-slate-300 hover:bg-white/15 hover:text-white'
                      }`}
                    >
                      {tn.niche === 'books' ? (
                        <BookOpen className="w-3 h-3" />
                      ) : tn.niche === 'fashion' ? (
                        <Sparkles className="w-3 h-3" />
                      ) : (
                        <Store className="w-3 h-3" />
                      )}
                      <span>{lang === 'bn' ? tn.nameBn : tn.nameEn}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Center: PC / Tablet / Mobile Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Responsive viewport preview"
            className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/15 shadow-lg"
          >
            {modes.map((m) => {
              const Icon = m.icon;
              const active = viewportMode === m.id;
              return (
                <button
                  key={m.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewportMode(m.id)}
                  className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                    active
                      ? 'bg-brand text-white shadow-md'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? m.bn : m.en}</span>
                  <span className="hidden sm:inline text-[10px] opacity-80 font-mono">
                    ({m.dim})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Dimensions + Rotate + Exit */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-white/8 border border-white/12 text-[11px] font-mono text-slate-300">
              {frameW} × {frameH}px
            </span>
            <button
              onClick={() => setIsLandscape((v) => !v)}
              title={
                lang === 'bn'
                  ? 'স্ক্রিন ঘোরান (Portrait / Landscape)'
                  : 'Rotate orientation'
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-brand text-white text-xs font-bold border border-white/15 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {lang === 'bn' ? 'ঘোরান' : 'Rotate'}
              </span>
            </button>
            <button
              onClick={() => setViewportMode('desktop')}
              title={lang === 'bn' ? 'ফুল পিসি ভিউতে ফিরুন' : 'Back to full PC view'}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-slate-950 hover:bg-brand hover:text-white text-xs font-extrabold cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {lang === 'bn' ? 'বন্ধ করুন' : 'Exit'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Studio Preview Canvas with Real Interactive Hardware Frame */}
      <div
        className="flex-1 overflow-auto py-5 sm:py-7 px-4 flex flex-col items-center justify-start"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, rgba(239, 73, 13, 0.22), transparent 52%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 40px 40px, 40px 40px',
        }}
      >
        <div
          style={{
            width: `${frameW + 28}px`,
            transform: scale < 1 ? `scale(${scale})` : undefined,
            transformOrigin: 'top center',
          }}
          className="transition-all duration-300"
        >
          {/* Realistic Device Bezel */}
          <div
            className={`relative bg-slate-900 border-[3px] border-slate-700/90 shadow-[0_32px_90px_-12px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.08)] ${spec.radius} ${spec.bezelPadding}`}
          >
            {/* Mobile Top Speaker / Camera Notch */}
            {viewportMode === 'mobile' && !isLandscape && (
              <div className="flex items-center justify-center pb-2.5">
                <div className="w-24 h-4 rounded-full bg-black border border-slate-800 flex items-center justify-end pr-2">
                  <span className="w-2 h-2 rounded-full bg-slate-800" />
                </div>
              </div>
            )}

            {/* Tablet Camera Dot */}
            {viewportMode === 'tablet' && (
              <div className="flex items-center justify-center pb-2">
                <span className="w-2 h-2 rounded-full bg-slate-700" />
              </div>
            )}

            {/* Instant Portal Iframe — True Responsive Breakpoints with Zero Frame-Blocking */}
            <div
              className="bg-white overflow-hidden rounded-[22px] sm:rounded-[26px] ring-1 ring-black/20"
              style={{
                width: `${frameW}px`,
                height: `${viewportH}px`,
              }}
            >
              <iframe
                ref={iframeRef}
                srcDoc={srcDoc}
                onLoad={attachMountNode}
                title={`${t.brandName} — ${spec.labelEn}`}
                className="w-full h-full border-0 bg-white block"
              />
              {mountNode && createPortal(children, mountNode)}
            </div>

            {/* Bottom Home Gesture Pill */}
            <div className="flex items-center justify-center pt-2.5">
              <div className="w-28 h-1 rounded-full bg-slate-600/80" />
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-4 font-medium">
            {lang === 'bn'
              ? `${spec.labelBn} (${frameW}px) • ভেতরে স্ক্রল, ক্লিক, কার্ট ও মেনু সরাসরি ব্যবহার করে রেসপন্সিভ যাচাই করুন`
              : `${spec.labelEn} (${frameW}px) • Scroll, tap buttons, test menus & checkout live inside the frame`}
          </p>
        </div>
      </div>
    </div>
  );
}
