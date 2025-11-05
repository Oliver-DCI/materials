export interface User {
  email: string;
  username: string;
  password: string;
  id: string;
  role?: "user" | "admin" | "viewer";
  street?: string;
  zip?: string;
}
