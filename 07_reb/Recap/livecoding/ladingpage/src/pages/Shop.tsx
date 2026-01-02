//import React from "react";
import { products } from "../data/products";
import { Link } from "react-router-dom";

const Shop = () => {
  return (
    <div className="max-w-6xl max-auto px-6 py-10 ">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold">Orchideen Shop</h1>
        <p className="text-gray-600 mt-2">
          Handverlesene Orchideen — entdecke unsere Auswahl.
        </p>
      </header>
      <section
        id="shop"
        className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 "
      >
        {products.map((item) => (
          <article
            key={item.id}
            className="shadow-xl rounded-xl bg-gray-50 p-2"
          >
            <Link to={`/shop/${item.id}`} className="">
              <div className="h-80 w-full">
                <img
                  src={item.image}
                  alt={item.name}
                  className="object-cover h-full w-full transform hover:scale-100
                transition: duration"
                />
              </div>
              <div className="flex justify-between mt-4">
                <h2 className="text-sm font-medium">{item.name}</h2>
                <span className="text-red-600">{item.price}</span>
              </div>
              <div className="mb-2">
                <Link to={`/shop/${item.id}`} className="pointer">
                  Details
                </Link>
              </div>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Shop;
