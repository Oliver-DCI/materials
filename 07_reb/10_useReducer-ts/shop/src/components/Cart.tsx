import type { CartItem } from "../storage/cartReducer";
import { useShop } from "../storage/ShopContext";
type CartProps = {
  item: CartItem;
};

const Cart = ({ item }: CartProps) => {
  const { dispatch } = useShop();
  //const Cart = ({ item }: { item: CartItem }) => {
  return (
    <div className="flex flex-row items-start gap- pb-6 border-b border-gray-100 last:border-0">
      {/* 1. Bild */}
      <div className="w-16 h-16 md:w-32 md:h-32 shrink-0 bg-gray-50 rounded flex items-center justify-center">
        <img
          src={item.imgUrl}
          alt={item.name}
          className="w-full h-full object-contain p-2"
        />
      </div>

      {/* 2. Info & Steuerung */}
      <div className="grow flex flex-col gap-2">
        <div>
          <h3 className="text-l md:text-s font-medium text-slate-900 ">
            {item.name}
          </h3>
          <p className="text-green-700 text-sm font-medium mt-1">Auf Lager</p>
        </div>

        {/* Mengenregler (Amazon-Style) */}
        <div className="flex items-center mt-3 gap-4 ">
          <div className="flex items-center border border-gray-300 rounded-full px-3 py-1 shadow-sm bg-gray-50">
            {/* Minus Button */}
            <button
              onClick={() =>
                dispatch({ type: "sub_quantity", payload: item.id })
              }
              className="text-gray-600 hover:text-red-600"
              disabled={item.quantity <= 1} // Optional: Deaktivieren wenn 1
            >
              −
            </button>

            {/* Die dynamische Menge aus dem State */}
            <span className="mx-4 font-bold text-sm">{item.quantity}</span>

            {/* Plus Button */}
            <button
              onClick={() => dispatch({ type: "add_product", payload: item })}
              className="text-gray-600 hover:text-black"
            >
              +
            </button>
          </div>
          <div className="ml-4 h-4 w-px bg-gray-300 hidden md:block"></div>
          <button
            onClick={() => dispatch({ type: "remove_item", payload: item.id })}
            className="ml-4 text-xs text-blue-600 hover:underline cursor-pointer"
          >
            Löschen
          </button>
        </div>
      </div>

      {/* 3. Einzelpreis rechts */}
      <div className="text-right shrink-0">
        <p className="text-l font-bold">
          {(item.quantity * item.price).toFixed(2)}€
        </p>
      </div>
    </div>
  );
};

export default Cart;
