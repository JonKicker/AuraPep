import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import { Minus, Plus, ShoppingBag, Trash2, Wallet, FileCheck, Zap } from 'lucide-react';
import { ASSETS } from '@/constants/assets';
import { SafeImage } from '@/components/ui-custom/SafeImage';

export function CartDrawer() {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    getCartTotal,
    setCurrentView
  } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCurrentView('checkout');
  };

  const subtotal = getCartTotal();
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader className="space-y-2.5 pb-4">
          <SheetTitle className="flex items-center gap-2 text-xl font-semibold text-slate-900">
            <ShoppingBag className="w-5 h-5" />
            Your Cart
          </SheetTitle>
        </SheetHeader>

        {/* Free Shipping Banner */}
        <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg text-white text-center mb-4">
          <div className="flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" />
            <span className="font-semibold text-sm">Limited Time: FREE Shipping!</span>
          </div>
        </div>

        {!cart ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 font-medium">Your cart is empty</p>
            <p className="text-sm text-slate-500 mt-1">Add items to get started</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-auto py-4">
              <div className="space-y-4">
                {/* Bundle Item */}
                <div className="flex gap-4 p-4 bg-slate-50 rounded-lg">
                  <div className="w-20 h-20 bg-white rounded-md flex items-center justify-center flex-shrink-0">
                    <SafeImage
                      src={cart.bundle.strength === '20mg' ? ASSETS.vial20 : ASSETS.vial10}
                      alt="GLP-3 RT research vial"
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-slate-900 truncate">
                      GLP-3 RT (Retatrutide)
                    </h4>
                    <p className="text-sm text-slate-600">{cart.bundle.name}</p>
                    <p className="text-sm text-slate-500">{cart.bundle.strength} per vial</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(cart.quantity - 1)}
                          className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-medium">{cart.quantity}</span>
                        <button
                          onClick={() => updateQuantity(cart.quantity + 1)}
                          className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="font-semibold text-slate-900">
                        ${cart.bundle.price * cart.quantity}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Add-on Item */}
                {cart.addOn && (
                  <div className="flex gap-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-slate-900">{cart.addOn.name}</h4>
                        <p className="font-semibold text-slate-900">
                          ${cart.addOn.price * cart.quantity}
                        </p>
                      </div>
                      <ul className="text-sm text-slate-600 mt-2 space-y-1">
                        {cart.addOn.items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-blue-400"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* COA Request */}
                {cart.coaRequested && (
                  <div className="flex gap-4 p-4 bg-slate-100 rounded-lg border border-slate-200">
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-slate-900 flex items-center gap-2">
                          <FileCheck className="w-4 h-4 text-slate-600" />
                          Janoshik Certificate of Analysis
                        </h4>
                        <span className="text-sm text-green-600 font-medium">Free</span>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">
                        Batch testing documentation included
                      </p>
                    </div>
                  </div>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={removeFromCart}
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove all items
                </Button>
              </div>
            </div>

            <SheetFooter className="flex-col gap-4 pt-4 border-t">
              <div className="w-full space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-medium">${subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Shipping</span>
                  <span className="font-medium text-green-600">
                    <span className="line-through text-slate-400 mr-1">$15</span>
                    FREE
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-slate-900">Total</span>
                  <span className="text-slate-900">${total}</span>
                </div>
              </div>

              <div className="w-full">
                <Button
                  onClick={handleCheckout}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Checkout with Zelle
                </Button>
              </div>

              <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Secure Checkout
                </span>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
