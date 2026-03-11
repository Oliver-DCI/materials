import { Model, DataTypes } from "sequelize";
import sequelize from "../config/sequelize";

class Product extends Model {
  declare id: number;
  declare name: string;
  declare price: number;
  declare stock: number;
  declare category: "Coffee" | "Tea" | "Food";
}

Product.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 },
    },

    stock: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: { min: 0 },
    },

    category: {
      type: DataTypes.ENUM("Coffee", "Tea", "Food"),
      defaultValue: "Coffee",
    },
  },
  {
    sequelize,
    modelName: "Product",
    tableName: "products",
    underscored: true,
  },
);

export default Product;
