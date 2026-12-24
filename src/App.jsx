import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from './context/StoreContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ProductGrid from './components/ProductGrid';
import EcosystemHubSection from './components/EcosystemHubSection';
import WhyUsSection from './components/WhyUsSection';
import StoreAuthenticShowcase from './components/StoreAuthenticShowcase';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutPageView from './components/CheckoutPageView';
import OrderTrackerModal from './components/OrderTrackerModal';
import CustomerAuthModal from './components/CustomerAuthModal';
import CustomerPortalView from './components/CustomerPortalView';
import AdminPanelView from './components/AdminPanelView';
import OpenShopSaaSView, { SubscriptionPlansSection } from './components/OpenShopSaaSView';
import DesignCustomizerDrawer from './components/DesignCustomizerDrawer';
import AiAssistantWidget from './components/AiAssistantWidget';
import DevicePreviewFrame from './components/DevicePreviewFrame';
import LegalPoliciesModal from './components/LegalPoliciesModal';

export default function App() {
  const { toast, activeView, activeTenant, viewportMode, isPreviewFrame } = useStore();
  const isSubStore = activeTenant && activeTenant.id !== 'tenant-main';

  const appContent = (
    <div
      className="min-h-screen flex flex-col text-slate-900 transition-colors duration-300"
      style={{ backgroundColor: 'var(--page-bg)' }}
    >
      <div className="no-print">
        <Navbar />
      </div>

      <main className="flex-1">
        {activeView === 'admin' ? (
          <AdminPanelView />
        ) : activeView === 'account' ? (
          <CustomerPortalView />
        ) : activeView === 'checkout' ? (
          <CheckoutPageView />
        ) : activeView === 'open-shop' ? (
          <OpenShopSaaSView />
        ) : (
          <>
            <Hero />
            <TrustBar />
            <ProductGrid />
            {isSubStore ? (
              <StoreAuthenticShowcase />
            ) : (
              <>
                <WhyUsSection />
                <SubscriptionPlansSection />
                <EcosystemHubSection />
              </>
            )}
          </>
        )}
      </main>

      <div className="no-print">
        <Footer />
      </div>

      {/* Global Interactive Overlays */}
      <div className="no-print">
        <ProductModal />
        <CartDrawer />
        <OrderTrackerModal />
        <CustomerAuthModal />
        <DesignCustomizerDrawer />
        <LegalPoliciesModal />
        <AiAssistantWidget />
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="pointer-events-none fixed bottom-20 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto z-[60] sm:max-w-sm px-4 sm:px-5 py-3 rounded-2xl sm:rounded-full bg-slate-950 text-white text-xs sm:text-sm font-semibold shadow-2xl border border-orange-500/30 flex items-center gap-2 animate-fade-in-up">
          <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
          <span className="truncate">{toast.message}</span>
        </div>
      )}
    </div>
  );

  if (!isPreviewFrame && viewportMode !== 'desktop') {
    return <DevicePreviewFrame>{appContent}</DevicePreviewFrame>;
  }

  return appContent;
}
