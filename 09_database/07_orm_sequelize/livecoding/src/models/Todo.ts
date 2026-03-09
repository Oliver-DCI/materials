//## 1. Class implemenetieren
import { sequelize } from "../db/sequelize";
import { DataTypes, Model } from "sequelize";

class Todo extends Model {
  declare id: number;
  declare title: string;
  declare done: boolean;
}
// ## 2. Schema
Todo.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false, // es Soll nicht leer sein;
      validate: {
        len: [3, 20], // Min: 3 Zeichen und Max: 20 Zeichen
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
    underscored: true,
  },
);

// ## 3. Exportieren
export default Todo;
