import {
  CreationOptional,
  DataTypes,
  ForeignKey,
  InferAttributes,
  InferCreationAttributes,
  Model,
  type NonAttribute,
} from "sequelize";
import sequelize from "../config/sequelize";
import User from "./User";

// ## 1. Die Klasse Tod repräsentiert eien Tabelle in der Datenbank
class Todo extends Model<InferAttributes<Todo>, InferCreationAttributes<Todo>> {
  declare id: CreationOptional<number>; // Primärschlüssel
  declare title: string; // Titel des Todos
  declare completed: CreationOptional<boolean>; // Status, erledigt oder nicht
  declare user_id: ForeignKey<User["id"]>;
  declare user?: NonAttribute<User>;
}

// ## 2. Definition (Mapping) der Tabelle

Todo.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users", // Name der Tabelle
        key: "id",
      },
    },
    title: {
      type: DataTypes.STRING(255), // ## Begrenzung auf Datenbank-Ebene
      allowNull: false, //## Pflichtfeld
      validate: {
        // ## 2. Verhindert null
        notNull: { msg: "You have to enter your title" },
        // ## 3.Check long of todo
        len: [5, 50],
        // ## 4. protect from empty strings ""
        notEmpty: { msg: "Der Titel darf nicht leer sein." },

        // 5. Trim-Logik (Optional, aber empfohlen)
        // Verhindert, dass jemand 5 Leerzeichen eingibt, um die Validierung zu überlisten
        isNotOnlySpaces(value: string) {
          if (value.trim().length < 5) {
            throw new Error(
              "Der Titel muss mindestens 5 echte Zeichen enthalten.",
            );
          }
        },
      },
    },
    completed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    sequelize, // ## Verbindug zur Datenbank
    modelName: "Todo",
    tableName: "todos", // ## Tabellename soll besser im Plural angelegt werden
    timestamps: true, // ## Erstellt automitaisch
    underscored: true, // erstellt created_at statt craeteAt
  },
);
export default Todo;
