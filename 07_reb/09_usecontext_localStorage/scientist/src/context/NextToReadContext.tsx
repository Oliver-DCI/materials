import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// 1. ### Type definition
// {id:  1, book: Marie Curie – eine Frau verändert die Welt}
// {id:  2, book: The Prince of Mathematics: Carl Friedrich Gauss}
type ReadListItem = {
  id: number;
  book: string;
};
type NextToReadContextType = {
  // const buyList = ["Die Blechtrommel", "Die Räuber"]
  readList: ReadListItem[];
  readListAdd: (title: ReadListItem) => void;
  readListRemove: (id: number) => void;
};

const localReadList = "read_List";
// 2. ### createContext

export const NextToReadContext = createContext<
  NextToReadContextType | undefined
>(undefined);

// 3. ## Logik
// 3.1. Component
// 3.2 lazyi Initial
// 3.3 UseEffec

export const NextToReadProvider = ({ children }: { children: ReactNode }) => {
  // ### Lazi-Initial
  const [readList, setReadList] = useState(() => {
    const savedReadList = localStorage.getItem(localReadList);
    if (!savedReadList) return [];
    try {
      const data = JSON.parse(savedReadList);
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(localReadList, JSON.stringify(readList));
  }, [readList]);

  //### unsere Methoden readListAdd und readListRemove implementieren
  // ## readListAdd-Methode [{id: 1, book: "Die Blechtrommel", ....] +{ id: 2, book: "Faust"}
  const readListAdd = (item: ReadListItem) => {
    setReadList((prev) => {
      if (prev.find((b) => b.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  const readListRemove = (id: number) =>
    setReadList((prev) => prev.filter((item) => item.id !== id));

  return (
    <NextToReadContext.Provider
      value={{ readList, readListAdd, readListRemove }}
    >
      {children}
    </NextToReadContext.Provider>
  );
};

// ## 4. Custom hook
export const useNextToReadBook = () => {
  const context = useContext(NextToReadContext);
  if (!context) throw new Error(" Der NextToBuy-Provider muss es vorliegen");
  return context;
};
