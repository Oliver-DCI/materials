//import React from "react";
import ShowInput from "./components/ShowInput";
import Counter from "./components/Counter";
import Welcome from "./components/Welcome";
import List from "./components/List";
import UserInfo from "./components/UserInfo";

export type User = {
  firstname: string;
  lastname: string;
  age: number;
};
const App = () => {
  const userNames = ["Oli", "David", "Stine"];

  const userData: User = { firstname: "Jan", lastname: "Müller", age: 12 };

  return (
    <div className="bg-gray-50 p-10 min-h-screen">
      <h1 className="text-4xl font-bold text-center">Hallo React !</h1>
      <ShowInput />
      <Counter />
      {/* Props */}
      <Welcome username="Jan Köhler" />
      <Welcome username="Max Musterman" />
      <Welcome username="Theodor Schulz" />
      <List names={userNames} />
      {/* #### */}
      <UserInfo user={userData} />
    </div>
  );
};

export default App;
