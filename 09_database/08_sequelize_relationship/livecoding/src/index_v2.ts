//## Main

import { where } from "sequelize";
import { sequelize } from "./db/sequelize";
import Todo from "./models/Todo";
import User from "./models/User";

// ## testen
async function main() {}
try {
  // ## 1. Verbindung erstellen
  // ## Verbindung zur DB
  await sequelize.authenticate();
  console.log("Verbindung zur Datenbank erfolgreich ✅");

  // ### 2. Tabellen synchronisieren
  // { force: true } löscht die Tabelle und erstellt sie neu (ideal zum Testen)
  // { alter: true } aktualisiert die Tabelle, ohne Daten zu löschen
  await sequelize.sync({ force: true });
  console.log("Tabellen wurden erfolgreich synchronisiert ✅");

  //=======================================
  // ## Objekt erstellen
  //======================================

  // ## create single todo
  // INSERT INTO todos (title, done) VALUES ('Sequelize lernen');
  const todo1 = await Todo.create({ title: "sequelize lernen" });
  console.log("todo:", todo1.toJSON());
  const todo2 = await Todo.create({ title: "David treffen um 15:00 Uhr" });
  console.log("todo:", todo2.toJSON());

  // ## todos anzeigen lassen
  const allTodos = await Todo.findAll();
  allTodos.forEach((t) => {
    console.log(t.id, "--", t.title);
  });

  // ## create single User
  // INSERT INTO users (username, email) VALUES ('Julian','julian@test.de');
  const user1 = await User.create({
    username: "Julian",
    email: "julian@test.de",
  });
  console.log("\nuser:", user1.toJSON());

  // ### create many users wit bulkCreate
  await User.bulkCreate([
    {
      username: "Julian2",
      email: "julian2@test.de",
    },
    {
      username: "Tobby2",
      email: "tobby2@test.de",
    },
  ]);
  // ##
  // SELECT * FROM users;
  const allUsers = await User.findAll();

  allUsers.forEach((u) => {
    console.log(` ID: ${u.id} Name: ${u.username} - Email: ${u.email}`);
  });
} catch (error: any) {
  console.log("fehler", error);
} finally {
  //## Datenbank schließen
  await sequelize.close();
}
main();
