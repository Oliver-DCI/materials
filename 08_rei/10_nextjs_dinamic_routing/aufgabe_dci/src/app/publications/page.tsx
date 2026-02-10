import React from "react";
import Link from "next/link";

export const publications = [
  { id: "1", name: " Publication 1 ", authors: ["Jana", "Tobby"] },
  { id: "2", name: " Publication 2 ", authors: ["Jana2", "Tobby2"] },
  { id: "3", name: " Publication 3 ", authors: ["Jana3", "Tobby3"] },
  { id: "4", name: " Publication 4 ", authors: ["Jana4", "Tobby4"] },
];
export default function PublicationPage() {
  return (
    <div className="flex flex-col justify-center">
      <h2>Publications</h2>
      <div>
        <ul>
          {publications.map((item) => (
            <li key={item.id}>
              <Link href={`publications/${item.id}`}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
