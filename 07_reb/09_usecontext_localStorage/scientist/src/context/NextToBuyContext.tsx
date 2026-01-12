import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// 1. ### Type definition
type NextToBuyContextType = {
  // const buyList = ["Die Blechtrommel", "Die Räuber"]
  buyList: string[];
  buyListAdd: (title: string) => void;
  buyListRemove: (title: string) => void;
};

const favoritList = "buy_List";
// 2. ### createContext

export const NextToBuyContext = createContext<NextToBuyContextType | undefined>(
  undefined
);

// 3. ## Logik
// 3.1. Component
// 3.2 lazyi Initial
// 3.3 UseEffec

export const NextToBuyProvider = ({ children }: { children: ReactNode }) => {
  const [buyList, setBuyList] = useState(() => {
    const savedFavoritList = localStorage.getItem(favoritList);
    if (!savedFavoritList) return [];
    try {
      const data = JSON.parse(savedFavoritList);
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(favoritList, JSON.stringify(buyList));
  }, [buyList]);

  //### unsere Methoden buyListAdd und buyListRemove implementieren
  // ## buyListAdd-Methode ["Die Blechtrommel", "Die Räuber"] + "Faust"
  const buyListAdd = (title: string) => setBuyList((prev) => [...prev, title]);

  // [1,2,3,4],
  const buyListRemove = (title: string) =>
    setBuyList((prev) => prev.filter((item) => item !== title));

  return (
    <NextToBuyContext.Provider value={{ buyList, buyListAdd, buyListRemove }}>
      {children}
    </NextToBuyContext.Provider>
  );
};

// ## 4. Custom hook
export const useNextToBuyBook = () => {
  const context = useContext(NextToBuyContext);
  if (!context) throw new Error(" Der NextToBuy-Provider muss es vorliegen");
  return context;
};
