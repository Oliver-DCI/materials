import fs from "fs";
import path from "path";

// ## Beim Dateisystem-I/O in Bun/Node.js notwendig, um den absoluten Pfad zu erreichen
// ## Realativ zum Current Working Directory (CWD)
const CURRENT_DIR = import.meta.dir;

// ## Relativer Path für den Datenzugriff
const USERS_PATH = path.join(CURRENT_DIR, "..", "db", "users.json");

export interface User {
  id: string;
  password: string;
  email: string;
  username: string;
}

// ## Diese Funktion lädt die Daten products.json aus dem Ordner  db
export function loadUsers(): User[] {
  try {
    const stringData = fs.readFileSync(USERS_PATH, "utf-8");

    const data = JSON.parse(stringData);

    if (!Array.isArray(data)) {
      console.error("Geladene Daten sind kein Array. Start mit leerem Array.");
      return [];
    }

    const safeUsers = data.filter(
      (item: any) => item && typeof item.id === "string"
    );

    // 3. Typ-Assertion anwenden
    // TypeScript muss hier vertrauen, dass alle gefilterten Elemente nun valide sind.
    return safeUsers as User[];
  } catch (error: any) {
    console.error(`Fehler beim Laden der Produkte: ${error.message}`);
    throw error;
  }
}

// ## Diese Funktion speichert  neues  Produkt in die Datei products.json, im dem Ordner "db"
export function saveUsers(users: User[]): void {
  try {
    fs.mkdirSync(path.dirname(USERS_PATH), { recursive: true });

    fs.writeFileSync(USERS_PATH, JSON.stringify(users, null, 2), "utf-8");

    // ## Bestätigung bei einer neuen erfolreichen Produckterstellung
    console.log("a new user was  saved");
  } catch (error: any) {
    console.error(`Error by saving  ${error.message}`);
    throw error;
  }
}
