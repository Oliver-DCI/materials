import React, { useState } from "react";
import type { User } from "../types.d";
import { NavLink } from "react-router-dom";

import data from "../data/data.json";
const localUsers: User[] = data.users;

const Users = () => {
  const [users, setUses] = useState<User[]>(localUsers);

  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <h2 className="text-2xl font-bold pb-2">Users: </h2>
      <ul className="flex flex-col ">
        {users.map((item) => (
          <li key={item.id} className="mb-10 font-semibold text-lg">
            <NavLink
              to={`/users/${item.id}`}
              className="bg-red-100  mb-2 p-2 w-full text-violet-500"
            >
              {" "}
              User: {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
