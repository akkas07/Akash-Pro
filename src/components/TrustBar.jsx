import React from 'react';
import { CreditCard, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ICONS = [Truck, ShieldCheck, CreditCard, RefreshCw];

export default function TrustBar() {
  const { lang, t, activeShopConfig } = useStore();
  const items = activeShopConfig?.trust?.[lang] || t.trust;

  return (
    <section className="py-8" style={{ backgroundColor: 'var(--page-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={idx}
                className="velora-card bg-white p-4 rounded-2xl border border-slate-200/80 flex items-start gap-3.5 cursor-default"
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-soft border border-slate-200/60 text-brand flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-950">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
