//import React from "react";
import { products } from "../data/products";
import { Link } from "react-router-dom";

const Shop = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 min-h-screen">
      <header className="mb-12px-4  text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">
          Orchideen <span className="text-emerald-600">Shop</span>
        </h1>
        <p className="text-gray-600 mt-2">
          Handverlesene Orchideen — entdecke unsere Auswahl.
        </p>
      </header>
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item) => (
            <article
              key={item.id}
              className="shadow-xl rounded-xl bg-gray-50 p-4"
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
                <div className="flex justify-between items-baseline mt-4 group">
                  <h2 className="text-sm font-medium">{item.name}</h2>
                  <div className="bg-red-50 px-2.5 py-1 rounded-lg border border-red-100">
                    <span className="text-lg font-bold text-red-600 shrink-0">
                      {item.price}
                    </span>
                  </div>
                </div>
                <div className="mb-2 flex justify-center text-sm font-semibold text-pink-300 ">
                  <Link
                    to={`/shop/${item.id}`}
                    className="pointer underline capitalize"
                  >
                    Details
                  </Link>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Shop;
