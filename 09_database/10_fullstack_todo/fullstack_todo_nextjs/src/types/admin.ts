import { Todo } from "./todo";
import { User } from "./user";

export type AdminTodo = Todo & {
  /* user: {
    id: number;
    email: string;
    username: string;
    role: "admin" | "user" | "viewer";
  }; */
  user: User;
};

export type AdminTodoDB = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date | string; // / Sequelize liefert oft beides
  updatedAt: Date | string;
  user: {
    id: number;
    email: string;
    username: string;
    role: "admin" | "user" | "viewer";
  };
};
