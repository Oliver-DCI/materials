import { ITodo } from "@/types/todo";
import mongoose, {
  Schema,
  models,
  model,
  Model,
  HydratedDocument,
  Types,
} from "mongoose";

/* 

Schema Type        → ITodo
Mongoose Document  → HydratedDocument<ITodo>
Lean Object        → ITodo + _id, dies Liefer eien Objekt


 */
export type TodoDocument = HydratedDocument<ITodo>;

export type TodoLean = ITodo & {
  _id: Types.ObjectId;
};

const TodoSchema = new Schema<ITodo>(
  {
    title: {
      type: String,
      required: [true, "Ein Titel ist erforderlich"]
    },
    completed: {
      type: Boolean,
      required: true,
      default: false,
    },
    userId: {
      type: String, // Oder mongoose.Schema.Types.ObjectId, falls du Refs nutzt
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Todo: Model<ITodo> =
  models.Todo || model<ITodo>("Todo", TodoSchema);
