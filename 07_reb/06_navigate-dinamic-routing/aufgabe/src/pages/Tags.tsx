import { useState } from "react";
import data from "../data/data.json";
import type { Tag } from "../types.d";
import { NavLink } from "react-router-dom";

const localtags = data.tags;

const Tags = () => {
  const [tags, setTags] = useState<Tag[]>(localtags);

  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <ul>
        {tags.map((t) => (
          <li key={t.id} className="mb-2 p-4  font-semibold text-lg">
            <NavLink
              to={`/tags/${t.id}`}
              className="bg-red-100  mb-2 p-2 w-full text-violet-500"
            >
              Post: {t.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Tags;
