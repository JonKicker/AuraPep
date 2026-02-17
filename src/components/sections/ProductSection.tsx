import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { useCart, BUNDLES, ADDON } from '@/context/CartContext';
import { ASSETS } from '@/constants/assets';
import { SafeImage } from '@/components/ui-custom/SafeImage';
import { Check, Sparkles, TrendingUp, Package, ShoppingCart, FileCheck, Zap } from 'lucide-react';

export function ProductSection() {
  const { 
    selectedBundle, 
    setSelectedBundle, 
    addOnSelected, 
    setAddOnSelected, 
    coaRequested,
    setCoaRequested,
    addToCart 
  } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart();
    setTimeout(() => setIsAdding(false), 500);
  };

  const getBundleStyles = (bundle: typeof BUNDLES[0]) => {
    const isSelected = selectedBundle?.id === bundle.id;
    
    if (bundle.id === 'ten-kit') {
      return isSelected 
        ? 'border-purple-500 bg-purple-50/50 ring-2 ring-purple-500/20'
        : 'border-slate-200 hover:border-purple-300 hover:bg-purple-50/30';
    }
    if (bundle.badge === 'Most Popular') {
      return isSelected 
        ? 'border-blue-500 bg-blue-50/50 ring-2 ring-blue-500/20'
        : 'border-slate-200 hover:border-blue-300 hover:bg-blue-50/30';
    }
    if (bundle.badge === 'Good Value') {
      return isSelected 
        ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20'
        : 'border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30';
    }
    return isSelected 
      ? 'border-slate-900 bg-slate-50 ring-2 ring-slate-900/20'
      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50';
  };

  const getBadgeStyles = (bundle: typeof BUNDLES[0]) => {
    if (bundle.id === 'ten-kit') {
      return 'bg-purple-100 text-purple-700 border-purple-200';
    }
    if (bundle.badge === 'Most Popular') {
      return 'bg-blue-100 text-blue-700 border-blue-200';
    }
    if (bundle.badge === 'Good Value') {
      return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    }
    return 'bg-slate-100 text-slate-700 border-slate-200';
  };

  const getProductImage = () => {
    if (selectedBundle?.strength === '20mg') {
      return ASSETS.vial20;
    }
    return ASSETS.vial10;
  };

  const getProductLabel = () => {
    if (selectedBundle?.strength === '20mg') {
      return '20mg / Vial';
    }
    return '10mg / Vial';
  };

  return (
    <section id="product-section" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Free Shipping Banner */}
        <div className="mb-12 p-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl text-white text-center shadow-lg shadow-green-500/25">
          <div className="flex items-center justify-center gap-2">
            <Zap className="w-5 h-5" />
            <span className="font-bold text-lg">Limited Time Offer: FREE Shipping on All Orders!</span>
            <Zap className="w-5 h-5" />
          </div>
          <p className="text-sm text-green-100 mt-1">No minimum purchase required. Ends soon!</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-12">
              <SafeImage
                src={getProductImage()}
                alt="GLP-3 RT research vial"
                className="max-w-full max-h-full object-contain drop-shadow-2xl"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute top-4 left-4">
              <Badge className="bg-slate-900 text-white border-0 px-3 py-1.5 text-sm font-medium">
                {getProductLabel()}
              </Badge>
            </div>

            {/* COA Badge */}
            {coaRequested && (
              <div className="absolute top-4 right-4">
                <Badge className="bg-blue-500 text-white border-0 px-3 py-1.5 text-sm font-medium flex items-center gap-1">
                  <FileCheck className="w-4 h-4" />
                  COA Requested
                </Badge>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
                GLP-3 RT (Retatrutide)
              </h2>
              <p className="text-slate-600 text-lg">
                Premium research peptide for laboratory applications
              </p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900">
                  ${selectedBundle?.price || 265}
                </span>
                {selectedBundle && selectedBundle.savings > 0 && (
                  <span className="text-lg text-slate-500 line-through">
                    ${selectedBundle.originalPrice}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-amber-600 font-medium">
                For Research Use Only
              </p>
            </div>

            {/* Bundle Selector */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">
                Select Quantity
              </h3>
              <div className="space-y-3">
                {BUNDLES.map((bundle) => (
                  <button
                    key={bundle.id}
                    onClick={() => setSelectedBundle(bundle)}
                    className={`w-full relative p-4 rounded-xl border-2 transition-all duration-200 text-left ${getBundleStyles(bundle)}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          selectedBundle?.id === bundle.id 
                            ? bundle.id === 'ten-kit' 
                              ? 'border-purple-500 bg-purple-500'
                              : bundle.badge === 'Most Popular'
                                ? 'border-blue-500 bg-blue-500'
                                : bundle.badge === 'Good Value'
                                  ? 'border-emerald-500 bg-emerald-500'
                                  : 'border-slate-900 bg-slate-900'
                            : 'border-slate-300'
                        }`}>
                          {selectedBundle?.id === bundle.id && (
                            <Check className="w-3.5 h-3.5 text-white" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-900">{bundle.name}</span>
                            {bundle.badge && (
                              <Badge className={`text-xs ${getBadgeStyles(bundle)}`}>
                                {bundle.id === 'ten-kit' && <Sparkles className="w-3 h-3 mr-1" />}
                                {bundle.badge === 'Most Popular' && <TrendingUp className="w-3 h-3 mr-1" />}
                                {bundle.badge}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-500 mt-0.5">
                            {bundle.vials === 1 
                              ? `Single ${bundle.strength} vial` 
                              : `${bundle.vials} vials - $${Math.round(bundle.price / bundle.vials)} each`
                            }
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-slate-900">${bundle.price}</p>
                        {bundle.savings > 0 && (
                          <p className={`text-sm font-medium ${
                            bundle.id === 'ten-kit' ? 'text-purple-600' : 
                            bundle.badge === 'Most Popular' ? 'text-blue-600' :
                            bundle.badge === 'Good Value' ? 'text-emerald-600' : 'text-slate-600'
                          }`}>
                            Save ${bundle.savings}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Add-on Upsell */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3">
                Complete Your Setup
              </h3>
              <div className="flex items-start gap-4">
                <Checkbox
                  id="addon"
                  checked={addOnSelected}
                  onCheckedChange={(checked) => setAddOnSelected(checked as boolean)}
                  className="mt-1 w-5 h-5 border-2 border-blue-400 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                />
                <div className="flex-1">
                  <label htmlFor="addon" className="cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-slate-900 flex items-center gap-2">
                        <Package className="w-4 h-4 text-blue-500" />
                        Add Reconstitution Kit
                      </span>
                      <span className="font-bold text-slate-900">+${ADDON.price}</span>
                    </div>
                    <ul className="text-sm text-slate-600 space-y-1 mb-2">
                      {ADDON.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-blue-400"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-blue-600 font-medium">
                      {ADDON.note}
                    </p>
                  </label>
                </div>
              </div>
            </div>

            {/* COA Request Option */}
            <div
              id="coa-section"
              className="p-5 rounded-xl bg-gradient-to-br from-slate-50 to-gray-50 border border-slate-200"
            >
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3">
                Quality Assurance
              </h3>
              <div className="flex items-start gap-4">
                <Checkbox
                  id="coa"
                  checked={coaRequested}
                  onCheckedChange={(checked) => setCoaRequested(checked as boolean)}
                  className="mt-1 w-5 h-5 border-2 border-slate-400 data-[state=checked]:bg-slate-700 data-[state=checked]:border-slate-700"
                />
                <div className="flex-1">
                  <label htmlFor="coa" className="cursor-pointer">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-slate-900 flex items-center gap-2">
                        <FileCheck className="w-4 h-4 text-slate-600" />
                        Request Janoshik COA (Certificate of Analysis)
                      </span>
                      <span className="text-sm text-slate-500">Free</span>
                    </div>
                    <p className="text-sm text-slate-600">
                      Receive detailed batch testing documentation with your order.
                    </p>
                  </label>
                </div>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              disabled={isAdding}
              size="lg"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-6 text-lg font-medium rounded-xl shadow-lg shadow-slate-900/20 hover:shadow-xl hover:shadow-slate-900/30 transition-all duration-300"
            >
              {isAdding ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Added!
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </span>
              )}
            </Button>

            {/* Product Description */}
            <div className="pt-6 border-t border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3">
                Product Details
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  High purity research grade peptide
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  Sealed sterile vial packaging
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  Batch tested for consistency
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  Ships in temperature-controlled packaging
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-500" />
                  Janoshik COA available upon request
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
