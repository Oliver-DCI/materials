export type Post = {
  id: number;
  title: string;
  content: string;
  userId: number;
  tagIds: number[];
};

export type User = {
  id: number;
  name: string;
  email: string;
  tagIds: number[];
  bio: string;
  location: string;
  joinDate: string; // Oder Date, falls Sie es später umwandeln
  avatar: string;
  role: string;
};

export type Tag = {
  id: number;
  name: string;
};
