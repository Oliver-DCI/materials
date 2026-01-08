import { useCount } from "../context/CountContext";

const GrandChild = () => {
  // ### importiere globale States aus dem useCount

  const { count, decrement, increment, reset } = useCount();
  return (
    <div className=" bg-gray-600 text-white flex flex-col items-center justify-center p-6">
      <h2>Ich bin GrandChild-component</h2>
      <span>{count}</span>
      <div className="flex gap-5 p-5">
        <button onClick={increment} className="px-3 py-1 bg-amber-500 rounded">
          +
        </button>
        <button onClick={reset} className="px-3 py-1 bg-amber-500 rounded">
          reset
        </button>
        <button onClick={decrement} className="px-3 py-1 bg-amber-500 rounded">
          -
        </button>
      </div>
    </div>
  );
};

export default GrandChild;
