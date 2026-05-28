import { create } from "zustand";
import type { Product } from "./data";

export type CartItem = Product & { qty: number };

type CartStore = {
  items: CartItem[];
  add: (product: Product) => void;
  remove: (name: string) => void;
  increment: (name: string) => void;
  decrement: (name: string) => void;
  clear: () => void;
  total: () => number;
};

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  add: (product) =>
    set((s) => {
      const existing = s.items.find((i) => i.name === product.name);
      if (existing) {
        return { items: s.items.map((i) => i.name === product.name ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { items: [...s.items, { ...product, qty: 1 }] };
    }),
  remove: (name) => set((s) => ({ items: s.items.filter((i) => i.name !== name) })),
  increment: (name) =>
    set((s) => ({ items: s.items.map((i) => i.name === name ? { ...i, qty: i.qty + 1 } : i) })),
  decrement: (name) =>
    set((s) => ({
      items: s.items
        .map((i) => i.name === name ? { ...i, qty: i.qty - 1 } : i)
        .filter((i) => i.qty > 0),
    })),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
}));
