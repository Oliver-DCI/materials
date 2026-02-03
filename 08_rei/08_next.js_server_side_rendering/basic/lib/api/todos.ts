//## API POST
const BASE_URL: string = "https://jsonplaceholder.typicode.com/todos";
import { Todo } from "@/lib/types/todo";

export const getTodosData = async (): Promise<Todo[]> => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Fehler beim Laden der API-Todos!!!");
  return res.json();
};
