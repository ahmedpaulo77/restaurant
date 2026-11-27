import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { dishes, type Dish } from '../data/restaurant';

interface CartLine {
  dish: Dish;
  quantity: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (dishId: string, quantity?: number) => void;
  removeItem: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = 'savor-cart-v1';

const readCart = (): Record<string, number> => {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>(readCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(quantities));
  }, [quantities]);

  const lines = useMemo(
    () =>
      Object.entries(quantities)
        .map(([id, quantity]) => {
          const dish = dishes.find((item) => item.id === id);
          return dish ? { dish, quantity } : null;
        })
        .filter((line): line is CartLine => line !== null),
    [quantities],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((total, line) => total + line.quantity, 0),
      subtotal: lines.reduce((total, line) => total + line.dish.price * line.quantity, 0),
      isOpen,
      addItem: (dishId, quantity = 1) => {
        setQuantities((current) => ({ ...current, [dishId]: (current[dishId] ?? 0) + quantity }));
        setIsOpen(true);
      },
      removeItem: (dishId) => {
        setQuantities((current) => {
          const next = { ...current };
          delete next[dishId];
          return next;
        });
      },
      updateQuantity: (dishId, quantity) => {
        setQuantities((current) => {
          if (quantity <= 0) {
            const next = { ...current };
            delete next[dishId];
            return next;
          }
          return { ...current, [dishId]: quantity };
        });
      },
      clearCart: () => setQuantities({}),
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    }),
    [isOpen, lines],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
