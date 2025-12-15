import { createContext, useState } from "react";
import "./App.css";
import ComponentA from "./components/ComponentA";
import ComponentB from "./components/ComponentB";

const divStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "row",
  gap: "15px",
  justifyContent: "center",
  alignItems: "center",
};

// Weitere Moeglichkeiten, den Context zu erstellen
// type GreetContextType = {
//   greet: string;
//   setGreet: React.Dispatch<React.SetStateAction<string>>;
// };

// const GreetContext = createContext<GreetContextType | null>(null);

export const GreetContext = createContext({
  greet: "",
  setGreet: (_: string) => {},
  cart: [] as string[],
  setCart: (_: string[]) => {},
  counterCart: 0,
  setCounterCart: (_: number) => {}
});

function App() {
  const [greet, setGreet] = useState("Ich gruesse Dich :)");
  const [cart, setCart] = useState<string[]>([]);
  const [counterCart, setCounterCart] = useState(0);

  return (
    <>
      <GreetContext.Provider value={{ greet, setGreet, cart, setCart, counterCart, setCounterCart }}>
        <h1>Hallo Du da</h1>
        <h2>{greet}</h2>

        <div style={divStyle}>
          <ComponentA />
          <ComponentB />
        </div>
      </GreetContext.Provider>
    </>
  );
}

export default App;
