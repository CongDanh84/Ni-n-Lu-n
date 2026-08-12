import { useState, useEffect } from "react";

const CART_KEY = "ec_cart";

export const useCart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (saved) setCart(JSON.parse(saved));
    } catch(err) {
        console.log(err)
    }
  }, []);

  const persist = (newCart) => {
    setCart(newCart);
    localStorage.setItem(CART_KEY, JSON.stringify(newCart));
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c._id === item._id);
      const next =
        idx >= 0
          ? prev.map((c, i) => (i === idx ? { ...c, qty: c.qty + 1 } : c))
          : [...prev, { ...item, qty: 1 }];
      localStorage.setItem(CART_KEY, JSON.stringify(next));
      return next;
    });
  };

  const removeFromCart = (id) => {
    const next = cart.filter((c) => c._id !== id);
    persist(next);
  };

  const updateQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    const next = cart.map((c) => (c._id === id ? { ...c, qty } : c));
    persist(next);
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem(CART_KEY);
  };

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);

  return { cart, cartCount, cartTotal, addToCart, removeFromCart, updateQty, clearCart };
};

