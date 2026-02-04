import { Comment } from "../types/comment";

const BASE_URL: string = "https://jsonplaceholder.typicode.com/comments";
// ### Comments

export const getComments = async (): Promise<Comment[]> => {
  //await new Promise((r) => setTimeout(r, 1500));

  // ### Daten bei jedem Neuladen frisch holt.
  // ### { cache: "no-store" }
  const res = await fetch(`${BASE_URL}`, { cache: "no-store" });

  if (!res.ok) throw new Error("Fehler beim Laden der API-Comments");

  return res.json();
};
