export type ITodo = {
  _id: string;
  title: string;
  completed: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

// In TodoItem.tsx oder deinem types File
export type SerializedTodo = {
  _id: string;
  title: string;
  completed: boolean;
  // ...
};
