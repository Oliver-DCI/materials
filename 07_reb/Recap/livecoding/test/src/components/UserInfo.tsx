//import React from "react";
import { type User } from "../App";

type UserInfoProps = {
  user: User;
};

const UserInfo = ({ user }: UserInfoProps) => {
  return (
    <div className="bg-gray-200 p-10">
      <h2 className="text-center text-xl font-semibold"> UserInfo (Object)</h2>
      <p>
        <span className="text-lg font-semibold">Firstname: </span>
        {user.firstname}
      </p>
      <p>
        <span className="text-lg font-semibold">Lastname: </span>
        {user.lastname}
      </p>
      <p>
        <span className="text-lg font-semibold">Age: </span>
        {user.age}
      </p>
    </div>
  );
};

export default UserInfo;
