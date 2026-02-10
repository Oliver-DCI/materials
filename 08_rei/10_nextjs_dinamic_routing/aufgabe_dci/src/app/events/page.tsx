import React from "react";
import Link from "next/link";

/* const list = [
  {link: "Event 1 ", href: ""}
] */
export default function PublicationPage() {
  return (
    <div className="flex justify-center mt-10">
      <ul className="space-y-4">
        <li>
          <Link href="events/1">Event 1</Link>
        </li>
        <li>
          <Link href="events/2">Event 2</Link>
        </li>
        <li>
          <Link href="events/3">Event 3</Link>
        </li>
        <li>
          <Link href="events/4">Event 4</Link>
        </li>
      </ul>
    </div>
  );
}
