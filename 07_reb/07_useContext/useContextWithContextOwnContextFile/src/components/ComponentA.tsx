import { useContext } from "react";
import { CartContext } from "../contexte/GreetContext";

const styleData: React.CSSProperties = {
    backgroundColor: 'gray',
    padding: '10px',
    borderRadius: '15px'
}

function ComponentA() {
  const {cartItem, counterCart} = useContext(CartContext);

  return (
    <>
      <div style={styleData}>
        <h3>ComponentA</h3>
        <p>{cartItem}</p>
        <p>Insgesamt {counterCart} Produkte im Warenkorb</p>
      </div>
    </>
  );
}

export default ComponentA;
