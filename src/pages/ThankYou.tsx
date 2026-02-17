import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Home, Copy, Check, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GOOGLE_SHEETS_WEBHOOK_URL } from '@/config/sheets';
import { ASSETS } from '@/constants/assets';
import { SafeImage } from '@/components/ui-custom/SafeImage';

const PAYMENT_DETAILS = 'Zelle: 949-550-8122';

interface OrderSummaryItem {
  name: string;
  quantity: number;
  price: number;
}

interface StoredOrderSummary {
  orderId: string;
  items: OrderSummaryItem[];
  total: number;
}

interface SheetOrder {
  orderId?: string;
  customerName?: string;
  customerEmail?: string;
  total?: string | number;
  paymentStatus?: string;
  trackingNumber?: string;
  carrier?: string;
  trackingUrl?: string;
  shippedDate?: string;
}

export function ThankYou() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId') ?? searchParams.get('order_id') ?? null;
  const [copied, setCopied] = useState(false);
  const [orderSummary, setOrderSummary] = useState<StoredOrderSummary | null>(null);
  const [sheetOrder, setSheetOrder] = useState<SheetOrder | null>(null);
  const [sheetOrderLoading, setSheetOrderLoading] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('aurareta_last_order');
      if (raw) {
        const parsed = JSON.parse(raw) as StoredOrderSummary;
        if (parsed?.items && Array.isArray(parsed.items) && typeof parsed.total === 'number') {
          setOrderSummary(parsed);
        }
      }
    } catch (_) {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!orderId || !GOOGLE_SHEETS_WEBHOOK_URL) return;
    setSheetOrderLoading(true);
    fetch(GOOGLE_SHEETS_WEBHOOK_URL)
      .then((res) => res.json())
      .then((data: { orders?: SheetOrder[] }) => {
        const list = data.orders ?? [];
        const match = list.find(
          (o) => String(o.orderId ?? '').trim() === String(orderId).trim()
        );
        setSheetOrder(match ?? null);
      })
      .catch(() => setSheetOrder(null))
      .finally(() => setSheetOrderLoading(false));
  }, [orderId]);

  const showSummary = orderId || orderSummary;
  const isShipped =
    sheetOrder &&
    (sheetOrder.paymentStatus === 'Shipped' || (sheetOrder.trackingNumber ?? '').trim() !== '');

  const handleCopyPayment = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_DETAILS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (_) {
      // fallback not required for this flow
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* AuraReta logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <SafeImage
            src={ASSETS.logo}
            alt="AuraReta"
            className="w-12 h-12 rounded-lg object-cover"
          />
          <span className="text-2xl font-semibold text-slate-900 tracking-tight">
            AuraReta
          </span>
        </div>

        {/* Success icon with animation */}
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6 animate-fade-in">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">Order Received</h1>
        <p className="text-slate-600 mb-6">
          Thank you for your order. Please check your email for payment instructions and next steps.
        </p>

        {orderId && (
          <p className="text-sm text-slate-500 mb-4">
            Order number: <span className="font-mono font-medium text-slate-900">{orderId}</span>
          </p>
        )}

        {/* Shipped state: show tracking and Track Package */}
        {orderId && !sheetOrderLoading && isShipped && sheetOrder && (
          <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-left">
            <p className="text-sm font-semibold text-green-900 mb-2">Your order has shipped</p>
            <div className="text-sm text-green-800 space-y-1 mb-3">
              {sheetOrder.trackingNumber && (
                <p>
                  Tracking: <span className="font-mono">{sheetOrder.trackingNumber}</span>
                </p>
              )}
              {sheetOrder.carrier && <p>Carrier: {sheetOrder.carrier}</p>}
            </div>
            {sheetOrder.trackingUrl && (
              <Button asChild variant="outline" size="sm" className="border-green-300 text-green-800 hover:bg-green-100">
                <a
                  href={sheetOrder.trackingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Track Package
                </a>
              </Button>
            )}
          </div>
        )}

        {/* Not shipped: payment required + we'll notify when it ships */}
        {orderId && !sheetOrderLoading && !isShipped && (
          <>
            <div className="mb-6 p-4 rounded-xl bg-slate-100 border border-slate-200 text-left">
              <p className="text-sm text-slate-700 font-medium mb-1">
                Your order will not ship until payment is received.
              </p>
            <p className="text-sm text-slate-600 mb-4">
              Check your email for Zelle payment instructions. We&apos;ll notify you when your order ships.
            </p>
              <div className="flex flex-wrap items-center gap-2">
                <code className="text-sm font-mono text-slate-900 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                  {PAYMENT_DETAILS}
                </code>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyPayment}
                  className="border-slate-300 text-slate-700"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-1.5 text-green-600" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1.5" />
                      Copy payment details
                    </>
                  )}
                </Button>
              </div>
            </div>
          </>
        )}

        {/* No orderId or still loading: show generic payment box */}
        {(!orderId || sheetOrderLoading) && (
          <div className="mb-6 p-4 rounded-xl bg-slate-100 border border-slate-200 text-left">
            <p className="text-sm text-slate-700 font-medium mb-1">
              Your order will not ship until payment is received.
            </p>
            <p className="text-sm text-slate-600 mb-4">
              Check your email for Zelle payment instructions.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <code className="text-sm font-mono text-slate-900 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                {PAYMENT_DETAILS}
              </code>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyPayment}
                className="border-slate-300 text-slate-700"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1.5 text-green-600" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1.5" />
                    Copy payment details
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Order summary */}
        {showSummary && orderSummary && (
          <div className="mb-6 p-4 rounded-xl bg-white border border-slate-200 shadow-sm text-left">
            <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3">
              Order summary
            </h2>
            <ul className="space-y-2">
              {orderSummary.items.map((item, i) => (
                <li key={i} className="flex justify-between text-sm">
                  <span className="text-slate-700">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium text-slate-900">${item.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between font-semibold text-slate-900">
              <span>Total</span>
              <span>${orderSummary.total}</span>
            </div>
          </div>
        )}

        <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800">
          <Link to="/">
            <Home className="w-4 h-4 mr-2" />
            Back to home
          </Link>
        </Button>

        {/* Processing time + support */}
        <div className="mt-10 pt-8 border-t border-slate-200 text-center space-y-2">
          <p className="text-sm text-slate-600">
            Orders are processed within 24 hours after payment is received.
          </p>
          <p className="text-sm text-slate-600">
            Need help? Contact{' '}
            <a
              href="mailto:support@aurareta.com"
              className="text-slate-900 font-medium underline underline-offset-2 hover:no-underline"
            >
              support@aurareta.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
