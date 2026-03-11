import { DataTypes, Model, NonAttribute } from "sequelize";
import sequelize from "../config/sequelize";
import Order from "./Order";

class User extends Model {
  declare id: number;
  declare username: string;
  declare email: string | null;
  declare balance: number;

  declare orders?: NonAttribute<Order[]>;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    username: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: "Please enter your name" },
        len: [3, 20],
      },
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },

    balance: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0.0,
    },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    underscored: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default User;
