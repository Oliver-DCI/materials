// src/lib/types.ts
export type Role = "admin" | "user";

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  roles: Role;
};

// "Omit" nimmt den User-Typ, lässt aber 'id' weg
export type NewUser = Omit<User, "id">;

export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  imgUrl: string;
};

// Typ für die Server Action Antworten
export type ActionResponse = {
  error?: string;
  success?: boolean;
};
