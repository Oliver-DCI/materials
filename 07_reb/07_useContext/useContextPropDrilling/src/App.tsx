import { useState } from "react";
import "./App.css";
import ComponentA from "./components/ComponentA";
import ComponentB from "./components/ComponentB";

const divStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "row",
  gap: "15px",
  justifyContent: 'center',
  alignItems: 'center'
};

function App() {
  const [greet, setGreet] = useState("Ich gruesse Dich :)");
  return (
    <>
      <h1>Hallo Du da</h1>
      <h2>{greet}</h2>

      <div style={divStyle}>
        <ComponentA greet={greet} />
        <ComponentB greet={greet} setGreet={setGreet} />
      </div>
    </>
  );
}

export default App;
