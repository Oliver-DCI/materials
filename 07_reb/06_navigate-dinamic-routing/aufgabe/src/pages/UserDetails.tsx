import React from "react";
import { useParams, NavLink } from "react-router-dom";
import type { Post, Tag, User } from "../types.d";
import data from "../data/data.json";

const localPost: Post[] = data.posts;
const localUser: User[] = data.users;
const localTags: Tag[] = data.tags;

const UserDetails = () => {
  const { id } = useParams<{ id: string }>();

  const numericId = parseInt(id || "0", 10);
  const user = localUser.find((u) => u.id === numericId);
  const userPosts = localPost.filter((p) => p.userId === user?.id);

  //const author = localUser.find((a) => a.id === post?.userId);
  const tags = localTags.filter((t) => user?.tagIds.includes(t.id));

  if (!id || !user) {
    return (
      <div className="tex-red-200 text-2xl font-bold bg-yellow-600">error</div>
    );
  }

  return (
    <div className=" bg-gray-100 min-h-screen">
      <article className="p-10 flex  flex-col ">
        <div className="">
          <img src={user?.avatar} alt={user.name} className="h-50 mb-10" />
        </div>
        <h2 className="text-3xl font-bold mb-4">
          {user?.name} - {user?.role}
        </h2>
        <p className="text-gray-600 text-lg">{user.bio}</p>
        <p className="text-gray-600 text-lg">
          {user.location} {user.joinDate}
        </p>
        {/* Hier wird die Tags aufgelistet  React, Jvascript, Frontend*/}
        <ul>
          {tags.map((item) => (
            <li className="p-1">
              <NavLink
                to={`/tags/${item.id}`}
                className="bg-red-100 text-violet-400 p-1"
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
        <h2 className="text-lg font-semibold">Posts tagged with {user.name}</h2>
        <ul>
          {/* Hier wird die Post aufgelistet */}
          {userPosts.map((item) => (
            <li key={item.id} className="p-1">
              <NavLink
                to={`/posts/${item.id}`}
                className=" text-violet-400 no-underline bg-red-100 p-1"
              >
                {item.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
};

export default UserDetails;
