import { useContext } from "react";
import "./App.css";
import ComponentA from "./components/ComponentA";
import ComponentB from "./components/ComponentB";
import { CartContext } from "./contexte/GreetContext";

const divStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "row",
  gap: "15px",
  justifyContent: "center",
  alignItems: "center",
};

function App() {
  const { cartItem } = useContext(CartContext);
  return (
    <>
      <h1>Warenkorb</h1>
      <h2>{cartItem}</h2>

      <div style={divStyle}>
        <ComponentA />
        <ComponentB />
      </div>
    </>
  );
}

export default App;
