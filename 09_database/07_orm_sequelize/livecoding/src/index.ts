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
  const todo1 = await Todo.create({ title: "sequelize lernen" });
  // INSERT INTO (title, done) VALUES ('Sequelize lernen');

  const todo2 = await Todo.create({
    title: "Oli treffen um 15:00 Uhr",
    done: false,
  });
  // INSERT INTO (title, done) VALUES ('Oli treffen um 15:00 Uhr', false);
  // ## create multy todos
  const todos = await Todo.bulkCreate([
    { title: "kochen lernen" },
    { title: "Wäscher waschen" },
    { title: "einkaufen für die Woche" },
  ]);
  // ## show todos at terminal
  //console.log("todo1:", todo1.toJSON());
  //console.log(todo2.toJSON());
  /* todos.forEach((todo) => {
    console.log(`id: ${todo.id} todo: ${todo.title}`);
  }); */

  //=======================================
  // ## Read todos
  //======================================

  // ## Read single Todo by ID
  const findTodo1 = await Todo.findByPk(1);
  // SELECT * FROM todos WHERE id= 1;
  //console.log("findTodo1:", findTodo1);

  // ## Read single Todo by Title
  const findByTitle = await Todo.findOne({
    where: { title: "sequelize lernen" },
  });
  //console.log("findTodo1:", findTodo1);
  //console.log("findByTitle:", findByTitle);

  // ## Read all todos
  // SELECT title FROM todos;
  /* const alltodos = await Todo.findAll({
    attributes: ["title"],
  }); 
  
  */
  const alltodos = await Todo.findAll();
  // SELECT * FROM todos;
  //console.log("alltodos:", alltodos);
  alltodos.forEach((todo) => {
    console.log(todo.id, ":", todo.title, "---", todo.done);
  });

  //=======================================
  // ## Update todos
  //======================================
  console.log("\n########## ## Update todos ########");

  // ## Update by ID example for Toggle
  const todo3 = await Todo.findByPk(3);
  if (todo3) {
    todo3.done = true;
    todo3.title = "Sequelize anwenden im Projekt";
    await todo3.save();
  }
  console.log(todo3?.title, todo3?.done);

  // ## Update  with update-Methods
  await Todo.update({ title: "Wäscher waschen" }, { where: { id: 4 } });

  //=======================================
  // ## Delete todos
  //======================================
  const findTodoDelete = await Todo.destroy({
    where: { id: 5 },
  });
  const findTodoByTitleAndDelete = await Todo.destroy({
    where: { title: "Wäscher waschen" },
  });
  //=======================================
  // ## show newTodos
  //=======================================

  const newTodos = await Todo.findAll();
  newTodos.forEach((todo) => {
    console.log(todo.id, ":", todo.title, "---", todo.done);
  });

  //####### User ###################
  const user = await User.create({ username: "Kevin" });
} catch (error: any) {
  console.log("fehler", error);
} finally {
  //## Datenbank schließen
  await sequelize.close();
}
main();
