import {
  Model,
  DataTypes,
  type ForeignKey,
  type NonAttribute,
} from "sequelize";
import sequelize from "../config/sequelize";
import bcrypt from "bcryptjs";

export class User extends Model {
  declare id: number;
  declare email: string;
  declare password: string;
  declare username: string;
  declare isVerified: boolean; // <--- Das löst deinen Fehler TS2339
  // Hier deklarieren wir die Relation für TypeScript
  // "NonAttribute" sagt TS, dass dies keine Spalte in der DB ist, sondern ein Objekt
  declare VerificationCode?: NonAttribute<VerificationCode>;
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
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: DataTypes.STRING,
    username: {
      type: DataTypes.STRING(100),
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false, // Standardmäßig nicht verifiziert
    },
  },
  {
    sequelize,
    tableName: "users",
    modelName: "User",
    underscored: true,

    hooks: {
      // Diese Hooks feuern automatisch vor dem Speichern
      beforeCreate: async (user) => await User.hashPassword(user),
      beforeUpdate: async (user) => await User.hashPassword(user),
    },
  },
);
export class VerificationCode extends Model {
  declare code: string;
  declare userId: ForeignKey<User["id"]>;
  declare expiresAt: Date;
}

VerificationCode.init(
  {
    code: { type: DataTypes.STRING, allowNull: false },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    expiresAt: {
      type: DataTypes.DATE,
      defaultValue: () => new Date(Date.now() + 10 * 60000), // 10 Min gültig
    },
  },
  {
    sequelize,
    tableName: "verificationCodes",
    modelName: "VerificationCode",
    underscored: true,
  },
);

// Relationen definieren (Wichtig für Sequelize-Logik)
User.hasOne(VerificationCode, { foreignKey: "userId" });
VerificationCode.belongsTo(User, { foreignKey: "userId" });
