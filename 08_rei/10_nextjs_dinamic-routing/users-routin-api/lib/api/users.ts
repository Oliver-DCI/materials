import { UserType } from "@/lib/types/user";

const BASE_URL: string = "https://jsonplaceholder.typicode.com/users";

export async function getUsers(): Promise<UserType[]> {
  const res = await fetch(BASE_URL, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Fehler beim Lade des APIs-Users");

  return res.json();
}
