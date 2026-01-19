import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";
import {
  initialState,
  shopReducer,
  type CartAction,
  type CartState,
} from "./cartReducer";

// ## 1. Typisierung
export type ShopContextType = {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
};
//
// für LocalStoarge
const localShop = "app_shop";

//. ## Context erstellen
export const ShopContext = createContext<ShopContextType | undefined>(
  undefined,
);

// 3. ## Logik
//   const [state, dispatch]=useReducer( funcktion, initial)
export const ShopProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(shopReducer, initialState, () => {
    const savedShop = localStorage.getItem(localShop);
    if (!savedShop) return initialState;
    try {
      const data = JSON.parse(savedShop);
      return { items: Array.isArray(data) ? data : [] };
    } catch (error) {
      console.error("LocalStoarge ist leer", error);
      return initialState;
    } // catch
  }); //useReducer

  useEffect(() => {
    localStorage.setItem(localShop, JSON.stringify(state.items));
  }, [state.items]);

  return (
    <ShopContext.Provider value={{ state, dispatch }}>
      {children}
    </ShopContext.Provider>
  );
};

// ## Custom hook
export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error(" Der UserContext nicht vorhanden");
  return context;
};
