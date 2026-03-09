import { sequelize } from "../db/sequelize";
import { DataTypes, Model } from "sequelize";

class Product extends Model {
 declare  id: number;


}
Product.init({
   id: {
      type: DataTypes.INTEGER,
   }
}, {
   sequelize,
   tableName: "products",
   modelName: "Product"
})