import express from "express";
import type { Response, Request, NextFunction } from "express";
import { loadUsers, saveUsers, type User } from "./fs/read-write";
import { v4 as uuiv4 } from "uuid";
import { loggerMiddleware } from "./middleware/logger.ts";
import { validateData } from "./middleware/validateData.ts";

//let users: User[] = loadUsers();
const app = express();
const port: number = 3001;

// ## Hier kommen unsere Middlewares
app.use(express.json());
app.use(loggerMiddleware);

// ==================================
// GET/ Hauptseite
//================================
app.get("/", (req: Request, res: Response) => {
  let users: User[] = loadUsers();

  return res.status(200).json({ greets: " Hallo Welt !" });
});

// ==================================
// GET ALL Users
//================================

app.get("/api/users", (req: Request, res: Response) => {
  let users: User[] = loadUsers();

  return res.status(200).json(users);
});

//==========================================
// ### Create: Post/ Register
// ## Wir erstellen einen neuen Benutzer
//=========================================
app.post("/api/users/register", validateData, (req: Request, res: Response) => {
  let users: User[] = loadUsers();

  const { username, password, email } = req.body;
  // ## 1. jetzt bekommen wir aus dem Middleware, die validierte Daten
  // ## 2. Jetzt erstellen wir unser neues Objekt

  // ## Ich hole mir die User mit der Email, die ich im Body bekommen habe
  const user = users.find((user) => user.email === email);
  //console.log(user); // { id:, username, email}

  if (user?.email === email) {
    return res
      .status(400)
      .json({ message: "Diese Email ist bereits vorhanden !" });
  }
  // ## Wir erstellen hier einen neuen Benutzer
  const newUser: User = {
    id: uuiv4(),
    username: username,
    password: password,
    email: email,
  };
  // ## 3. pushen und speichern
  users.push(newUser);
  saveUsers(users);

  return res
    .status(201)
    .json({ message: "Ein neuer User wurde erstellt", newUser });
});

// =======================================================
// ### Post : login
app.post("/api/users/login", (req: Request, res: Response) => {
  // ## 1. Felder aus dem Body holen
  const { password, email } = req.body;

  // ## Hier prüfen wir , ob die Eamil und Password im Body vom User mitgegeben wurde
  if (!password || !email) {
    return res
      .status(400)
      .json({ message: "Email und Password sind erforderlich" });
  }
  // ## Hier holen wir uns die akt. Daten
  let users: User[] = loadUsers();

  // ##2. Wir möchten unseren Benutzer anhand seiner Email in der DB finden
  const foundUser: User | undefined = users.find(
    (user) => user.email === email
  );
  console.log(foundUser);

  // ## Falls der User nicht in der DB existiert, dann gebne wir eine Rückmeldung zurück
  if (!foundUser) {
    return res
      .status(401)
      .json({ message: "Dein Password oder deine Email ist üngültig" });
  }

  // ## Wir veregleichen sowohl Password als auch Email, falls es nicht treu bekommen, dann
  // geben eien Rückmeldung zurück
  if (foundUser.password !== password || foundUser.email !== email) {
    return res
      .status(400)
      .json({ message: "Dein Password oder deine Email ist ungültig" });
  }

  // ## Wir können die Userdaten auch zurückgeben
  const user: User = {
    id: foundUser.id,
    email: foundUser.email,
    username: foundUser.username,
  };
  return res
    .status(200)
    .json({ message: `Hallo, ${foundUser.username}, Du bist eingelogt`, user });
});
// ## Server Starten
app.listen(port, () => {
  console.log(`Im runnin in port http://localhost:${port}`);
});
