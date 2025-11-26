//import React from "react";

type WelcomeProps = {
  username: string;
};

const Welcome = ({ username }: WelcomeProps) => {
  return (
    <div className="bg-gray-400  text-white space-y-3 flex ">
      <p className="text-lg p-2 font-bold">username: {username}</p>
    </div>
  );
};

export default Welcome;
