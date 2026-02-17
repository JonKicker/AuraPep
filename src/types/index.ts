export interface BundleOption {
  id: string;
  name: string;
  vials: number;
  price: number;
  originalPrice: number;
  savings: number;
  badge?: string;
  isDefault?: boolean;
  strength: string;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  description: string;
  items: string[];
  note: string;
}

export interface CartItem {
  bundle: BundleOption;
  addOn?: AddOn;
  coaRequested: boolean;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem;
  customerInfo: {
    email: string;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  paymentMethod: 'zelle';
  total: number;
  status: 'pending';
  createdAt: Date;
}

export type View = 'home' | 'checkout' | 'confirmation';
