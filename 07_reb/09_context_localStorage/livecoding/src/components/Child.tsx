//import { useCount } from "../context/CountContext";
//import { useTheme } from "../context/ThemeContext";
import Card from "../ui/Card";
import Count from "./Count";
import GrandChild from "./GrandChild";

const Child = () => {
  // ### importiere globale States aus dem useCount
  //const { count, increment, decrement, reset } = useCount();
  //const { theme, toggleTheme } = useTheme();

  return (
    <div className="max-w-md ">
      <Card>
        <h2 className="text-xl font-semibold text-center">
          Ich bin Child-component
        </h2>
        <Count />
        <GrandChild />
      </Card>
    </div>
  );
};

export default Child;
