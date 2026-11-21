import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from 'react';
import { services } from '@/services';
import type { Cart } from '@/types/commerce';
import type { AddLineInput } from '@/services/contracts';

interface CartContextValue {
  cart: Cart;
  addLine: (input: AddLineInput) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(
    (listener) => services.cart.subscribe(listener),
    () => services.cart.getCart(),
    () => services.cart.getCart(),
  );

  const addLine = useCallback((input: AddLineInput) => {
    services.cart.addLine(input);
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    services.cart.updateLineQuantity(lineId, quantity);
  }, []);

  const removeLine = useCallback((lineId: string) => {
    services.cart.removeLine(lineId);
  }, []);

  const clear = useCallback(() => {
    services.cart.clear();
  }, []);

  return (
    <CartContext.Provider value={{ cart, addLine, updateQuantity, removeLine, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
