import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartCtx = createContext(null);
const LS_KEY = "cart:v1";

const load = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || "[]"); } catch { return []; }
};
const save = (items) => localStorage.setItem(LS_KEY, JSON.stringify(items));

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(load());
  const [open, setOpen] = useState(false);

  useEffect(() => { save(items); }, [items]);

  const addToCart = (product, qty = 1) => {
    if (!product?.id) return;
    setItems((prev) => {
      const i = prev.findIndex((p) => p.id === product.id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      // keep only needed fields in cart
      const imgSrc = typeof product.image === "string" ? product.image : product.image?.src || "";
      return [...prev, { id: product.id, name: product.name, price: Number(product.price) || 0, image: imgSrc, qty }];
    });
    setOpen(true);
  };

  const updateQty = (id, qty) => {
    setItems((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: Math.max(1, qty) } : p))
        .filter((p) => p.qty > 0)
    );
  };

  const removeItem = (id) => setItems((prev) => prev.filter((p) => p.id !== id));
  const clearCart = () => setItems([]);

  const count = useMemo(() => items.reduce((n, p) => n + p.qty, 0), [items]);
  const subtotal = useMemo(() => items.reduce((s, p) => s + p.price * p.qty, 0), [items]);
  const delivery = subtotal > 0 && subtotal < 300 ? 30 : 0; // shipping rule
  const total = subtotal + delivery;

  const value = {
    items, addToCart, updateQty, removeItem, clearCart,
    count, subtotal, delivery, total,
    open, setOpen, openCart: () => setOpen(true), closeCart: () => setOpen(false),
  };

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
};

export const useCart = () => useContext(CartCtx);