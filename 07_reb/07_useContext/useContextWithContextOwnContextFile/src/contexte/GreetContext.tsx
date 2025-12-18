import { createContext, useState } from "react";

export const CartContext = createContext({
  cartItem: "",
  setCartItem: (_: string) => {},
  cart: [] as string[],
  setCart: (_: string[]) => {},
  counterCart: 0,
  setCounterCart: (_: number) => {},
  itemRemoved: false,
  setItemRemoved: (_: boolean) => {},
  removedCartItem: "",
  setRemovedCardItem: (_: string) => {}
});

export function CartProvider({ children }: any) {
  const [cartItem, setCartItem] = useState("");
  const [cart, setCart] = useState<string[]>([]);
  const [counterCart, setCounterCart] = useState(0);
  const [itemRemoved, setItemRemoved] = useState(false);
  const [removedCartItem, setRemovedCardItem] = useState('');

  return (
    <CartContext.Provider
      value={{
        cartItem,
        setCartItem,
        cart,
        setCart,
        counterCart,
        setCounterCart,
        itemRemoved,
        setItemRemoved,
        removedCartItem,
        setRemovedCardItem
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
