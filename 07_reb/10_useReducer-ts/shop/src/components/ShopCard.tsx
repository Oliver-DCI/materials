import { useShop } from "../storage/ShopContext";
import { products } from "../db/products";
const ShopCard = () => {
  const { dispatch } = useShop();
  return (
    <ul className="grid grid-col-1 sm:grid-cols-2 gap-4">
      {products.map((item) => (
        /*
        card 
         */
        <li
          key={item.id}
          className="border- border-gray-100 rounded-xl p-6 
          transition-all duration-500 ease-out  hover:shadow-2xl  bg-white flex flex-col cursor-pointer"
        >
          {/* img */}
          <div className="h-48 overflow-hidden flex item-center justify-center mb-4 rounded-mb">
            <img
              src={item.imgUrl}
              alt={item.name}
              className="w-48 object-cover hover:scale-105 transition-all duration-500 ease-out hover:shadow-2xl"
            />
          </div>
          <h3 className="text-sm font-medium">
            <span className="text-lg font-semibold">Name:</span> {item.name}
          </h3>
          <p className="">
            <span className="text-lg font-semibold">Price:</span>{" "}
            {item.price.toFixed(2)} €
          </p>
          <p className="text-sm font-medium mb-4">
            <span className="text-lg font-semibold">Beschreibung:</span>{" "}
            {item.description}
          </p>
          <button
            className="mt-auto w-full py-2 bg-slate-800 text-white rounded  cursor-pointer shadow hover:bg-blue-600 ctive:scale-95 transition"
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
