//###### /todo.ts
// =============================
// 🔹 DATABASE TYPES (Server intern)
// =============================

export type TodoDB = {
  id: number;
  title: string;
  done: boolean;
  user_id: number;
  createdAt: Date; // echtes Date
  updatedAt: Date;
};

export type UserDB = {
  id: number;
  name: string;
};

export type TodoWithUserDB = TodoDB & {
  user: UserDB;
};

// ##########################################
// #### API TYPES (CLIENT )

// Der Haupttyp für ein Todo, serialisiert als string für Clients
export type Todo = {
  id: number; // Eindeutige ID des Todos
  title: string; // Titel des Todos
  completed: boolean; // Status, ob erledigt
  user_id?: number;
  createdAt: string; // Als String, da Date-Objekte beim Senden an Clients serialisiert werden
  updatedAt: string; // Als String
};

export type TodoWithUser = Todo & {
  user: {
    id: number;
    email: string;
    username: string;
  };
};
// Typ für die Erstellung eines neuen Todos (ohne ID und Timestamps)
export type CreateTodoInput = { title: string };
