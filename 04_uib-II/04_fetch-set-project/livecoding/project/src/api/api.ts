import { API_URL as url, MAX_ITEMS as limit } from "../env/constanten.js";
import type { Recipe } from "../typ/recipe.js";

export async function fetchRecipe(url: string): Promise<Recipe[] | null> {
  try {
    // ## 1. wir fetchn unsere API
    const res: Response = await fetch(url);

    // ## 2. existiert res?
    if (!res.ok) {
      throw new Error(`Ein Fehler ist eingetreten ${res.status}`);
    }
    // ## 3. wir müssen zum JSON-Format
    const data = await res.json();
    const recipes = data.recipes;
    //console.log("recipes:", recipes);

    // ##. achtung

    return recipes.slice(0, limit);
  } catch (error: any) {
    console.error("Ein Fehler eingetreten", error);
    return [];
  }
}
