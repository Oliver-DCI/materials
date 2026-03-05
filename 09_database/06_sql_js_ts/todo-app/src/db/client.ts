// Das ist der Next.js-Standard für DB-Connections.
import postgres from "postgres";
//const url = process.env.DATABASE_URL;

//console.log("######", url);

const globalForDb = globalThis as unknown as {
  sql: ReturnType<typeof postgres> | undefined;
};

export const sql = globalForDb.sql ?? postgres(process.env.DATABASE_URL!);

if (process.env.NODE_ENV !== "production") {
  globalForDb.sql = sql;
}
