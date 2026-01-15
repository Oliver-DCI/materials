// ## 1. √
import { type Product } from "./types";
// product1 = {"Tee", price: 1}
// ## 2.
// product1 = {quantity: 2,  product: {"Tee", price: 1}}
export interface ShopCartItem extends Product {
  quantity: number;
}
// ## 3.
export type CartState = {
  items: ShopCartItem[];
  total?: number;
};

// ##4: Action
// 1. "add_product"-- Füge Produckt // erhöhe Produkte (+)
// 2. "remove_product" -- Position_Produkt löschen Komplet ( 1. Lampen (2)-- 3.34)
// 3. "delete_cart". --- Warenkorb komplett löschen ()
// 4. "sub_product" --- Product verringert ( von 1. Lampen (2)-- 3.34) zu 1. Lampen (1)-- 3.34))
// 5. "set_cart" --- Setze den Warenkorb (LocalStorage)

export type CartAction =
  | { type: "add_product"; payload: Product } // product1 = {"Tee", price: 1} + product2 = {"Papier", price: 1}
  | { type: "sub_product"; payload: number }
  | { type: "remove_product"; payload: number } // entfernen eine Position
  | { type: "delete_cart" } // löschen aus der Liste bzw. LocalStorage
  | { type: "set_cart"; payload: ShopCartItem };

export const initialState = { items: [] };

export const shopReducer = (state: CartState, action: CartAction) => {
  switch (action.type) {
    /* case "add_product":
         // prüfe, ob Produkt vorhanden ist;
         const exsitProduct = state.items.find((item) => item.id === action.payload.id )

         if(exsitProduct) {
         return {...state,  items: state.items.map((item) =>)}
           // neues Produkt : item
           // es Gibt bereist eien Product + 1
            } */
    default:
      return state;
  }
};
