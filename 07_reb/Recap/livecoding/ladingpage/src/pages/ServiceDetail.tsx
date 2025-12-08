import React from "react";
import { products } from "../data/products";
import { useParams } from "react-router-dom";

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();

  const product = products.find((item) => item.id === id);

  if (!product) {
    <div>Product gibt es nicht</div>;

    // später mit dem Buuton
  }

  return (
    <div className="max-w-6xl max-auto px-6 py-4 rounded">
      <div>
        <div>
          <img src={product?.image} alt={product?.name} />
        </div>
      </div>
      d
    </div>
  );
};

export default ServiceDetail;
