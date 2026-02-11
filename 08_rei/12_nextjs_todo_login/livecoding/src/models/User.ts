import { IUser } from "@/types/user";
import { Schema, Model, model, models, Document } from "mongoose";

// Typ für ein Mongoose-Dokument (inklusive _id, save(), etc.)
export type UserDocument = IUser & Document;

const userSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: [true, "Benutzername ist erforderlich"],
    },
    email: {
      type: String,
      required: [true, "Email ist erforderlich"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Passwort ist erforderlich"],
    },
  },
  {
    timestamps: true, // Erstellt createdAt und updatedAt
  },
);

export const User: Model<IUser> =
  models.User || model<IUser>("User", userSchema);
