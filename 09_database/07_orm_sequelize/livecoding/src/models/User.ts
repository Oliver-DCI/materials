import { sequelize } from "../db/sequelize";
import { DataTypes, Model } from "sequelize";

class User extends Model {
  declare id: number;
  declare username: string;
}
User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
    },
  },
  {
    sequelize,
    tableName: "users",
    modelName: "User",
    underscored: true,
  },
);

export default User;
