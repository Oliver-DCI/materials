import { useCount } from "../context/CountContext";
import { useTheme } from "../context/ThemeContext";
import GrandChild from "./GrandChild";

const Child = () => {
  // ### importiere globale States aus dem useCount
  const { count, increment, decrement, reset } = useCount();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <div
        className={`bg-gray-300 text-gray-800 flex flex-col items-center justify-center p-6 ${
          theme === "dark"
            ? "bg-gray-900 text-white"
            : "bg-white text-gray-900 "
        }`}
      >
        <button
          onClick={toggleTheme}
          className="px-3 py-2 bg-amber-500 text-white rounded"
        >
          {" "}
          {theme === "light" ? "dark (Mond)" : "light (Sonne)"}
        </button>
        <h2>Ich bin Child-component</h2>
        <span>{count}</span>
        <div className="flex gap-5 p-5">
          <button
            onClick={increment}
            className="px-3 py-1 bg-amber-500 rounded"
          >
            +
          </button>
          <button onClick={reset} className="px-3 py-1 bg-amber-500 rounded">
            reset
          </button>
          <button
            onClick={decrement}
            className="px-3 py-1 bg-amber-500 rounded"
          >
            -
          </button>
        </div>
      </div>
      <GrandChild />
    </>
  );
};

export default Child;
