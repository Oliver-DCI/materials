import { sequelize } from "../db/sequelize";
import Todo from "./Todo";
import User from "./User";

//## Es ist so wie eien Conatiner für die ganze Relatiosnverwaltung

User.hasMany(Todo, {
  foreignKey: "user_id",
  as: "todos", // Alias für die Abfrage
  onDelete: "CASCADE", // Löscht Todos, wenn User gelöscht wird
});

// 2. Ein Todo gehört zu einem User
Todo.belongsTo(User, {
  foreignKey: "user_id",
});
export { User, Todo, sequelize };
