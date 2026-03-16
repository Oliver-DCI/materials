import {
  type CreationOptional,
  DataTypes,
  type InferAttributes,
  type InferCreationAttributes,
  Model,
  type NonAttribute,
} from "sequelize";
import sequelize from "../config/sequelize";
import bcrypt from "bcryptjs";
import type Todo from "./Todo";

class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  declare id: CreationOptional<number>;
  declare username: string;
  declare email: string | null;
  declare password: string;
  declare role?: CreationOptional<"admin" | "user" | "viewer">;

  //extra Wurst
  // Diese Zeilen fehlen aktuell:
  declare createdAt?: CreationOptional<Date>;
  declare updatedAt?: CreationOptional<Date>;
  //declare todos?: NonAttribute<Todo[]>;

  // Hilfsmethode zum Hashen (wiederverwendbar)
  static async hashPassword(user: User) {
    if (user.changed("password")) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }
  }
}

User.init(
  {
    // ### Attribut of Schema
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false, // Nicht leer

      validate: {
        notNull: {
          msg: "Please enter your name",
        },

        len: {
          args: [2, 20],
          msg: "Dein Name soll mindesten 3 Buchstaben haben",
        }, //
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        // HIER muss die Logik rein, damit TS nicht meckert:
        isComplex(value: string) {
          if (!/[A-Z]/.test(value)) throw new Error("Großbuchstabe fehlt");
          if (!/[0-9]/.test(value)) throw new Error("Zahl fehlt");
        },
        len: {
          args: [8, 100],
          msg: "Das Password muss mindestens 8 Zeichen haben",
        },
      },
      defaultValue: "124abcdA!",
    },
    role: { type: DataTypes.STRING, defaultValue: "user" },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize, // ## Verbindug zur Datenbank
    modelName: "User",
    tableName: "users", // ## Tabellename soll besser im Plural angelegt werden
    timestamps: true, // ## Erstellt automitaisch
    underscored: true, // erstellt created_at statt craeteAt
    // Hier erzwingst du den Namen für das JS-Objekt:

    hooks: {
      // Diese Hooks feuern automatisch vor dem Speichern
      beforeCreate: async (user) => await User.hashPassword(user),
      beforeUpdate: async (user) => await User.hashPassword(user),
    },
  },
);

export default User;
