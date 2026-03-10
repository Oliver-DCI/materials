//## 1. Class implemenetieren
import { sequelize } from "../db/sequelize";
import { DataTypes, Model } from "sequelize";

class Todo extends Model {
  declare id: number;
  declare title: string;
  declare done: boolean;
}
// ## 2. Schema bzw. Model
Todo.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false, // es Soll nicht leer sein;
      validate: {
        len: [3, 100], // Min: 3 Zeichen und Max: 20 Zeichen
        notEmpty: { msg: "Dein Title soll mindesten 3 Zeichen haben" },
        notNull: { msg: "Dein Title darf leer sein" },
      },
    },
    done: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: "todos",
    modelName: "Todo",
    underscored: true, //
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

// ## 1. Objekt festlegen
class User extends Model {
  declare id: number;
  declare username: string;
  declare email: string;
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
  },
);
// ## 3. Objekt exportieren

User.hasMany(Todo, {
  foreignKey: "user_id",
  as: "todos", // Alias für die Abfrage
  onDelete: "CASCADE", // Löscht Todos, wenn User gelöscht wird
});

// 2. Ein Todo gehört zu einem User
Todo.belongsTo(User, {
  foreignKey: "user_id",
});
export { User, Todo };

// ## 3. Exportieren
