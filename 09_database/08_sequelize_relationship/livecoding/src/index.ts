//## Main

import { where } from "sequelize";
import { sequelize } from "./db/sequelize";
//import Todo from "./models/Todo"; !!!!!
//import User from "./models/User"; !!!!
import { Todo, User } from "./models/index";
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

  // ## create single User
  // INSERT INTO users (username, email) VALUES ('Julian','julian@test.de');
  const user = await User.create({
    username: "Julian",
    email: "julian@test.de",
  });
  console.log("\nuser:", user.toJSON());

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

  /* allUsers.forEach((u) => {
      console.log(` ID: ${u.id} Name: ${u.username} - Email: ${u.email}`);
   }); */
  //##### User => Todo
  const test1 = await Todo.create({
    title: "Sequelize Lernen",
    user_id: user.id,
  });
  console.log("######", test1.toJSON());

  // ### Neue Todos erstellen
  await Todo.create({
    title: "Kochen Suppe",
    user_id: user.id,
  });

  await Todo.create({
    title: "Rechnung bezahlen!",
    user_id: user.id,
    done: true,
  });

  //===========================
  // Todos von einem User ausgeben lassen
  //====================================
  const getUserTodos = await User.findOne({
    where: { id: user.id }, // (filter):  wir scuhen hier nach der Id?
    include: [{ model: Todo, as: "todos" }], // wonach und wo suchen wir?
  });

  //console.log(getUserTodos?.toJSON());
  // Hole User mit der ID 1 UND packe direkt alle seine Todos dazu
  const userWithTodos = await User.findByPk(2, {
    include: [{ model: Todo, as: "todos" }],
  });

  console.log(`\n ----- Todos von ${getUserTodos?.username} -----`);

  const showList = getUserTodos?.todos?.map((t) => ({
    ID: t.id,
    Aufgabe: t.title,
    Status: t.done ? "✅" : "⏳",
  }));

  console.table(showList);
} catch (error: any) {
  console.log("fehler", error);
} finally {
  //## Datenbank schließen
  await sequelize.close();
}
main();
