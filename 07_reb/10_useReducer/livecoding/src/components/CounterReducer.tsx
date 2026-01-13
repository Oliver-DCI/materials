import { useReducer } from "react";

// ##. Typ- definition
export type CounterState = {
  count: number;
};

// ## 2. InitialState initialisieren
export const InitialState: CounterState = { count: 0 };

// ## 3. Actionen erstellen
export type CounterAction =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "reset" };

// ## 4. Action implementieren
export const functionReducer = (state: CounterState, action: CounterAction) => {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + 1 };
    case "decrement":
      return {
        ...state,
        count: state.count > 0 ? state.count - 1 : 0,
      };
    case "reset":
      return InitialState;
    default:
      return state;
  }
};

const CounterReducer = () => {
  //const [{ count }, dispatch] = useReducer(counterReducer, InitialState);
  const [state, dispatch] = useReducer(functionReducer, InitialState);

  const btnStyling =
    "bg-amber-500 text-white px-3 py-2  rounded hover:bg-amber-700 cursor-pointer flex items-center justify-center  ";
  return (
    <div className="min-h-screen bg-gray-50  mt-10 p-4">
      <h3 className="text-center mb-10 ">{state.count}</h3>
      <div className=" grid grid-cols-3 gap-3 w-full">
        <button
          onClick={() => dispatch({ type: "increment" })}
          className={btnStyling}
        >
          + 1
        </button>
        <button
          onClick={() => dispatch({ type: "reset" })}
          className={btnStyling}
        >
          reset
        </button>
        <button
          onClick={() => dispatch({ type: "decrement" })}
          className={btnStyling}
        >
          - 1
        </button>
      </div>
    </div>
  );
};

export default CounterReducer;
