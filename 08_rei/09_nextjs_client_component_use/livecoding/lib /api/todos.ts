export const BASE_URL_TODO: string =
  "https://jsonplaceholder.typicode.com/todos";
import { Todo } from "../types/todo";

export const getTodos = async (): Promise<Todo[]> => {
  await new Promise((r) => setTimeout(r, 1500));
  const res = await fetch(`${BASE_URL_TODO}`, { cache: "no-store" });

  if (!res.ok) throw new Error("Fehler beim Laden");

  return res.json();
};
