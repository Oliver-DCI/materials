import React, { useState } from "react";
import { NavLink, useParams } from "react-router-dom"; // Für die Navigation
import data from "../data/data.json"; // Das sind meine importierte Daten
import type { Post, Tag, User } from "../types.d";  // 

const localPost: Post[] = data.posts;
const localUser: User[] = data.users;
const localTag: Tag[] = data.tags;

const PostDetails = () => {
  const { id } = useParams<{ id: string }>();

  const numericId = parseInt(id || "0", 10);
  
  const post = localPost.find((p) => p.id === numericId);
  const author = localUser.find((a) => a.id === post?.userId);
  const tags = localTag.filter((t) => post?.tagIds.includes(t.id));

  if (!id || !post) {
    return (
      <div className="tex-red-200 text-2xl font-bold bg-yellow-600">
        <p className="text-red-500">Fehler</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col p-4">
      <h2 className="text-xl font-bold">{post?.title}</h2>
      <div>
        <p>
          By:
          <NavLink
            to={`/users/${author?.id}`}
            className="bg-red-100 text-violet-400 p-1"
          >
            {author?.name}
          </NavLink>
        </p>
      </div>
      <div className="p-4">
        <p className=" text-gray-600">{post.content}</p>
      </div>
      <div className="flex gap-4">
        Tags:{" "}
        {tags.map((item) => (
          <div>
            <NavLink
              key={item.id}
              to={`/tags/${item.id}`}
              className="text-violet-400 bg-red-100 p-1"
            >
              {item.name}
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostDetails;
