export type TodoDB = {
  id: number; // Eindeutige ID des Todos
  title: string; // Titel des Todos
  completed: boolean; // Status, ob erledigt
  //user_id?: number;
  createdAt?: string; // Als String, da Date-Objekte beim Senden an Clients serialisiert werden
  updatedAt?: string; // Als String
};
