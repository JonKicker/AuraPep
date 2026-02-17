import { FileCheck } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ASSETS } from '@/constants/assets';
import { SafeImage } from '@/components/ui-custom/SafeImage';
import { useCart } from '@/context/CartContext';

/**
 * Scrolls to a section on the home page.
 * - If already on "/", scrolls immediately.
 * - If on a sub-page, navigates to "/" with scroll state so AppContent can handle it.
 */
function useScrollToSection() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setCurrentView } = useCart();

  return (sectionId: string) => {
    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCurrentView('home');
      navigate('/', { state: { scrollTo: sectionId } });
    }
  };
}

export function Footer() {
  const scrollTo = useScrollToSection();

  return (
    <footer className="bg-slate-900 text-slate-400" id="site-footer">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <SafeImage
                src={ASSETS.logo}
                alt="AuraReta"
                className="w-10 h-10 rounded-lg object-cover"
              />
              <span className="text-xl font-semibold text-white tracking-tight">
                AuraReta
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-md mb-6">
              Premium research peptides for laboratory applications.
              Committed to quality, consistency, and scientific integrity.
            </p>
            <div className="flex items-center gap-2 mb-4 p-3 bg-slate-800 rounded-lg">
              <FileCheck className="w-5 h-5 text-blue-400" />
              <span className="text-sm text-slate-300">
                Janoshik COA (Certificate of Analysis) available upon request
              </span>
            </div>
            {/* Legal Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
              <span className="text-slate-700">|</span>
              <Link to="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span className="text-slate-700">|</span>
              <Link to="/research-disclaimer" className="hover:text-white transition-colors">
                Research Disclaimer
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => scrollTo('product-section')}
                  className="hover:text-white transition-colors text-left"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('about-section')}
                  className="hover:text-white transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('shipping-section')}
                  className="hover:text-white transition-colors text-left"
                >
                  Shipping Info
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('contact-section')}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('faq-section')}
                  className="hover:text-white transition-colors text-left"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('coa-section')}
                  className="hover:text-white transition-colors flex items-center gap-1 text-left"
                >
                  <FileCheck className="w-3 h-3" />
                  Request COA
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div id="contact-section">
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-slate-500">Email:</span>{' '}
                <a href="mailto:hello@supportaurareta.com" className="hover:text-white transition-colors">
                  hello@supportaurareta.com
                </a>
              </li>
              <li>
                <span className="text-slate-500">Hours:</span>{' '}
                Mon-Fri, 9AM-5PM EST
              </li>
              <li>
                <span className="text-slate-500">Location:</span>{' '}
                United States
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimer Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-amber-500 text-xs font-bold">!</span>
            </div>
            <div>
              <p className="text-sm font-medium text-amber-500 mb-1">
                Important Legal Disclaimer
              </p>
              <p className="text-sm leading-relaxed">
                All products are sold strictly for laboratory research purposes only.
                Not for human consumption. These products have not been evaluated by the FDA
                and are not intended to diagnose, treat, cure, or prevent any disease.
                By purchasing from AuraReta, you acknowledge that you are a qualified researcher
                and will use these products in accordance with all applicable laws and regulations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm">
            © {new Date().getFullYear()} AuraReta. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
