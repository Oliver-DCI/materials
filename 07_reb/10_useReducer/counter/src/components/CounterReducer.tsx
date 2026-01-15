import { useReducer, useState } from "react";
import { functionReducer, InitialState } from "../helpers/functionReducer";

const CounterReducer = () => {
  //const [{ count }, dispatch] = useReducer(counterReducer, InitialState);
  const [state, dispatch] = useReducer(functionReducer, InitialState);
  const [inputFeld, setInputFeld] = useState("");

  /* 
  // VELLINAS LÖSUNG
  const handleInput = () => {
    if (inputFeld === "") {
      alert("Sie haben keine Zahl eingeschrieben!");
    } else {
      dispatch({ type: "add_value", payload: Number(inputFeld) });
      setInputFeld("");
    }
  }; */

  // OLos Lösung
  const handleInput = () => {
    const newInputFeld = Number(inputFeld);
    if (!isNaN(newInputFeld)) {
      dispatch({ type: "add_value", payload: newInputFeld });
      setInputFeld("");
    }
  };

  const btnStyling =
    "bg-amber-500 text-white px-3 py-2  rounded hover:bg-amber-700 cursor-pointer flex items-center justify-center  ";
  return (
    <div className=" flex justify-center bg-gray-50 p-4">
      <div className="bg-gray-100 w-full max-w-sm rounded-lg shadow-lg border border-slate-200 p-10">
        {/* Header Section */}
        <h3 className="text-sm text-center font-semibold text-slate-900 uppercase tracking-wider">
          Counter Statistics
        </h3>
        <div className="flex items-center justify-center">
          <span className="text-2xl font-semibold  text-blue-700 block mb-4 ">
            {state.count}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3 w-full max-w-sm">
          <button
            className={btnStyling}
            onClick={() => dispatch({ type: "increment" })}
          >
            + 1{" "}
          </button>
          <button
            className={btnStyling}
            onClick={() => dispatch({ type: "reset" })}
          >
            Reset
          </button>
          <button
            className={btnStyling}
            onClick={() => dispatch({ type: "decrement" })}
          >
            - 1
          </button>
        </div>
        <div className="mt-10   flex flex-col gap-4 ">
          <label className="text-xl font-semibold">
            Addiere mit einer beliebiegen Zahl
          </label>
          <div className="flex ">
            <input
              type="number"
              placeholder="Zahl eingeben"
              value={inputFeld}
              onChange={(e) => setInputFeld(e.target.value)}
              className=" border-2 border-slate-300  text-center focus:outline-none  focus:ring-1  focus:blue-500 "
            />
            <button className={btnStyling} onClick={handleInput}>
              {" "}
              addiere
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounterReducer;
