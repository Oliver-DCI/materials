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
      {/* 1. img */}
      <div className="w-16 h-16 md:w-32 md:h-32 shrink-0 bg-gray-50 rounded flex items-center justify-center">
        <img
          src={item.imgUrl}
          alt={item.name}
          className="w-full h-full object-contain p-2"
        />
      </div>
      {/* 2. Info CardBody
        - Product Info
          - Beschreibung (Auf Lager)
        - Steuerung des Produkts   
          - Minus Btb
          - Dynamische Menge
          - Plus Btn
         - Produkt löschen 
      */}
      <div className="grow flex flex-col gap-2">
        <div>
          <h2 className="text-l font-medium text-slate-800">{item.name}</h2>
          <p className="text-green-700">Auf Lager</p>
        </div>
        <div className="flex items-center mt-3 gap-4 ">
          <div className="flex items-center border border-gray-300 rounded-full px-3 py-1 shadow-sm bg-gray-50">
            {/* MINUS */}
            <button
              onClick={() =>
                dispatch({ type: "sub_quantity", payload: item.id })
              }
              className="px-2"
            >
              -
            </button>
            {/* AK WERT */}
            <span className="text-slate-500">{item.quantity}</span>
            {/* PLUS */}
            <button
              onClick={() => dispatch({ type: "add_product", payload: item })}
              className="px-2 "
            >
              +
            </button>
          </div>
        </div>
        <div>
          <button
            className=""
            onClick={() => dispatch({ type: "remove_item", payload: item.id })}
          >
            löschen
          </button>
        </div>
      </div>
      {/* 3. einzel Preis*/}
      <div className="text-right shrink-0">
        <p className="text-l">{(item.price * item.quantity).toFixed(2)}</p>
      </div>
    </div>
  );
};

export default Cart;
