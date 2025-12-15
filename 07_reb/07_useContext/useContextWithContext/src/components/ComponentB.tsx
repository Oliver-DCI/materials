import { useContext, useState } from "react";
import ComponentC from "./ComponentC";
import { GreetContext } from "../App";

const styleInput: React.CSSProperties = {
  display: "flex",
  flexDirection: "row",
  gap: "15px",
  backgroundColor: "gray",
  padding: "10px",
  borderRadius: "15px",
};

function ComponentB() {
  const { greet, setGreet, cart, setCart, counterCart, setCounterCart } =
    useContext(GreetContext);
  const [inputVal, setInputVal] = useState(greet);

  return (
    <>
      <section>
        <div style={styleInput}>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
          <button
            onClick={() => {
              setGreet(inputVal);
              setCart([...cart, inputVal]);
              setCounterCart(counterCart + 1);
            }}
          >
            Ab in Warenkorb
          </button>
          <button
            onClick={() => {
              if (cart.find((val) => val === inputVal)) {
                const newCart = cart.filter((val) => val != inputVal);
                setCart(newCart);
                setCounterCart(counterCart - 1);
              }
            }}
          >
            Aus Warenkorb loeschen.
          </button>
        </div>

        <div>
          <ComponentC />
        </div>
      </section>
    </>
  );
}

export default ComponentB;
