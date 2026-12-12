import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DELIVERY_FEE } from "../constants/data";
import type { CartItem, CoverageStatus, Medicine } from "../types";

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  add: (medicine: Medicine, quantity?: number) => void;
  remove: (medicineId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

// Mock insurance coverage until a plans API exists: alternate by position.
const coverageFor = (index: number): CoverageStatus =>
  (["covered", "partial", "not_covered"] as const)[index % 3];

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = useCallback((medicine: Medicine, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.medicine.id === medicine.id);
      if (existing) {
        return prev.map((i) =>
          i.medicine.id === medicine.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [
        ...prev,
        { medicine, quantity, coverage: coverageFor(prev.length) },
      ];
    });
  }, []);

  const remove = useCallback(
    (id: string) => setItems((prev) => prev.filter((i) => i.medicine.id !== id)),
    []
  );
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce(
      (sum, i) => sum + i.medicine.price * i.quantity,
      0
    );
    return {
      items,
      count: items.length,
      subtotal,
      deliveryFee: items.length ? DELIVERY_FEE : 0,
      total: subtotal + (items.length ? DELIVERY_FEE : 0),
      add,
      remove,
      clear,
    };
  }, [items, add, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
