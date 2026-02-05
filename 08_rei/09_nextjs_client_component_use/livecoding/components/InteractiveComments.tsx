"use client";
import React, { use, useState } from "react";
import { Comment } from "@/lib /types/comment";
// 1. ### Props
type InteractiveCommentsProps = {
  comments: Promise<Comment[]>;
};

export default function InteraktiveComments({
  comments,
}: InteractiveCommentsProps) {
  // 2. ### an dem Hook `use` übergegebn, was wir als Prosp vom app/page.tsx bekommen haben.
  const allComments: Comment[] = use(comments);
  // ## logen, um die Daten zu prüfen
  //console.log(allComments[0]);

  // 3. ### Sobald ein Hook verwenden, müssen wir als server-Client "anmelden";
  const [search, setSearch] = useState("");

  const filteredAllComments = allComments.filter(
    (item) =>
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.body.toLowerCase().includes(search.toLowerCase()),
  );

  // ### search.toLowerCase(),die kommt aus dem Inputfeld
  // ### item.body.toLowerCase(): Das ist der Text bzw Daten aus dem API
  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Posts filtern..."
        className="w-full p-3 rounded-lg border border-slate-700 bg-slate-900 text-white focus:ring-2 focus:ring-blue-500 outline-none"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid gap-4">
        {filteredAllComments.slice(0, 12).map((comment) => (
          <div
            key={comment.id}
            className="p-4 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
          >
            <h2 className="font-bold text-lg capitalize">{comment.name}</h2>
            <div>
              <p className="text-gray-600 my-2">{comment.body}</p>
              <p className="tex-sm text-slate-400">
                {" "}
                <span className="tex-sm text-lg font-bold">Email: </span>
                {comment.email}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
