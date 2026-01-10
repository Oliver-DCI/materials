// ### 1. Typsierung √
// ### 2. Context erstellen √
// ### 3. Provider implementieren
// ### 4. Custom Hook erstellen
// ###  5. Konsumieren

import { createContext, useContext, useState, type ReactNode } from "react";

// ### 1. Type-Definition
type CountContextType = {
  count: number;
  increment?: () => void;
  decrement?: () => void;
  reset?: () => void;
};

// ### 2. context erstellen
// # 2.1 ich muss auf jeden Fall initialisieren
// # 2.2 Anschließen muss ich sie exportieren (Im Auge behalten)
export const CountContext = createContext<CountContextType | undefined>(
  undefined
);

// ### 3. Provider implementieren
// ## Logik für die CountContext
export const CountProvider = ({ children }: { children: ReactNode }) => {
  const [count, setCount] = useState(0);
  //const [theme, setTheme] = useState("light")

  const increment = () => setCount((prev) => prev + 1);
  const reset = () => setCount(0);
  // falls weniger als null(0) sein wird, dann bleibt erstmal bei dem Wert 0
  const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));

  return (
    <CountContext.Provider value={{ count, decrement, increment, reset }}>
      {children}
    </CountContext.Provider>
  );
};

// ## 4. custom erstellen
export const useCount = () => {
  // aus Zeile 20
  const context = useContext(CountContext);
  if (!context) throw Error("useCount muss vorliegen");
  return context;
};
