import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, ArrowRight, Zap } from 'lucide-react';

export function StickyMobileCTA() {
  const { cart, setIsCartOpen, selectedBundle, addOnSelected, addToCart } = useCart();
  const [isVisible, setIsVisible] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const productSection = document.getElementById('product-section');
      if (productSection) {
        const rect = productSection.getBoundingClientRect();
        setIsVisible(rect.top < -100 && !cart);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [cart]);

  const handleClick = () => {
    if (cart) {
      setIsCartOpen(true);
    } else {
      setIsAdding(true);
      addToCart();
      setTimeout(() => setIsAdding(false), 500);
    }
  };

  const getPrice = () => {
    if (!selectedBundle) return 265;
    let price = selectedBundle.price;
    if (addOnSelected) price += 22;
    return price;
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 p-4 shadow-lg lg:hidden">
      {/* Free Shipping Tag */}
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
        <Zap className="w-3 h-3" />
        FREE Shipping
      </div>
      
      <div className="flex items-center justify-between gap-4 mt-2">
        <div className="flex-1">
          <p className="text-sm text-slate-500">
            {selectedBundle?.name || '5 Vial Kit - 10mg'}
            {addOnSelected && ' + Reconstitution Kit'}
          </p>
          <p className="text-xl font-bold text-slate-900">${getPrice()}</p>
        </div>
        <Button
          onClick={handleClick}
          disabled={isAdding}
          className="bg-slate-900 hover:bg-slate-800 text-white px-6"
        >
          {isAdding ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </span>
          ) : cart ? (
            <>
              <ShoppingCart className="w-4 h-4 mr-2" />
              View Cart
            </>
          ) : (
            <>
              Add to Cart
              <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
