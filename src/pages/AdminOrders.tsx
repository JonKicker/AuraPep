import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GOOGLE_SHEETS_WEBHOOK_URL } from '@/config/sheets';
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_PUBLIC_KEY,
  EMAILJS_TEMPLATE_ORDER_SHIPPED,
} from '@/config/emailjs';
import { ArrowLeft, Package, ExternalLink } from 'lucide-react';
import * as emailjs from 'emailjs-com';

type PaymentStatus = 'Pending' | 'Paid' | 'Shipped';
const CARRIERS = ['UPS', 'USPS', 'FedEx', 'DHL', 'Other'] as const;

interface SheetOrder {
  timestamp?: string;
  orderId?: string;
  customerName?: string;
  customerEmail?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  items?: string;
  total?: string | number;
  paymentStatus?: string;
  trackingNumber?: string;
  carrier?: string;
  shippedDate?: string;
  trackingUrl?: string;
}

interface ShippingEdit {
  trackingNumber: string;
  carrier: string;
}

function todayISO(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

export function AdminOrders() {
  const [orders, setOrders] = useState<SheetOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);
  const [shippingEdit, setShippingEdit] = useState<Record<string, ShippingEdit>>({});

  const fetchOrders = useCallback(async () => {
    if (!GOOGLE_SHEETS_WEBHOOK_URL) {
      setError('Google Sheets URL not configured (VITE_GOOGLE_SHEETS_WEBHOOK_URL)');
      setLoading(false);
      return;
    }
    setError(null);
    try {
      const res = await fetch(GOOGLE_SHEETS_WEBHOOK_URL);
      const data = await res.json();
      setOrders(data.orders ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load orders');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const getEdit = (orderId: string): ShippingEdit => {
    const o = orders.find((x) => String(x.orderId).trim() === String(orderId).trim());
    return (
      shippingEdit[orderId] ?? {
        trackingNumber: o?.trackingNumber ?? '',
        carrier: o?.carrier ?? '',
      }
    );
  };

  const setEdit = (orderId: string, patch: Partial<ShippingEdit>) => {
    setShippingEdit((prev) => ({
      ...prev,
      [orderId]: { ...getEdit(orderId), ...patch },
    }));
  };

  const updatePaymentStatus = async (orderId: string, paymentStatus: PaymentStatus) => {
    if (!GOOGLE_SHEETS_WEBHOOK_URL) return;
    setUpdating(orderId);
    try {
      const res = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update',
          orderId,
          paymentStatus,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) =>
          prev.map((o) =>
            String(o.orderId).trim() === String(orderId).trim()
              ? { ...o, paymentStatus }
              : o
          )
        );
      }
    } catch (_) {
      setError('Failed to update status');
    } finally {
      setUpdating(null);
    }
  };

  const markAsShipped = async (order: SheetOrder) => {
    const id = String(order.orderId ?? '');
    const edit = getEdit(id);
    const trackingNumber = (edit.trackingNumber ?? '').trim();
    const carrier = (edit.carrier ?? '').trim();
    if (!trackingNumber || !carrier) {
      setError('Tracking number and carrier are required to mark as shipped.');
      return;
    }
    if (!GOOGLE_SHEETS_WEBHOOK_URL) return;
    setUpdating(id);
    setError(null);
    try {
      const res = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update',
          orderId: id,
          trackingNumber,
          carrier,
          shippedDate: todayISO(),
          paymentStatus: 'Shipped',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) =>
          prev.map((o) =>
            String(o.orderId).trim() === id
              ? {
                  ...o,
                  trackingNumber,
                  carrier,
                  shippedDate: todayISO(),
                  paymentStatus: 'Shipped',
                  trackingUrl:
                    o.trackingUrl ||
                    getTrackingUrl(carrier, trackingNumber),
                }
              : o
          )
        );
        setShippingEdit((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });

        // Send shipping confirmation email (do not block UI)
        const trackingUrl = getTrackingUrl(carrier, trackingNumber);
        let itemsStr = order.items ?? '';
        try {
          const parsed = typeof itemsStr === 'string' ? JSON.parse(itemsStr) : itemsStr;
          itemsStr = Array.isArray(parsed)
            ? parsed.map((i: { name?: string; quantity?: number }) => `${i.name ?? ''} x${i.quantity ?? 1}`).join(', ')
            : String(itemsStr);
        } catch (_) {
          itemsStr = String(itemsStr);
        }
        emailjs
          .send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ORDER_SHIPPED,
            {
              order_id: order.orderId,
              customer_name: order.customerName ?? '',
              customer_email: order.customerEmail ?? '',
              tracking_number: trackingNumber,
              carrier,
              tracking_url: trackingUrl,
              items: itemsStr,
              total: order.total != null ? `$${order.total}` : '',
            },
            EMAILJS_PUBLIC_KEY
          )
          .catch((err) => console.error('Shipping confirmation email failed:', err));
      } else {
        setError(data.error ?? 'Failed to update');
      }
    } catch (_) {
      setError('Failed to mark as shipped');
    } finally {
      setUpdating(null);
    }
  };

  const formatTimestamp = (ts: string | undefined) => {
    if (!ts) return '—';
    const d = new Date(ts);
    return isNaN(d.getTime()) ? ts : d.toLocaleString();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-slate-600">Loading orders…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to site
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Admin – Orders</h1>
        <p className="text-slate-600 mb-6">Manage orders, payment status, and shipping.</p>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm">
            {error}
          </div>
        )}

        {orders.length === 0 && !error ? (
          <p className="text-slate-600">No orders yet.</p>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Payment status</TableHead>
                  <TableHead>Tracking</TableHead>
                  <TableHead>Carrier</TableHead>
                  <TableHead>Shipped</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead className="w-[140px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order, index) => {
                  const id = String(order.orderId ?? index);
                  const isShipped = order.paymentStatus === 'Shipped';
                  const edit = getEdit(id);
                  const trackingUrl = order.trackingUrl ?? getTrackingUrl(order.carrier ?? '', order.trackingNumber ?? '');

                  return (
                    <TableRow
                      key={id}
                      className={isShipped ? 'bg-green-50' : ''}
                    >
                      <TableCell className="font-mono text-slate-900">
                        {order.orderId ?? '—'}
                      </TableCell>
                      <TableCell>{order.customerName ?? '—'}</TableCell>
                      <TableCell>{order.customerEmail ?? '—'}</TableCell>
                      <TableCell>
                        {order.total != null && order.total !== ''
                          ? `$${order.total}`
                          : '—'}
                      </TableCell>
                      <TableCell>
                        <Select
                          value={order.paymentStatus ?? 'Pending'}
                          onValueChange={(v) =>
                            updatePaymentStatus(id, v as PaymentStatus)
                          }
                          disabled={updating === id || isShipped}
                        >
                          <SelectTrigger className="w-[110px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Paid">Paid</SelectItem>
                            <SelectItem value="Shipped">Shipped</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        {isShipped ? (
                          <span className="font-mono text-sm">
                            {order.trackingNumber ?? '—'}
                          </span>
                        ) : (
                          <Input
                            placeholder="Tracking #"
                            value={edit.trackingNumber}
                            onChange={(e) => setEdit(id, { trackingNumber: e.target.value })}
                            className="w-[120px] h-8 text-sm"
                          />
                        )}
                      </TableCell>
                      <TableCell>
                        {isShipped ? (
                          <span className="text-sm">{order.carrier ?? '—'}</span>
                        ) : (
                          <Select
                            value={edit.carrier || undefined}
                            onValueChange={(v) => setEdit(id, { carrier: v })}
                          >
                            <SelectTrigger className="w-[100px] h-8">
                              <SelectValue placeholder="Carrier" />
                            </SelectTrigger>
                            <SelectContent>
                              {CARRIERS.map((c) => (
                                <SelectItem key={c} value={c}>
                                  {c}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      </TableCell>
                      <TableCell className="text-slate-600 text-xs">
                        {order.shippedDate ?? '—'}
                      </TableCell>
                      <TableCell className="text-slate-600 text-xs">
                        {formatTimestamp(order.timestamp)}
                      </TableCell>
                      <TableCell>
                        {isShipped ? (
                          trackingUrl ? (
                            <Button variant="outline" size="sm" asChild>
                              <a
                                href={trackingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="w-3.5 h-3.5 mr-1" />
                                Track
                              </a>
                            </Button>
                          ) : null
                        ) : (
                          <Button
                            size="sm"
                            className="bg-slate-900 hover:bg-slate-800"
                            disabled={updating === id}
                            onClick={() => markAsShipped(order)}
                          >
                            <Package className="w-3.5 h-3.5 mr-1" />
                            Mark as Shipped
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
}

function getTrackingUrl(carrier: string, trackingNumber: string): string {
  if (!carrier || !trackingNumber.trim()) return '';
  const c = carrier.toLowerCase();
  const tn = trackingNumber.trim();
  if (c === 'usps') return `https://tools.usps.com/go/TrackConfirmAction?tLabels=${encodeURIComponent(tn)}`;
  if (c === 'ups') return `https://www.ups.com/track?loc=en_US&tracknum=${encodeURIComponent(tn)}`;
  if (c === 'fedex') return `https://www.fedex.com/fedextrack/?trknbr=${encodeURIComponent(tn)}`;
  if (c === 'dhl') return `https://www.dhl.com/global-en/home/tracking.html?tracking-id=${encodeURIComponent(tn)}`;
  return '';
}
