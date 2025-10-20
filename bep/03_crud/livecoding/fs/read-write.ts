import fs from "fs";
import path from "path";

// ## Beim Dateisystem-I/O in Bun/Node.js notwendig, um den absoluten Pfad zu erreichen
// ## Realativ zum Current Working Directory (CWD)
const CURRENT_DIR = import.meta.dir;

// ## Relativer Path für den Datenzugriff
const TODOS_PATH = path.join(CURRENT_DIR, "..", "db", "todos.json");

export interface Todo {
  id: string;
  title: string;
  description: string;
}

// ## Diese Funktion lädt die Daten products.json aus dem Ordner  db
export function loadTodo(): Todo[] {
  try {
    const stringData = fs.readFileSync(TODOS_PATH, "utf-8");

    const data = JSON.parse(stringData);

    if (!Array.isArray(data)) {
      console.error("Geladene Daten sind kein Array. Start mit leerem Array.");
      return [];
    }

    const safeTodos = data.filter(
      (item: any) => item && typeof item.id === "string"
    );

    // 3. Typ-Assertion anwenden
    // TypeScript muss hier vertrauen, dass alle gefilterten Elemente nun valide sind.
    return safeTodos as Todo[];
  } catch (error: any) {
    console.error(`Fehler beim Laden der Produkte: ${error.message}`);
    throw error;
  }
}

// ## Diese Funktion speichert  neues  Produkt in die Datei products.json, im dem Ordner "db"
export function saveTodo(todo: Todo[]): void {
  try {
    fs.mkdirSync(path.dirname(TODOS_PATH), { recursive: true });

    fs.writeFileSync(TODOS_PATH, JSON.stringify(todo, null, 2), "utf-8");

    // ## Bestätigung bei einer neuen erfolreichen Produckterstellung
    console.log("a new Todo was  saved");
  } catch (error: any) {
    console.error(`Error by saving  ${error.message}`);
    throw error;
  }
}
