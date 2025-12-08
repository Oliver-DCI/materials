import React from "react";
import data from "../data/data.json";
import { NavLink, useParams } from "react-router-dom";
import type { Post, Tag, User } from "../types.d";

const localTags: Tag[] = data.tags;
const localPosts: Post[] = data.posts;
const localUsers: User[] = data.users;

const TagDetails = () => {
  const { id } = useParams<{ id: string }>();

  const numericId = parseInt(id || "0", 10);
  const tag = localTags.find((t) => t.id === numericId);

  //  const tagsPost = localPosts.filter((p) => p.tagIds.includes(tag?.id));
  //const author = localUser.find((a) => a.id === post?.userId);
  // 1. Definiere die ID sicher. Wenn 'tag' nicht existiert, ist tagId undefined.
  const tagId = tag?.id;

  let tagsPosts: Post[];
  // 2. Prüfe zuerst, ob tagId existiert, bevor du filterst.
  if (tagId === undefined) {
    tagsPosts = []; // Oder handle den Fehler, z.B. return;
  } else {
    // Wenn tagId existiert (also eine number ist), wird es ohne Fehler zugewiesen.
    tagsPosts = localPosts.filter((p) => p.tagIds.includes(tagId));
  }
  if (!id || !tag) {
    return (
      <div className="tex-red-200 text-2xl font-bold bg-yellow-600">
        <p className="text-red-500">Fehler</p>
      </div>
    );
  }

  const users = localUsers.filter((user) => user.tagIds.includes(tag.id));

  return (
    <div className="flex flex-col p-4">
      <h2 className="text-3xl font-bold"># {tag?.name}</h2>
      <h2 className="text-xl font-semibold">Users tagged with {tag.name}</h2>
      {users.map((user) => (
        <li key={user.id} className="flex flex-row gap-2 p-2  ">
          <NavLink
            to={`/users/${user.id}`}
            className=" bg-red-100 text-violet-400  "
          >
            {user.name}
          </NavLink>
        </li>
      ))}

      <div className="pt-4">
        <h2 className="text-xl font-semibold">Posts tagged with {tag.name}</h2>

        {tagsPosts.map((post) => {
          const author = data.users.find((u) => u.id === post.userId);
          return (
            <div key={post.id} className="p-1 flex ">
              <NavLink
                to={`/posts/${post.id}`}
                className="text-violet-400 bg-red-100 p-2 "
              >
                {post.title}
              </NavLink>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default TagDetails;
