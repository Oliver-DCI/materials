import { useContext } from "react";
import EndComponent from "./EndComponent";
import { CartContext } from "../contexte/GreetContext";

function handleCartItem(cartItem: string): string {
    // Mache etwas mit cartItem
    return cartItem + " hinzugefuegt";
}

function ComponentC() {
    const {cartItem} = useContext(CartContext);
    const newCartItem: string = handleCartItem(cartItem);

    return (
        <>
            <h3>ComponentC</h3>
            <p>New Cart Item: {newCartItem}</p>

            <EndComponent />
        </>
    );
}

export default ComponentC;