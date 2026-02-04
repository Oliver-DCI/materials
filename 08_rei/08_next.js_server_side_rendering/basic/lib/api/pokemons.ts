import { Monster } from "../types/pokemon";

const BASE_URL_POKI = "https://pokeapi.co/api/v2/pokemon?limit=10";

/**
 *
 * @returns
 */
export const getMonsters = async (): Promise<Monster[]> => {
  const res = await fetch(BASE_URL_POKI);
  if (!res.ok) throw new Error(" Fehler beiem Laden des API-Pokemon");
  const data = await res.json();
  return data.results;
};
