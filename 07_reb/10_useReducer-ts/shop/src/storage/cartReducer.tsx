// ## 1. √
import { type Product } from "./types";
// product1 = {"Tee", price: 1}
// ## 2. Definiere das Item
// product1 = {quantity: 2,  product: {"Tee", price: 1}}
export interface CartItem extends Product {
  quantity: number;
}
// ## 3. Definiere den State
export type CartState = {
  items: CartItem[];
  total?: number;
};

export type CartAction =
  | { type: "add_product"; payload: Product }
  // Fügt ein Produkt hinzu oder erhöht die Menge (+1)
  | { type: "sub_quantity"; payload: number }
  // Verringert die Menge (-1) eines Items (Payload: Produkt-ID)
  | { type: "remove_item"; payload: number }
  // Entfernt die gesamte Position/Zeile (Payload: Produkt-ID)
  | { type: "clear_cart" }
  // Leert den gesamten Warenkorb und bzw. LocalStorage
  | { type: "set_cart"; payload: CartItem[] };
// Initialisiert den State mit einem Array (z.B. aus LocalStorage)

export const initialState: CartState = { items: [], total: 0 };

export const shopReducer = (state: CartState, action: CartAction) => {
  switch (action.type) {
    // a) Wenn Produkt vorhanden ist, dann  product, quantity: + 1
    // b) Wenn Produkt nicht vorhanden ist, dann product , quantity: 1
    case "add_product":
      // prüfe, ob Produkt vorhanden ist;
      const existingProduct = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existingProduct) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      } else {
        return {
          ...state,
          items: [...state.items, { ...action.payload, quantity: 1 }],
        };
      }

    case "sub_quantity":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        ),
      };
    case "clear_cart":
      return { items: [] };

    case "remove_item":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case "set_cart":
      return { items: action.payload };
    default:
      return state;
  }
};
