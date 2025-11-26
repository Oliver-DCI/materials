//import React from "react";
import ShowInput from "./components/ShowInput";
import Counter from "./components/Counter";
import Welcome from "./components/Welcome";

const App = () => {
  return (
    <div className="bg-gray-50 p-10 min-h-screen">
      <h1 className="text-4xl font-bold text-center">Hallo React !</h1>
      <ShowInput />
      <Counter />
      {/* Props */}
      <Welcome username="Jan Köhler" />
      <Welcome username="Max Musterman" />
      <Welcome username="Theodor Schulz" />

      {/* #### */}
    </div>
  );
};

export default App;
