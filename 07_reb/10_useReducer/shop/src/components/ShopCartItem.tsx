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
    <div className="bg-gray-200 mt-10">
      <h2>Einkaufswagen</h2>
      {state.items.length === 0 ? (
        <p>Der Warenkorb ist leer</p>
      ) : (
        <div className="p-4 flex flex-col gap-4">
          <div>
            <Cart />
          </div>
          <p>Zwischen Summe: {totalSumm.toFixed(2)} </p>
          <button>Zur Kasse gehen</button>
          <button
            onClick={() => dispatch({ type: "clear_cart" })}
            className="bg-red-500 text-white py-2 rounded cursor-pointer"
          >
            Warenkorb leeren
          </button>
        </div>
      )}
    </div>
  );
};

export default ShopCartItem;
