import React from "react";

const Shop = () => {
  return (
    <div className="min-h-screen bg-gray-100 pt-10">
      <h2 className="text-2xl font-bold text-center">My Shop</h2>
      <div className="p-4">
        <ul className="flex flex-col pl-20 justify-center space-y-4">
          <li className="text-sm font-bold">Obst</li>
          <li>Gemüse</li>
          <li>Getränke</li>
          <li>Lebensmittel</li>
        </ul>
      </div>
    </div>
  );
};

export default Shop;
