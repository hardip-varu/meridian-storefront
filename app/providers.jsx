"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const AuthContext = createContext(null);

export const MAX_QTY = 99;

// A cart quantity is a whole number from 1 to MAX_QTY ("" , "0", "abc", "1.5" are not).
export function isValidQty(value) {
  const s = String(value).trim();
  if (!/^\d+$/.test(s)) return false;
  const n = Number(s);
  return n >= 1 && n <= MAX_QTY;
}

const CART_KEY = "meridian_cart";
const AUTH_KEY = "meridian_auth";

export function AppProviders({ children }) {
  const [items, setItems] = useState([]);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const c = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (Array.isArray(c))
        setItems(c.map((i) => ({ ...i, qty: Math.min(MAX_QTY, i.qty) })));
      const a = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
      if (a) setUser(a);
    } catch (e) {
      // ignore corrupt storage
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items, ready]);

  useEffect(() => {
    if (ready) localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  }, [user, ready]);

  function addItem(product, qty = 1) {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) }
            : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: Math.min(MAX_QTY, qty),
        },
      ];
    });
  }

  // Sets a line's quantity. Only whole numbers from 1 to MAX_QTY are saved;
  // anything else is ignored (returns false). Removing an item is removeItem's
  // job alone, so an empty or zero quantity never deletes a line.
  function updateQty(id, qty) {
    if (!isValidQty(qty)) return false;
    const n = Number(qty);
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: n } : i)));
    return true;
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  const cartValue = {
    items,
    count,
    subtotal,
    ready,
    addItem,
    updateQty,
    removeItem,
    clearCart,
  };

  const authValue = {
    user,
    login: (u) => setUser(u),
    logout: () => setUser(null),
  };

  return (
    <AuthContext.Provider value={authValue}>
      <CartContext.Provider value={cartValue}>{children}</CartContext.Provider>
    </AuthContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within AppProviders");
  return ctx;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AppProviders");
  return ctx;
}
