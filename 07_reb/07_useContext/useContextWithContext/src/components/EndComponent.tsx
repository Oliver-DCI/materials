import { useContext } from "react";
import { GreetContext } from "../App";

function EndComponent() {
    const {greet, cart} = useContext(GreetContext);
    return (
        <>
            <p>Trage <b>{greet}</b> in die DB ein!</p>
            <p>Warentkorb: {cart.join(', ')}</p>
        </>
    );
}

export default EndComponent;