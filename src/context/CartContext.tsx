import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import type { ReactNode } from 'react';
import {
  getCart,
  getCartCount,
  addToCart as apiAddToCart,
  removeFromCart as apiRemoveFromCart,
  updateCartQuantity as apiUpdateQuantity,
  clearCart as apiClearCart,
} from '../services/cartService';
import type { CartItem, AddCartPayload } from '../services/cartService';
import { useAuth } from './AuthContext';

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  isLoading: boolean;
  addToCart: (payload: AddCartPayload) => Promise<void>;
  removeFromCart: (productId: string | number) => Promise<void>;
  updateQuantity: (productId: string | number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const resetCart = useCallback(() => {
    setCartItems([]);
    setCartCount(0);
    setCartTotal(0);
  }, []);

  const refreshCart = useCallback(async () => {
    if (!localStorage.getItem('token')) {
      resetCart();
      return;
    }
    try {
      const [cartData, count] = await Promise.all([getCart(), getCartCount()]);
      const items = cartData?.items ?? [];
      // total may come from API or we compute it from productPrice * quantity
      const total = cartData?.total
        ?? items.reduce((sum, i) => sum + i.productPrice * i.quantity, 0);
      setCartItems(items);
      setCartTotal(total);
      setCartCount(count);
    } catch {
      // silently fail if user is not authenticated
    }
  }, [resetCart]);

  // ── React to same-tab login / logout ──────────────────────────────────────
  useEffect(() => {
    if (user) {
      // User just logged in — fetch cart immediately
      refreshCart();
    } else {
      // User just logged out — clear cart immediately
      resetCart();
    }
  }, [user, refreshCart, resetCart]);

  // ── Cross-tab sync (other browser tabs) ──────────────────────────────────
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'token') {
        if (e.newValue) refreshCart();
        else resetCart();
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [refreshCart, resetCart]);

  const addToCart = async (payload: AddCartPayload) => {
    setIsLoading(true);
    try {
      await apiAddToCart(payload);
      await refreshCart();
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (productId: string | number) => {
    setIsLoading(true);
    try {
      await apiRemoveFromCart(productId);
      await refreshCart();
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (productId: string | number, quantity: number) => {
    if (quantity < 1) return;
    setIsLoading(true);
    try {
      await apiUpdateQuantity(productId, quantity);
      await refreshCart();
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = async () => {
    setIsLoading(true);
    try {
      await apiClearCart();
      setCartItems([]);
      setCartCount(0);
      setCartTotal(0);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        isLoading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
};
