import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider, useCart } from '@/context/CartContext';
import { AgeVerification } from '@/components/ui-custom/AgeVerification';
import { Navigation } from '@/components/ui-custom/Navigation';
import { CartDrawer } from '@/components/ui-custom/CartDrawer';
import { Footer } from '@/components/ui-custom/Footer';
import { StickyMobileCTA } from '@/components/ui-custom/StickyMobileCTA';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProductSection } from '@/components/sections/ProductSection';
import { SocialProofSection } from '@/components/sections/SocialProofSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { CheckoutSection } from '@/components/sections/CheckoutSection';
import { ConfirmationSection } from '@/components/sections/ConfirmationSection';
import { ThankYou } from '@/pages/ThankYou';
import { AdminOrders } from '@/pages/AdminOrders';
import { PrivacyPolicy } from '@/pages/PrivacyPolicy';
import { AccessDenied } from '@/pages/AccessDenied';
import { Terms } from '@/pages/Terms';
import { ResearchDisclaimer } from '@/pages/ResearchDisclaimer';
import { Shipping } from '@/pages/Shipping';
import { About } from '@/pages/About';
import { Contact } from '@/pages/Contact';
import { FAQPage } from '@/pages/FAQ';
import './App.css';

function AppContent() {
  const { currentView } = useCart();
  const location = useLocation();

  // When navigating from a sub-page back to home with a scrollTo target,
  // scroll to the correct section once the home sections are in the DOM.
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (target && currentView === 'home') {
      const timer = setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [location.state, currentView]);

  return (
    <>
      {currentView === 'home' && (
        <>
          <main>
            <HeroSection />
            <ProductSection />
            <SocialProofSection />
            <FAQSection />
          </main>
          <Footer />
          <StickyMobileCTA />
        </>
      )}
      {currentView === 'checkout' && <CheckoutSection />}
      {currentView === 'confirmation' && <ConfirmationSection />}
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <AgeVerification />
        <Navigation />
        <CartDrawer />
        <Routes>
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/research-disclaimer" element={<ResearchDisclaimer />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/access-denied" element={<AccessDenied />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="*" element={<AppContent />} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;
