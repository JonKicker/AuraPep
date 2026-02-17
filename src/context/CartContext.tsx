import React, { createContext, useContext, useState, useCallback } from 'react';
import type { BundleOption, AddOn, CartItem, Order, View } from '@/types';

interface CartContextType {
  cart: CartItem | null;
  selectedBundle: BundleOption | null;
  addOnSelected: boolean;
  coaRequested: boolean;
  currentView: View;
  currentOrder: Order | null;
  isCartOpen: boolean;
  setSelectedBundle: (bundle: BundleOption) => void;
  setAddOnSelected: (selected: boolean) => void;
  setCoaRequested: (requested: boolean) => void;
  addToCart: () => void;
  removeFromCart: () => void;
  updateQuantity: (quantity: number) => void;
  clearCart: () => void;
  setCurrentView: (view: View) => void;
  setCurrentOrder: (order: Order | null) => void;
  setIsCartOpen: (open: boolean) => void;
  getCartTotal: () => number;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const ADDON: AddOn = {
  id: 'reconstitution-kit',
  name: 'Reconstitution Kit',
  price: 22,
  description: 'Complete Your Setup',
  items: [
    '10 sterile insulin syringes',
    '3ml bacteriostatic water',
    'Alcohol prep pads'
  ],
  note: 'Commonly added for research preparation.'
};

export const BUNDLES: BundleOption[] = [
  {
    id: 'single-10mg',
    name: '1 Vial - 10mg',
    vials: 1,
    price: 58,
    originalPrice: 58,
    savings: 0,
    strength: '10mg'
  },
  {
    id: 'single-20mg',
    name: '1 Vial - 20mg',
    vials: 1,
    price: 98,
    originalPrice: 98,
    savings: 0,
    strength: '20mg'
  },
  {
    id: 'three-kit',
    name: '3 Vial Kit - 10mg',
    vials: 3,
    price: 165,
    originalPrice: 174,
    savings: 9,
    badge: 'Good Value',
    strength: '10mg'
  },
  {
    id: 'five-kit',
    name: '5 Vial Kit - 10mg',
    vials: 5,
    price: 265,
    originalPrice: 290,
    savings: 25,
    badge: 'Most Popular',
    isDefault: true,
    strength: '10mg'
  },
  {
    id: 'ten-kit',
    name: '10 Vial Kit - 10mg',
    vials: 10,
    price: 500,
    originalPrice: 580,
    savings: 80,
    badge: 'Best Value',
    strength: '10mg'
  }
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem | null>(null);
  const [selectedBundle, setSelectedBundle] = useState<BundleOption | null>(BUNDLES[3]);
  const [addOnSelected, setAddOnSelected] = useState(false);
  const [coaRequested, setCoaRequested] = useState(false);
  const [currentView, setCurrentView] = useState<View>('home');
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = useCallback(() => {
    if (selectedBundle) {
      setCart({
        bundle: selectedBundle,
        addOn: addOnSelected ? ADDON : undefined,
        coaRequested,
        quantity: 1
      });
      setIsCartOpen(true);
    }
  }, [selectedBundle, addOnSelected, coaRequested]);

  const removeFromCart = useCallback(() => {
    setCart(null);
  }, []);

  const updateQuantity = useCallback((quantity: number) => {
    if (cart && quantity > 0) {
      setCart({ ...cart, quantity });
    }
  }, [cart]);

  const clearCart = useCallback(() => {
    setCart(null);
    setAddOnSelected(false);
    setCoaRequested(false);
    setSelectedBundle(BUNDLES[3]);
  }, []);

  const getCartTotal = useCallback(() => {
    if (!cart) return 0;
    const bundleTotal = cart.bundle.price * cart.quantity;
    const addOnTotal = cart.addOn ? cart.addOn.price * cart.quantity : 0;
    return bundleTotal + addOnTotal;
  }, [cart]);

  const getItemCount = useCallback(() => {
    if (!cart) return 0;
    return cart.quantity;
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        selectedBundle,
        addOnSelected,
        coaRequested,
        currentView,
        currentOrder,
        isCartOpen,
        setSelectedBundle,
        setAddOnSelected,
        setCoaRequested,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        setCurrentView,
        setCurrentOrder,
        setIsCartOpen,
        getCartTotal,
        getItemCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export { ADDON };
