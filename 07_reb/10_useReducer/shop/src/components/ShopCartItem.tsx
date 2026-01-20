import type { CartItem } from "../storage/cartReducer";
import { useShop } from "../storage/ShopContext";
import Cart from "./Cart";

const ShopCartItem = () => {
  // unsere Hook
  const { state, dispatch } = useShop();

  const totalSumm = state.items.reduce(
    (acc: number, item: CartItem) => acc + item.price * item.quantity,
    0,
  );
  //1. acc = 0 +(*) item: 12,99
  //2. acc = 12,00 +(*) item: 100

  return (
    <div className="bg-white border border-gray-200 p-4 rounded-lg shadowsm">
      <h2 className="text-2xl font-bold border-b pb-4 mb-4">
        {" "}
        🛒 Einkaufswagen
      </h2>
      {state.items.length === 0 ? (
        <p className="text-gray-500 italic py-10 text-center">
          {" "}
          🛒 Der Warenkorb ist leer
        </p>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col gap-8">
            {state.items.map((item) => (
              <Cart key={item.id} item={item} />
            ))}
          </div>

          <div className="pt-6 border-t-2 border-gray-100">
            <p>Zwischen Summe: {totalSumm.toFixed(2)} </p>
            <div className="flex  flex-col mt-6 items-center gap-4">
              <button className="w-full md:w-auto bg-yellow-400 hover:bg-yellow-500 text-black py-2.5 px-12 rounded-lg font-medium shadow-sm transition-colors">
                Zur Kasse gehen
              </button>
              <button
                onClick={() => dispatch({ type: "clear_cart" })}
                className="text-lg font-medium  w-full md: auto  text-red-500 py-2 cursor-pointer"
              >
                Warenkorb leeren
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopCartItem;
