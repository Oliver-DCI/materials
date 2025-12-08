import React, { useState } from "react";
import data from "../data/data.json"; // Meine Daten
import { NavLink } from "react-router-dom"; // wir brauchen sie für die Navigation
import type { Post } from "../types.d"; //

const localPost: Post[] = data.posts;

const Posts = () => {
  const [posts, setPosts] = useState<Post[]>(localPost);

  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <ul>
        {/*  */}
        {posts.map((p) => (
          <li key={p.id} className=" mb-2 p-4 font-semibold text-lg">
            <NavLink
              to={`/posts/${p.id}`}
              className="bg-red-100   p-2 w-full text-violet-500"
            >
              Post: {p.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Posts;
