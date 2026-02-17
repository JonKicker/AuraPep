import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/CartContext';
import { ASSETS } from '@/constants/assets';
import { SafeImage } from '@/components/ui-custom/SafeImage';
import { Wallet, AlertCircle, ArrowLeft, Copy, Check, FileCheck, Zap } from 'lucide-react';
import type { Order } from '@/types';
import * as emailjs from 'emailjs-com';

export function CheckoutSection() {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart, setCurrentView } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: ''
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const subtotal = getCartTotal();
  const shipping = 0;
  const total = subtotal + shipping;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.firstName?.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName?.trim()) errors.lastName = 'Last name is required';
    if (!formData.email?.trim()) errors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) errors.email = 'Please enter a valid email address';
    if (!formData.address?.trim()) errors.address = 'Address is required';
    if (!formData.city?.trim()) errors.city = 'City is required';
    if (!formData.state?.trim()) errors.state = 'State is required';
    if (!formData.zipCode?.trim()) errors.zipCode = 'ZIP code is required';
    if (!cart) errors.cart = 'Your cart is empty';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const generateOrderId = (): string => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let suffix = '';
    for (let i = 0; i < 6; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `AR-${yyyy}${mm}${dd}-${suffix}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validateForm()) return;

    setIsProcessing(true);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (!cart) {
      setIsProcessing(false);
      return;
    }
    const order: Order = {
    id: generateOrderId(),
    items: cart,
    customerInfo: formData,
    paymentMethod: 'zelle',
    total,
    status: 'pending',
    createdAt: new Date()
  };

  const serviceId = 'service_evvz6xs';
  const templateId = 'template_dulf3qe';
  const publicKey = 'I55J6InEyE7L6jBzD';
  const templateParams = {
    order_id: order.id,
    email: formData.email,
    customer_name: `${formData.firstName} ${formData.lastName}`,
    address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
    orders: [
      {
        name: cart.bundle.name,
        units: cart.quantity,
        price: cart.bundle.price
      },
      ...(cart.addOn
        ? [{ name: cart.addOn.name, units: 1, price: cart.addOn.price }]
        : [])
    ],
    total: `$${total}`,
    coa_requested: cart.coaRequested ? 'Yes — Janoshik COA requested' : 'No'
  };

  emailjs.send(serviceId, templateId, templateParams, publicKey)
    .then(async () => {
      // POST to Google Sheets (do not block redirect on failure)
      const GOOGLE_SHEETS_WEBHOOK_URL = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;

      if (GOOGLE_SHEETS_WEBHOOK_URL) {
        const orderObject = {
          orderId: order.id,
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          items: JSON.stringify([
            { name: cart.bundle.name, quantity: cart.quantity, price: cart.bundle.price },
            ...(cart.addOn ? [{ name: cart.addOn.name, quantity: 1, price: cart.addOn.price }] : [])
          ]),
          total,
          timestamp: new Date().toISOString()
        };
        try {
          await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain' },
            body: JSON.stringify(orderObject)
          });
        } catch (err) {
          console.error('Google Sheets sync failed:', err);
        }
      } else {
        console.warn('VITE_GOOGLE_SHEETS_WEBHOOK_URL is not defined in .env');
      }

      // Save order summary for thank-you page
      try {
        const summary = {
          orderId: order.id,
          items: [
            { name: cart.bundle.name, quantity: cart.quantity, price: cart.bundle.price * cart.quantity },
            ...(cart.addOn ? [{ name: cart.addOn.name, quantity: 1, price: cart.addOn.price }] : [])
          ],
          total
        };
        localStorage.setItem('aurareta_last_order', JSON.stringify(summary));
      } catch (_) {}
      // Clear the cart
      clearCart();
      localStorage.removeItem('cart');

      // Redirect to the React thank-you page
      navigate('/thank-you');
    })
    .catch(() => {
      setError('Something went wrong. Please try again.');
    })
    .finally(() => {
      setIsProcessing(false);
    });
};
  const copyZelleNumber = () => {
    navigator.clipboard.writeText('949-550-8122');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBack = () => {
    setCurrentView('home');
  };

  if (!cart) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">Your cart is empty</p>
          <Button onClick={handleBack}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Free Shipping Banner */}
        <div className="mb-6 p-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl text-white text-center shadow-lg shadow-green-500/25">
          <div className="flex items-center justify-center gap-2">
            <Zap className="w-5 h-5" />
            <span className="font-bold">Limited Time: FREE Shipping on Your Order!</span>
            <Zap className="w-5 h-5" />
          </div>
        </div>

        {/* Back button */}
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to shopping
        </button>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left column - Form */}
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Checkout</h1>
              <p className="text-slate-600">Complete your order details below</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className={`mt-1 ${fieldErrors.email ? 'border-red-500 focus-visible:ring-red-500/50' : ''}`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-sm text-red-600">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Shipping Address</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`mt-1 ${fieldErrors.firstName ? 'border-red-500 focus-visible:ring-red-500/50' : ''}`}
                    />
                    {fieldErrors.firstName && (
                      <p className="mt-1 text-sm text-red-600">{fieldErrors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`mt-1 ${fieldErrors.lastName ? 'border-red-500 focus-visible:ring-red-500/50' : ''}`}
                    />
                    {fieldErrors.lastName && (
                      <p className="mt-1 text-sm text-red-600">{fieldErrors.lastName}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="address">Street Address</Label>
                    <Input
                      id="address"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`mt-1 ${fieldErrors.address ? 'border-red-500 focus-visible:ring-red-500/50' : ''}`}
                    />
                    {fieldErrors.address && (
                      <p className="mt-1 text-sm text-red-600">{fieldErrors.address}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className={`mt-1 ${fieldErrors.city ? 'border-red-500 focus-visible:ring-red-500/50' : ''}`}
                    />
                    {fieldErrors.city && (
                      <p className="mt-1 text-sm text-red-600">{fieldErrors.city}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        name="state"
                        required
                        value={formData.state}
                        onChange={handleInputChange}
                        className={`mt-1 ${fieldErrors.state ? 'border-red-500 focus-visible:ring-red-500/50' : ''}`}
                      />
                      {fieldErrors.state && (
                        <p className="mt-1 text-sm text-red-600">{fieldErrors.state}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="zipCode">ZIP</Label>
                      <Input
                        id="zipCode"
                        name="zipCode"
                        required
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className={`mt-1 ${fieldErrors.zipCode ? 'border-red-500 focus-visible:ring-red-500/50' : ''}`}
                      />
                      {fieldErrors.zipCode && (
                        <p className="mt-1 text-sm text-red-600">{fieldErrors.zipCode}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment - Zelle Only */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Payment Method</h2>
                <div className="flex items-center justify-between p-4 rounded-lg border-2 border-purple-500 bg-purple-50">
                  <div className="flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-purple-600" />
                    <span className="font-medium">Zelle</span>
                  </div>
                  <span className="text-sm text-purple-600 font-medium">Fast & Secure</span>
                </div>

                <div className="mt-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <p className="text-sm text-slate-700">
                        Send payment via Zelle to:
                      </p>
                      <div className="flex items-center gap-2">
                        <code className="bg-white px-3 py-1.5 rounded text-sm font-mono text-slate-900 border border-purple-200">
                          949-550-8122
                        </code>
                        <button
                          type="button"
                          onClick={copyZelleNumber}
                          className="p-1.5 rounded hover:bg-purple-100 transition-colors"
                        >
                          {copied ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4 text-purple-600" />
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-purple-700 font-medium">
                        Type ONLY your order number in the memo. Do not include product names.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {fieldErrors.cart && (
                <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm">
                  {fieldErrors.cart}
                </div>
              )}
              {error && (
                <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isProcessing}
                size="lg"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-6 text-lg font-medium rounded-xl"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  `Complete Order - $${total}`
                )}
              </Button>
            </form>
          </div>

          {/* Right column - Order Summary */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Order Summary</h2>

              <div className="space-y-4">
                {/* Bundle */}
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <SafeImage
                      src={cart.bundle.strength === '20mg' ? ASSETS.vial20 : ASSETS.vial10}
                      alt="GLP-3 RT research vial"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">GLP-3 RT (Retatrutide)</p>
                    <p className="text-sm text-slate-600">{cart.bundle.name}</p>
                    <p className="text-sm text-slate-500">Qty: {cart.quantity}</p>
                  </div>
                  <p className="font-medium text-slate-900">
                    ${cart.bundle.price * cart.quantity}
                  </p>
                </div>

                {/* Add-on */}
                {cart.addOn && (
                  <div className="flex gap-4 p-3 bg-blue-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{cart.addOn.name}</p>
                      <p className="text-sm text-slate-600">Qty: {cart.quantity}</p>
                    </div>
                    <p className="font-medium text-slate-900">
                      ${cart.addOn.price * cart.quantity}
                    </p>
                  </div>
                )}

                {/* COA */}
                {cart.coaRequested && (
                  <div className="flex gap-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 flex items-center gap-2">
                        <FileCheck className="w-4 h-4 text-slate-600" />
                        Janoshik Certificate of Analysis
                      </p>
                    </div>
                    <p className="text-sm text-green-600 font-medium">Free</p>
                  </div>
                )}

                <Separator />

                <div className="space-y-2">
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
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-semibold">
                  <span className="text-slate-900">Total</span>
                  <span className="text-slate-900">${total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}