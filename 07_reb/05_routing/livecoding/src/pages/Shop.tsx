import React from "react";

const Shop = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <h2 className="text-2xl font-bold text-center">My Shop</h2>
      <div className="p-4">
        <ul className="flex flex-col items-center justify-center">
          <li>Obst</li>
          <li>Gemüse</li>
          <li>Getränke</li>
          <li>Lebensmittel</li>
        </ul>
      </div>
    </div>
  );
};

export default Shop;
