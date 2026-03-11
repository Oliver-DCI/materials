import { Model, DataTypes } from "sequelize";
import sequelize from "../config/sequelize";

class Order extends Model {
  declare id: number;
  declare user_id: number;
  declare product_id: number;
  declare quantity: number;
  declare unit_price: number;
  declare total_price: number;

  declare createdAt: Date;
  declare updatedAt: Date;

  get date(): Date {
    const val =
      this.getDataValue("createdAt") || this.getDataValue("created_at");
    return val ? new Date(val) : new Date();
  }
}

Order.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: true,
        min: 1,
        max: 10,
      },
    },

    unit_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    total_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Order",
    tableName: "orders",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Order;
