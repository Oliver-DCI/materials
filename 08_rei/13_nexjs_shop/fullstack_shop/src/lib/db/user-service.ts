import { User } from "../types";

export const users: User[] = [
  {
    id: "u1",
    name: "Jana",
    email: "jana@anton.de",
    password: "1234", // Fake Klartext-Passwort für heute
    roles: "user",
  },
  {
    id: "u2",
    name: "Admin",
    email: "admin@anton.de",
    password: "admin1234",
    roles: "admin",
  },
];

/**
 * Beispiel für die Speicherung (Wenn du Prisma nutzt, ersetzt du das durch db.user)
 * Hier simulieren wir die Datenbank-Logik.
 */
export async function createUser(userData: Omit<User, "id">): Promise<User> {
  try {
    // Falls du eine echte DB wie Prisma/Mongoose nutzt:
    // const user = await prisma.user.create({ data: userData });

    // Simulation eines Datenbank-Erfolgs:
    const newUser: User = {
      ...userData,
      id: crypto.randomUUID(), // Simulierter ID-Generator

      /* 
      roles: userData.roles || "user",
      createdAt: new Date().toISOString(),
 */
    };

    console.log(`Datenbank: Neuer User ${newUser.email} wurde angelegt.`);

    // WICHTIG: Gib das User-Objekt zurück, damit die Action das JWT bauen kann
    return newUser;
  } catch (error) {
    console.error("Datenbankfehler beim Erstellen des Users:", error);
    throw new Error("Konto konnte in der Datenbank nicht erstellt werden.");
  }
}

/**
 * Hilfsfunktion zum Finden eines Users (wird für Login & Register-Check gebraucht)
 */
/*export async function getUserByEmail(email: string) {
  // Hier würdest du normalerweise suchen:
  // return await prisma.user.findUnique({ where: { email } });
  
  // Platzhalter für deine Logik
  return null; 
}*/
export async function getUserByEmail(email: string): Promise<User | null> {
  const user = users.find((u) => u.email === email);
  return user || null;
}
