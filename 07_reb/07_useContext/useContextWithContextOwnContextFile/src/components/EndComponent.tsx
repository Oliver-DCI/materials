import { useContext } from "react";
import { CartContext } from "../contexte/GreetContext";
import App from "../App";
import ComponentA from "./ComponentA";

function EndComponent() {
    const {cartItem, cart, itemRemoved, removedCartItem} = useContext(CartContext);
    return (
        <>
            {!itemRemoved && <p>Trage <b>{cartItem}</b> in die DB ein!</p>}
            {itemRemoved && <p>Loesche <b>{removedCartItem}</b> aus der DB!</p>}
            <p>Warentkorb: {cart.join(', ')}</p>
        </>
    );
}

export default EndComponent;

// CartProvider
//     App
//     ComponentA
//     ComponentB
//         ComponentC
//             EndComponent