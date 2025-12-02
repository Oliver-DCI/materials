import React from "react";
import img from "../assets/hund.png";
const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold text-center">Home</h2>
      <div className="flex items-center justify-center pt-5">
        <img src={img} alt="Mein Hund" className="rounded-full border " />
      </div>
    </div>
  );
};

export default Home;
