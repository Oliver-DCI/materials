//import React from "react";

type ListProps = {
  names: string[];
};
const List = ({ names }: ListProps) => {
  return (
    <div className="bg-gray-300 p-10">
      <ul>
        {names.map((item, index) => (
          <li key={index} className="text-lg font-semibold text-white">
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default List;
