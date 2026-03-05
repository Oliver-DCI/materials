import { sql } from "@/db/client";
import { Todo } from "../types";
import { createTable } from "@/db/schema";
/*
--================================================ 
Hier kommt  alle SQL-Logik für die App

- Kein React.
- Kein Next.js.
*/
// Get allTodos...
export async function getTodos(): Promise<Todo[]> {
  /* return sql<Todo[]>`
     SELECT * FROM todo ORDER BY id DESC`; */
  // Davids Solver
  const result = sql<Todo[]>`
     SELECT * FROM todo ORDER BY id DESC`;
  return result;
}

export async function createTodoDB(title: string) {
  //await createTable(); //

  await sql.begin(async (tx: any) => {
    await tx`
      INSERT INTO todo (title)
      VALUES (${title})
    `;
  });
}
//console.log(`INSERT INTO todo (title) VALUES(${title})`)

export async function toggleTodoDB(id: number) {
  await sql`
   UPDATE todo SET done = NOT done WHERE id = ${id} 
   `;
}

// ``:= Dies sind literal Strings
export async function deleteTodoDB(id: number) {
  await sql`
    DELETE FROM todo 
    WHERE id = ${id}
   `;
}
