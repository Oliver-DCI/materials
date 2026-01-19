import { useShop } from "../storage/ShopContext";
import { products } from "../db/products";
const ShopCard = () => {
  const { dispatch } = useShop();
  return (
    <ul className="grid grid-col-1 sm:grid-cols-2 gap-4">
      {products.map((item) => (
        <li key={item.id} className="border borde-gray-200 rounded-lg p-4">
          <div className="h-48 overflow-hidden flex item-center justify-center">
            <img src={item.imgUrl} alt={item.name} className="w-48 " />
          </div>
          <h3 className="text-xl font-medium">
            <span className="text-xl font-semibold">Name:</span> {item.name}
          </h3>
          <p className="">
            <span className="text-xl font-semibold">Price:</span>{" "}
            {item.price.toFixed(2)} €
          </p>
          <p className="">
            <span className="text-xl font-semibold">Beschreibung:</span>{" "}
            {item.description}
          </p>
          <button
            className="px-3 py-1 bg-slate-800 text-white rounded  cursor-pointer"
            key={item.id}
            onClick={() => dispatch({ type: "add_product", payload: item })}
          >
            in den Warenkorb
          </button>
        </li>
      ))}
    </ul>
  );
};

export default ShopCard;
