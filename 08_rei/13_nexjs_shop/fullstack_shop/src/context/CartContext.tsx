// src/context/CartContext.tsx
"use client";

import { createContext, useContext, useState } from "react";
import { Product } from "@/lib/types";

type CartContextType = {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void; // Die Methode im Interface
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => [...prev, product]);
  };

  // #### Methoden  implementieren
  const removeFromCart = (productId: number) => {
    setCart((prev) => {
      // Wir suchen den Index des ersten Elements mit dieser ID
      const index = prev.findIndex((item) => item.id === productId);
      if (index !== -1) {
        const newCart = [...prev];
        newCart.splice(index, 1); // Entfernt nur genau dieses eine Element
        return newCart;
      }
      return prev;
    });
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
