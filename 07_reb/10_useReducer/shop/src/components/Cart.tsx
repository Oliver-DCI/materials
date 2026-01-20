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
      <div className="w-16 h-16 md: shrink-0">
        <img
          src={item.imgUrl}
          alt={item.name}
          className="object-cover w-full h-full"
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
      <div>
        <div>
          <h2 className="text-l font-medium text-slate-800">{item.name}</h2>
          <p className="text-green-700">Auf Lager</p>
        </div>
        <div className="border border-gray-200 rounded flex items-center justify-center">
          <button
            onClick={() => dispatch({ type: "sub_quantity", payload: item.id })}
          >
            -
          </button>
          <span className="p-2">{item.quantity}</span>
          <button
            onClick={() => dispatch({ type: "add_product", payload: item })}
            className="p-2"
          >
            +
          </button>
        </div>
        <div>
          <button
            className="p-2"
            onClick={() => dispatch({ type: "remove_item", payload: item.id })}
          >
            löschen
          </button>
        </div>
      </div>
      {/* 3. einzel Preis*/}
      <div className="text-right">
        <p className="text-l">{(item.price * item.quantity).toFixed(2)}</p>
      </div>
    </div>
  );
};

export default Cart;
