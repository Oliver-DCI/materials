// ### user
export type User = {
  id: number;
  email: string;
  username: string;
  role?: "admin" | "user" | "viewer";
  createdAt?: string;
  updatedAt?: string;
};
