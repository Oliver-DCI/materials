// ## 1. Objekt anlgen

import React, { createContext, useContext, useState } from "react";

// { id: "1", name: "Cappuccino", price: 3.5, icon: "☕" },
type CoffeeItem = { id: string; name: string; price: number; icon: string };

// ## 2. Wir defineren hier , welche Funktionen nach Außen gebbn, wenn wir
// ## unsere Hook aufrufen
// ## const {cart, setCart,} = useCoffeeShop()
type OrderContextType = {
  cart: CoffeeItem[];
  addCart: (item: CoffeeItem) => void;
  clearCart: () => void;
};

// ## 3. Context-Provider
const OrderContext = createContext<OrderContextType | undefined>(undefined);

// ## 4.Hier kommt die Implementaion

export const OrderProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CoffeeItem []>([]);

  // ## Produkt hinzufügen
  const addCart = (item: CoffeeItem) => {
    // test.push("1")
    setCart((prev) => [...prev, item]);
  };

  // ## Warenkorb leeren
   const clearCart = () => {
      setCart([]);
   }
   
  // ## Objekten von ordeContexttype zurückgeben
  return(
 <OrderContext.Provider
 value={{cart, addCart, clearCart}}
 >
   {children}
 </OrderContext.Provider>
  )
};

// ## 5. unsere eigene Hook
export const useCoffeeOrder = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("Order..... failed");
  return context;
};
