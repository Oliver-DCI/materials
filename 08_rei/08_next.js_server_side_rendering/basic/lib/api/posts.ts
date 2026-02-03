//## API POST
const BASE_URL: string = "https://jsonplaceholder.typicode.com/posts";
import { Post } from "../types/post";

// ## Funktion implemenetieren

export const getPostData = async (): Promise<Post[]> => {
  await new Promise((err) => setTimeout(err, 1500));

  const res = await fetch(BASE_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Fehler beim Laden der API-Post");
  /* const data = await res.json();
    return data; */
  return res.json();
};
