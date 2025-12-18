import { useContext, useState } from "react";
import ComponentC from "./ComponentC";
import { CartContext } from "../contexte/GreetContext";

const styleInput: React.CSSProperties = {
  display: "flex",
  flexDirection: "row",
  gap: "15px",
  backgroundColor: "gray",
  padding: "10px",
  borderRadius: "15px",
};

function ComponentB() {
  const { cartItem, setCartItem, cart, setCart, counterCart, setCounterCart, setItemRemoved, setRemovedCardItem } =
    useContext(CartContext);
  const [inputVal, setInputVal] = useState(cartItem);

  return (
    <>
      <section>
        <p>{cartItem}</p>
        <div style={styleInput}>
          <input
            id="cart-input-item"
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
          <button
            onClick={() => {
              setCartItem(inputVal);
              setCart([...cart, inputVal]);
              setCounterCart(counterCart + 1);
              setItemRemoved(false);
              setInputVal("");
              document.getElementById("cart-input-item")?.focus();
            }}
          >
            Ab in Warenkorb
          </button>
          <button
            onClick={() => {
              if (cart.find((val) => val === inputVal)) {
                // Filtern ueber eine eigene Schleife
                const newCart: string[] = [];
                let isAdded: boolean = false;
                for (let i = 0; i<cart.length; i++) {
                  if (cart[i].trim() !== inputVal.trim() || isAdded) {
                    newCart.push(cart[i]);
                  } else {
                    isAdded = true;
                  }
                }

                // Filtern mit Advanced Array Funktion filter
                // const newCart = cart.filter((val) => {
                //   let itemFounded: boolean = false;

                //   if (val === inputVal && !itemFounded) {
                //     itemFounded = true;
                //     return false;
                //   } else {
                //     return true;
                //   }
                // });

                setRemovedCardItem(inputVal);
                setCart(newCart);
                setCounterCart(counterCart - 1);
                setItemRemoved(true);
                setInputVal("");
                document.getElementById("cart-input-item")?.focus();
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
