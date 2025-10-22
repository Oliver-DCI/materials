import express from "express";
import type { Response, Request, NextFunction } from "express";
import { loadUsers, saveUsers, type User } from "./fs/read-write";
import { v4 as uuiv4 } from "uuid";
import { loggerMiddleware } from "./middleware/logger.ts";
import { validateData } from "./middleware/validateData.ts";

//let users: User[] = loadUsers();
const app = express();
const port: number = 3005;

// ## Hier kommen unsere Middlewares
app.use(express.json());
app.use(loggerMiddleware);

app.get("/", (req: Request, res: Response) => {
  let users: User[] = loadUsers();

  return res.status(200).json({ greets: " Hallo Welt !" });
});

app.get("/api/users", (req: Request, res: Response) => {
  let users: User[] = loadUsers();

  return res.status(200).json(users);
});

// ### Create: Post/ Register
app.post("/api/users/register", validateData, (req: Request, res: Response) => {
  let users: User[] = loadUsers();

  const { username, password, email } = req.body;
  // ## 1. jetzt bekommen wir aus dem Middleware, die validierte Daten
  // ## 2. Jetzt erstellen wir unser neues Objekt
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
    .json({ message: " ein neuer User wurde erstellt", newUser });
});

// =======================================================
// ### Post : login
app.post("/api/users/login", (req: Request, res: Response) => {
  // ## 1. Felder aus dem Body holen

  const { password, email } = req.body;

  if (!password || !email) {
    return res
      .status(400)
      .json({ message: "Email und Password sind erforderlich" });
  }
  let users: User[] = loadUsers();

  // ##2. Prüfe, User
  const findUser: User | undefined = users.find(
    (user) => user.password === password
  );
  console.log(findUser);

  if (!findUser) {
    return res
      .status(401)
      .json({ message: "Dein Password oder deine Email ist üngültig" });
  }

  if (findUser.password !== password) {
    return res
      .status(400)
      .json({ message: "Dein Password oder deine Email ist ungültig" });
  }
  return res
    .status(200)
    .json({ message: `Hallo, ${findUser.username}, Du bist eingelogt` });
});
// ## Server Starten
app.listen(port, () => {
  console.log(`Im runnin in port http://localhost.${port}`);
});
