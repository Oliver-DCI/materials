import type { User } from "../types/user.ts";
// src/services/db.ts
import * as fs from "fs";
import * as path from "path";

const PROJECT_ROOT = path.join(import.meta.dir, "..", ".."); // Navigiert zu .../livecoding

const DB_DIR_PATH = path.join(PROJECT_ROOT, "db"); // Zielordner: .../livecoding/db
const DB_FILE_PATH = path.join(DB_DIR_PATH, "users.json"); // Zieldatei: .../livecoding/db/todos.json

// ### Laden Sie Daten aus Datei
export function loadUsers(): User[] {
  try {
    // ## Prüfen, ob die Datei überhaupt existiert
    if (!fs.existsSync(DB_FILE_PATH)) {
      console.log("[DB] users.json nicht gefunden. Erstelle leeres Array.");
      return [];
    }

    const data = fs.readFileSync(DB_FILE_PATH, "utf-8");

    // ## Prüfen auf leere Datei
    if (!data.trim()) {
      return [];
    }

    return JSON.parse(data) as User[];
  } catch (e) {
    // ## Fangfehler ab und vermeide Server-Crash
    console.error("DB-Fehler Konnte Users nicht laden oder parsen:", e);
    // Gibt ein leeres Array zurück, damit der Server weiterläuft.
    return [];
  }
}

// Speichere Daten in Datei
export function saveUsers(data: User[]): void {
  try {
    if (!fs.existsSync(DB_DIR_PATH)) {
      // ## 'recursive: true' stellt sicher, dass alle notwendigen Unterordner erstellt werden.
      fs.mkdirSync(DB_DIR_PATH, { recursive: true });
      console.log(`[DB] Ordner ${DB_DIR_PATH} erstellt.`);
    }

    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
    console.log(`[DB] ${data.length} users erfolgreich gespeichert.`);
  } catch (e) {
    console.error("[DB FEHLER] Konnte Todos nicht speichern", e);
  }
}

//----------------------------
// ####### Daten einlesen
//---------------------------
export const readAllUsers = (): Promise<User[]> => {
  return new Promise((resolve, reject) => {
    try {
      const data = loadUsers(); // Ruft die synchrone Ladelogik auf
      setTimeout(() => {
        resolve(data);
      }, 50); // 50ms Verzögerung zur Simulation
    } catch (error) {
      reject(error);
    }
  });
};

//----------------------------
// ####### Daten absichern bzw. speichern
//---------------------------
export const writeAllUsers = (data: User[]): Promise<void> => {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        // Aufruf der bestehenden synchronen Speichern-Logik
        saveUsers(data);
        resolve();
      }, 50);
    } catch (error) {
      reject(error);
    }
  });
};
