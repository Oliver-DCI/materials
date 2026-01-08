//import { useCount } from "../context/CountContext";
import Card from "../ui/Card";
//import { useCount } from "../context/CountContext";
import Count from "./Count";

const GrandChild = () => {
  // ### importiere globale States aus dem useCount

  //const { count, decrement, increment, reset } = useCount();
  return (
    <div className="text-white flex flex-col items-center justify-center  rounded-xl">
      <Card>
        <h2 className="text-xl text-center font-semibold">
          Ich bin GrandChild-component
        </h2>
        <Count />
      </Card>
    </div>
  );
};

export default GrandChild;
