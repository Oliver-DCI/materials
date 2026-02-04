import { Post } from "../types/post";

const BASE_URL: string = "https://jsonplaceholder.typicode.com/posts";
// ### Posts
export const getPost = async (): Promise<Post[]> => {
  await new Promise((r) => setTimeout(r, 1500));

  const res = await fetch(`${BASE_URL}`, { cache: "no-store" });

  if (!res.ok) throw new Error("Fehler beim Laden");

  return res.json();
};

