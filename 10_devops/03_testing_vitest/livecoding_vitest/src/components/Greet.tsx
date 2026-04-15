"use client";
import { useState } from "react";

type GreetProsp = {
  name: string;
};

const Greet = ({ name }: GreetProsp) => {
  const [isLogedIn, setIsLoggedIn] = useState(false);
  if (name) return <h2>Hello {name}</h2>;

  if (isLogedIn) return <h2>Welcome!</h2>;

  return (
    <div>
      <h1>Home</h1>
      <button
        className="bg-yellow-700/50 px-3 py-2 rounded-xl "
        onClick={() => setIsLoggedIn(true)}
      >
        Login
      </button>
    </div>
  );
};

export default Greet;
