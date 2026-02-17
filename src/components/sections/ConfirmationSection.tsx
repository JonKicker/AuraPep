import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { CheckCircle, Package, Mail, Download, Home, FileCheck } from 'lucide-react';
import { ASSETS } from '@/constants/assets';
import { SafeImage } from '@/components/ui-custom/SafeImage';

export function ConfirmationSection() {
  const { currentOrder, setCurrentView } = useCart();

  useEffect(() => {
    if (!currentOrder) {
      setCurrentView('home');
    }
  }, [currentOrder, setCurrentView]);

  if (!currentOrder) return null;

  const handleContinueShopping = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Order Confirmed!
          </h1>
          <p className="text-slate-600">
            Thank you for your order. We've sent a confirmation to {currentOrder.customerInfo.email}
          </p>
        </div>

        {/* Order Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
          {/* Order Header */}
          <div className="bg-slate-900 text-white p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-400">Order Number</span>
              <span className="font-mono text-lg">{currentOrder.id}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Order Date</span>
              <span>{currentOrder.createdAt.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
              })}</span>
            </div>
          </div>

          {/* Order Details */}
          <div className="p-6 space-y-6">
            {/* Items */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-4">
                Order Items
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <SafeImage
                      src={currentOrder.items.bundle.strength === '20mg' ? ASSETS.vial20 : ASSETS.vial10}
                      alt="GLP-3 RT research vial"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">GLP-3 RT (Retatrutide)</p>
                    <p className="text-sm text-slate-600">{currentOrder.items.bundle.name}</p>
                    <p className="text-sm text-slate-500">Qty: {currentOrder.items.quantity}</p>
                  </div>
                  <p className="font-medium text-slate-900">
                    ${currentOrder.items.bundle.price * currentOrder.items.quantity}
                  </p>
                </div>

                {currentOrder.items.addOn && (
                  <div className="flex gap-4 p-3 bg-blue-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{currentOrder.items.addOn.name}</p>
                      <p className="text-sm text-slate-600">Qty: {currentOrder.items.quantity}</p>
                    </div>
                    <p className="font-medium text-slate-900">
                      ${currentOrder.items.addOn.price * currentOrder.items.quantity}
                    </p>
                  </div>
                )}

                {currentOrder.items.coaRequested && (
                  <div className="flex gap-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 flex items-center gap-2">
                        <FileCheck className="w-4 h-4 text-slate-600" />
                        Janoshik Certificate of Analysis
                      </p>
                      <p className="text-sm text-slate-600 mt-1">
                        Will be included with your shipment
                      </p>
                    </div>
                    <p className="text-sm text-green-600 font-medium">Free</p>
                  </div>
                )}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-4">
                Shipping Address
              </h3>
              <div className="text-slate-600">
                <p className="font-medium text-slate-900">
                  {currentOrder.customerInfo.firstName} {currentOrder.customerInfo.lastName}
                </p>
                <p>{currentOrder.customerInfo.address}</p>
                <p>{currentOrder.customerInfo.city}, {currentOrder.customerInfo.state} {currentOrder.customerInfo.zipCode}</p>
              </div>
            </div>

            {/* Payment Method */}
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-4">
                Payment Method
              </h3>
              <div className="flex items-center gap-2">
                <div className="w-8 h-5 bg-purple-100 rounded flex items-center justify-center">
                  <span className="text-xs font-bold text-purple-600">Z</span>
                </div>
                <span className="text-slate-600">Zelle</span>
                <span className="ml-2 px-2 py-0.5 bg-amber-100 text-amber-700 text-xs rounded-full font-medium">
                  Awaiting Payment
                </span>
              </div>
              <div className="mt-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-sm text-amber-800">
                  <strong>Important:</strong> Please send your payment via Zelle to{' '}
                  <span className="font-mono font-bold">949-550-8122</span>. Type ONLY your order number{' '}
                  <span className="font-mono font-bold">{currentOrder.id}</span> in the memo. Do not include product names or any other information.
                </p>
              </div>
            </div>

            {/* Total */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-medium">${currentOrder.total}</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-slate-600">Shipping</span>
                <span className="font-medium text-green-600">
                  <span className="line-through text-slate-400 mr-1">$15</span>
                  FREE
                </span>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-2xl font-bold text-slate-900">${currentOrder.total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">What's Next?</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900">Check Your Email</p>
                <p className="text-sm text-slate-600">
                  We've sent order details and tracking information to your email.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <Package className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-slate-900">Order Processing</p>
                <p className="text-sm text-slate-600">
                  Your order will be processed and shipped within 1-2 business days.
                </p>
              </div>
            </div>
            {currentOrder.items.coaRequested && (
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <FileCheck className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Janoshik COA Included</p>
                  <p className="text-sm text-slate-600">
                    Your Janoshik Certificate of Analysis will be included with your shipment.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handleContinueShopping}
            className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-6"
          >
            <Home className="w-4 h-4 mr-2" />
            Continue Shopping
          </Button>
          <Button
            variant="outline"
            className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50 py-6"
            onClick={() => window.print()}
          >
            <Download className="w-4 h-4 mr-2" />
            Save Receipt
          </Button>
        </div>

        {/* Footer Note */}
        <p className="text-center text-sm text-slate-500 mt-8">
          Questions about your order? Contact us at{' '}
          <a href="mailto:hello@supportaurareta.com" className="text-slate-900 underline">
            hello@supportaurareta.com
          </a>
        </p>
      </div>
    </div>
  );
}
