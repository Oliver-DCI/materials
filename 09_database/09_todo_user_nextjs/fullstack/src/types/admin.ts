import { Todo } from "./todo";

export type AdminTodo = Todo & {
  user: {
    id: number;
    email: string;
    username: string;
    role: "admin" | "user" | "viewer";
  };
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
