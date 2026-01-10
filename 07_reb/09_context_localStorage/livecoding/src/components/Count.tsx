import { useCount } from "../context/CountContext";
import Card from "../ui/Card";
const Count = () => {
  const { count, increment, decrement, reset } = useCount();

  return (
    <Card>
      <div className=" flex flex-col items-center justify-center p-6 border-4 border-slate-400 rounded-xl ">
        <span className="text-2xl  font-semibold ">{count}</span>
        <div className="flex gap-5 p-5">
          <button
            onClick={increment}
            className="px-3 py-1 bg-amber-500 rounded text-xl font-semibold  cursor-point rounded "
          >
            +
          </button>
          <button
            onClick={reset}
            className="px-3 py-1 bg-amber-500 rounded text-xl font-semibold  cursor-point rounded "
          >
            reset
          </button>
          <button
            onClick={decrement}
            className="px-3 py-1 bg-amber-500 rounded text-xl font-semibold  cursor-point rounded "
          >
            -
          </button>
        </div>
      </div>
    </Card>
  );
};

export default Count;
