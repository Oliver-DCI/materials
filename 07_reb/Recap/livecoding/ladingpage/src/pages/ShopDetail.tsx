//import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";

const ShopDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-semibold mb-4">Produkt nicht gefunden</h2>
        <p className="text-gray-600 mb-6">
          Das gewünschte Produkt existiert nicht oder wurde entfernt.
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="px-4 py-2 bg-rose-700 text-white rounded"
        >
          Zurück zum Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 rounded-xl ">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-lg shadow-lg object-cover max-h-[500px]"
          />
        </div>

        <div>
          <h1 className="text-3xl font-semibold mb-2">{product?.name}</h1>
          <div className="text-rose-700 font-bold text-xl mb-4">
            {product?.price}
          </div>

          <div className="mb-4">
            <h3 className="font-medium">Eigenschaften</h3>
            <ul className="mt-2 text-gray-700 list-disc list-inside">
              <li>
                <span className="text-sm font-medium">Art:</span>{" "}
                {product.attributes.species}
              </li>
              <li>
                <span className="text-sm font-medium">Farbe:</span>{" "}
                {product.attributes.color}
              </li>
              <li>
                <span className="text-sm font-medium">Topfgröße:</span>{" "}
                {product.attributes.potSize}
              </li>
              <li>
                <span className="text-sm font-medium">Pflegelevel:</span>{" "}
                {product.attributes.careLevel}
              </li>
            </ul>
          </div>

          <div className="flex gap-3">
            <button className="px-4 py-2 bg-rose-700 text-white rounded">
              In den Warenkorb
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 border rounded"
            >
              Zurück
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopDetail;
