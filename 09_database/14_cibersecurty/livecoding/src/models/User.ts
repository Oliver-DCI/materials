import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";
import bcrypt from "bcryptjs";

export class User extends Model {
  declare username: string;
  declare password: string;
  declare email?: string;
  // Hilfsmethode zum Hashen (wiederverwendbar)
  /* static async hashPassword(user: User) {
    if (user.changed("password")) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }
  } */
}

User.init(
  {
    /* Name */
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Name darf nicht null sein",
        },
        notEmpty: {
          msg: "Name darf nicht leer sein",
        },
        len: {
          args: [2, 20],
          msg: "Name muss zwischne 2 und 20 Zeichen haben",
        },
        is: {
          args: /^[a-zA-Z0-9_]+$/i,
          msg: "Nur Buchstaben, Zahlen und _ erlaubt",
        },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: " Password darf nicht leer sein" },

        len: {
          args: [8, 100],
          msg: "Password muss mindestens 8 Zeichen haben",
        },
        is: {
          args: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)/,
          msg: "Password muss Großbuchstabe, Kleinbuchstabe und Zahl enthalten",
        },
      },
    },
    /* ##### Email #####  */
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: {
        name: "unique_email",
        msg: "Email existiert bereits",
      },
      validate: {
        isEmail: {
          msg: "Ungültige Email",
        },
        notEmpty: { msg: "Email darf nicht leer sein" },
        notNull: { msg: " Email darf nicht null sein" },
      },
    },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    timestamps: true,
    /* hooks: {
      // Diese Hooks feuern automatisch vor dem Speichern
      beforeCreate: async (user) => await User.hashPassword(user),
      beforeUpdate: async (user) => await User.hashPassword(user),
    }, */
  },
);
