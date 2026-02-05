import { Photo } from "../types/photo";

const BASE_URL = "https://picsum.photos/v2/list?page=1&limit=20";

export const getPhotos = async (): Promise<Photo[]> => {
  const res = await fetch(BASE_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Fehler beim Landen des APIs-Photo");
  return res.json();
};
