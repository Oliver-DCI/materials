import { useState } from "react";
import ComponentC from "./ComponentC";

type Prop = {
  greet: string;
  setGreet: React.Dispatch<React.SetStateAction<string>>;
};

const styleInput: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
    gap: '15px',
    backgroundColor: 'gray',
    padding: '10px',
    borderRadius: '15px'
}

function ComponentB({ greet, setGreet }: Prop) {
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
          <button onClick={() => setGreet(inputVal)}>Neuer Gruss</button>
        </div>

        <div>
          <ComponentC greet={greet} />
        </div>
      </section>
    </>
  );
}

export default ComponentB;
