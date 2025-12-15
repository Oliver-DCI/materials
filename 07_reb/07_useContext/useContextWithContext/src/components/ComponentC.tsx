import { useContext } from "react";
import EndComponent from "./EndComponent";
import { GreetContext } from "../App";

function handleGreet(greet: string): string {
    // Mache etwas mit greet
    return greet + " Enrico";
}

function ComponentC() {
    const {greet} = useContext(GreetContext);
    const newGreet: string = handleGreet(greet);

    return (
        <>
            <h3>ComponentC</h3>
            <p>New Greet: {newGreet}</p>

            <EndComponent />
        </>
    );
}

export default ComponentC;