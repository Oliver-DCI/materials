import { useContext } from "react";
import { GreetContext } from "../App";


const styleData: React.CSSProperties = {
    backgroundColor: 'gray',
    padding: '10px',
    borderRadius: '15px'
}

function ComponentA() {
  const {greet, counterCart} = useContext(GreetContext);

  return (
    <>
      <div style={styleData}>
        <h3>ComponentA</h3>
        <p>{greet}</p>
        <p>{counterCart} Sachen im Warenkorb</p>
      </div>
    </>
  );
}

export default ComponentA;
