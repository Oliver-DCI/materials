import { users } from "@/lib/db/users";
import { notFound } from "next/navigation";
import React from "react";
import Link from "next/link";

// ### 1. Params tipisieren
type IdParamsUser = {
  params: Promise<{ id: string }>;
};
export default async function UserDetail({ params }: IdParamsUser) {
  // ### 2. wir holen uns die Id auds dem URL
  const { id } = await params;

  //### 3. Objekt finden in der DB, mithilfe von der Id, die wir
  // ## aus dem URl eingelesen haben

  const currendUser = users.find((item) => item.id === id);
  console.log("######", currendUser);

  //### 4. notFound()
  if (!currendUser) notFound();

  return (
    <div className=" min-h-screen flex  flex-col gap-8 justify-center items-center">
      <div className="bg-amber-600  text-white px-4 rounded-xl">
        <Link href="/user">zurück</Link>
      </div>
      <h3>
        Name: {currendUser.name} <span>Email : {currendUser.email}</span>
      </h3>
      <ul>
        {currendUser?.hobbies?.map((item, index) => (
          <li key={index}>
            {index + 1}: {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
