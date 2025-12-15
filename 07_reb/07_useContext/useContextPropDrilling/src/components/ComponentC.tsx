import EndComponent from "./EndComponent";

type Prop = {
    greet: string
}

function handleGreet(greet: string): string {
    // Mache etwas mit greet
    return greet + " Enrico";
}

function ComponentC({greet}: Prop) {
    const newGreet: string = handleGreet(greet);

    return (
        <>
            <h3>ComponentC</h3>
            <p>New Greet: {newGreet}</p>

            <EndComponent greet={newGreet}/>
        </>
    );
}

export default ComponentC;