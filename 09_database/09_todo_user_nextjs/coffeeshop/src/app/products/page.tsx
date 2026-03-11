// ## 1. Methode getProduct() abrufen

import { getAllProducts } from "@/serviceDb/getProducts";
import { link } from "fs";
// ## products mappen
const ProductPage = async () => {
  // ## 1. wir rufen die Funtion, um uns dei Produckten aus der DB zu holen.
  const products = await getAllProducts();
  console.log("product", products);

  return (
    <div className="flex justify-center pt-20 flex-col items-center">
      <h2 className="text-2xl font-bold">Menu</h2>
      <p>wie haben : {products.length} Produkte</p>
      <ul className="flex flex-col pt-10">
        {products.map((p, index) => (
          <li key={p.id}>
            <span>{index + 1} : </span>
            <span>{p.name}</span> <span>{p.price} </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductPage;
