'use client';

import { createContext, useContext, useState, useCallback, useEffect, useMemo, ReactNode } from 'react';

export interface CartItem {
  id: string;
  variantId: string;
  productId: string;
  slug?: string;
  name: string;
  color: string;
  colorCode: string;
  size: string;
  price: number;
  quantity: number;
  image: string;
}

export interface SavedOrder {
  orderNumber: string;
  createdAt: string;
  status: 'Confirmed' | 'Processing' | 'Dispatched';
  items: CartItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  deliveryMethod: string;
  estimatedDays: string;
  customerEmail: string;
  customerName: string;
  shippingCity: string;
  shippingState: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id'>, options?: { openDrawer?: boolean }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  wishlistIds: string[];
  toggleWishlist: (productId: string) => boolean;
  isWishlisted: (productId: string) => boolean;
  savedOrders: SavedOrder[];
  saveOrder: (order: SavedOrder) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [savedOrders, setSavedOrders] = useState<SavedOrder[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem('tomis-cart');
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate client-only persisted cart/wishlist/orders after SSR mount.
      if (savedCart) setItems(JSON.parse(savedCart) as CartItem[]);
    } catch {
      window.localStorage.removeItem('tomis-cart');
    }
    try {
      const savedWish = window.localStorage.getItem('tomis-wishlist');
      if (savedWish) setWishlistIds(JSON.parse(savedWish) as string[]);
    } catch {
      window.localStorage.removeItem('tomis-wishlist');
    }
    try {
      const ordersRaw = window.localStorage.getItem('tomis-orders');
      if (ordersRaw) setSavedOrders(JSON.parse(ordersRaw) as SavedOrder[]);
    } catch {
      window.localStorage.removeItem('tomis-orders');
    }
    setHasHydrated(true);
  }, []);

  useEffect(() => {
    if (hasHydrated) {
      window.localStorage.setItem('tomis-cart', JSON.stringify(items));
    }
  }, [hasHydrated, items]);

  useEffect(() => {
    if (hasHydrated) {
      window.localStorage.setItem('tomis-wishlist', JSON.stringify(wishlistIds));
    }
  }, [hasHydrated, wishlistIds]);

  useEffect(() => {
    if (hasHydrated) {
      window.localStorage.setItem('tomis-orders', JSON.stringify(savedOrders));
    }
  }, [hasHydrated, savedOrders]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const addItem = useCallback((item: Omit<CartItem, 'id'>, options?: { openDrawer?: boolean }) => {
    setItems(prev => {
      const existing = prev.find(i => i.variantId === item.variantId && i.size === item.size);
      if (existing) {
        return prev.map(i =>
          i.variantId === item.variantId && i.size === item.size
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, { ...item, id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 9)}` }];
    });
    if (options?.openDrawer !== false) {
      setIsCartOpen(true);
    }
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems(prev => prev.filter(i => i.id !== id));
    } else {
      setItems(prev => prev.map(i => (i.id === id ? { ...i, quantity } : i)));
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    let added = false;
    setWishlistIds(prev => {
      if (prev.includes(productId)) {
        added = false;
        return prev.filter(id => id !== productId);
      }
      added = true;
      return [...prev, productId];
    });
    return added;
  }, []);

  const isWishlisted = useCallback((productId: string) => wishlistIds.includes(productId), [wishlistIds]);

  const saveOrder = useCallback((order: SavedOrder) => {
    setSavedOrders(prev => [order, ...prev].slice(0, 20));
  }, []);

  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      itemCount,
      subtotal,
      isCartOpen,
      openCart,
      closeCart,
      isSearchOpen,
      openSearch,
      closeSearch,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      savedOrders,
      saveOrder,
    }),
    [
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      itemCount,
      subtotal,
      isCartOpen,
      openCart,
      closeCart,
      isSearchOpen,
      openSearch,
      closeSearch,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      savedOrders,
      saveOrder,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
