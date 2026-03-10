//## 1. Class implemenetieren
import { sequelize } from "../db/sequelize";
import { DataTypes, Model, type NonAttribute } from "sequelize";

class Todo extends Model {
  declare id: number;
  declare title: string;
  declare done: boolean;
}
// ## 2. Schema bzw. Model
Todo.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false, // es Soll nicht leer sein;
      validate: {
        len: [3, 100], // Min: 3 Zeichen und Max: 20 Zeichen
        notEmpty: { msg: "Dein Title soll mindesten 3 Zeichen haben" },
        notNull: { msg: "Dein Title darf leer sein" },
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
    underscored: true, //
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

// ## 3. Exportieren
export default Todo;
