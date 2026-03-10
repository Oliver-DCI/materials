import { sequelize } from "../db/sequelize";
import { DataTypes, Model, type NonAttribute } from "sequelize";
import type Todo from "./Todo";

// ## 1. Objekt festlegen
class User extends Model {
  declare id: number;
  declare username: string;
  declare email: string;
  // declare userId: ....
  declare todos?: NonAttribute<Todo[]>;
}

// ## 2. Objkt initilaisieren
User.init(
  {
    // ## ID des Objekts
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    // ## Name des Objekts User
    //
    username: {
      type: DataTypes.STRING(255),
      allowNull: false, // Es darf nicht leer sein.
      validate: {
        notNull: { msg: "Please write your name ! " },
        len: [3, 100],
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, // ## Die Email darf nur ein Mal in der DB existieren

      validate: { isEmail: true },
    },
  },
  {
    sequelize,
    tableName: "users",
    modelName: "User",
    underscored: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);
// ## 3. Objekt exportieren

export default User;
