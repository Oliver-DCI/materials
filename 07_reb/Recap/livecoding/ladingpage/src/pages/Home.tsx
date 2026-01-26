//import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="max-w-6xl mx-auto p-10">
      <div className="min-h-[60vh] md:min-h-[70vh] flex items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-serif font-extrabold leading-tight text-rose-900">
            Bring Wärme ins Zuhause — mit Orchideen
          </h1>
          <p className="mt-4 text-gray-700 max-w-xl">
            Handverlesene Orchideen, Pflegeberatung und nachhaltige Verpackung.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              to="/shop"
              className="px-6 py-3 bg-rose-700 text-white rounded-full"
            >
              Zum Shop
            </Link>
            <Link to="/service" className="px-6 py-3 border rounded-full">
              Beratung buchen
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
