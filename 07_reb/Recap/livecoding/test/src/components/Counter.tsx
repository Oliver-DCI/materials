import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState<number>(0);

  const add = () => {
    setCount((prevCount) => prevCount + 1);
    //setCount(count +1)
  };
  const sub = () => {
    //setCount((prevCount) => prevCount - 1);
    setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : 0));
  };

  const reset = () => {
    setCount((prevCount) => (prevCount = 0));
  };

  return (
    <div className="bg-gray-300 p-10">
      <h2 className="text-2xl text-center font-bold">Counter Test</h2>
      <div className="p-10">
        <h3 className="text-xl text-center p-4">Counter: {count}</h3>
        <div className=" flex gap-4 items-center justify-center">
          <button
            onClick={add}
            className="bg-green-700
          text-white px-4 py-1.5 rounded-lg"
          >
            Add
          </button>
          {/* reset */}
          <button
            onClick={reset}
            className="bg-green-700
          text-white px-4 py-1.5 rounded-lg"
          >
            reset
          </button>
          <button
            /* onClick={() => setCount((prevCount) => prevCount - 1)} */
            onClick={sub}
            className="bg-green-700
          text-white px-4 py-1.5 rounded-lg"
          >
            sub
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
