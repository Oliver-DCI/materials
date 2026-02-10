import React from "react";
import { publications } from "../page";
import Link from "next/link";

type IdParams = {
  params: Promise<{ id: string }>;
};

export default async function PublicationDetail({ params }: IdParams) {
  const { id } = await params;

  const currentPublication = publications.find((item) => item.id === id);
  return (
    <div>
      <div>
        <div>
          <Link href={`/publications`}>Publication</Link>
        </div>
        <p>Author</p>
        <ul>
          {currentPublication?.authors.map((item, index) => (
            <li key={index}>
              {/* <Link href={}>{item}</Link> */}
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
