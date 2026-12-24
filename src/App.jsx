import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ProductGrid from './components/ProductGrid';
import WhyUsSection from './components/WhyUsSection';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTrackerModal from './components/OrderTrackerModal';
import BusinessDashboardModal from './components/BusinessDashboardModal';
import AiAssistantWidget from './components/AiAssistantWidget';

export default function App() {
  const { toast } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F6] text-slate-900">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <TrustBar />
        <ProductGrid />
        <WhyUsSection />
      </main>

      <Footer />

      {/* Interactive Overlays */}
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderTrackerModal />
      <BusinessDashboardModal />
      <AiAssistantWidget />

      {/* Toast Notification */}
      {toast && (
        <div className="pointer-events-none fixed bottom-6 left-6 z-[60] max-w-sm px-5 py-3 rounded-full bg-slate-950 text-white text-xs sm:text-sm font-semibold shadow-2xl border border-orange-500/30 flex items-center gap-2 animate-fade-in-up">
          <CheckCircle2 className="w-4 h-4 text-[#FF5416] shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
