import { sql } from "./client";

// Das ist unsere Todo-Tabelle
// mit den Spalten: id title, done, created_at
export async function createTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS todo (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      done BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `;
}
