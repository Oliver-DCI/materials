import React from "react";
import { products } from "../data/products";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const ShopDetail = () => {
  const { id } = useParams<{ id: string }>();

  const product = products.find((item) => item.id === id);

  if (!product) {
    <div>Product gibt es nicht</div>;

    // später mit dem Buuton
  }

  return (
    <div className="max-w-6xl max-auto px-6 py-4 rounded">
      <div className="flex  flex-row">
        <div className="">
          <img
            src={product?.image}
            alt={product?.name}
            className="object-cover max-h-[400px]"
          />
        </div>
        <div>
          <h2>{product?.name}</h2>
          <span>{product?.price}</span>
        </div>
      </div>
      <div>
        <ul>
          <li>{product?.attributes.careLevel}</li>
          <li>{product?.attributes.color}</li>
          <li>{product?.attributes.potSize}</li>
          <li>{product?.attributes.species}</li>
        </ul>
      </div>
      <div>
        <button>Kaufen</button>
        <button>zum Shop</button>
      </div>
    </div>
  );
};

export default ShopDetail;
