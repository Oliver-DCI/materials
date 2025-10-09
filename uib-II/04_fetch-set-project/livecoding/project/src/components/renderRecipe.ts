import type { Recipe } from "../typ/recipe.js";
import { recipeCardRender } from "./recipeCardRender.js";

/* 

<div
        id="gallery"
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
      >
<div id="status-indicator" class="text-sm font-medium text-gray-500">
          Lade Daten...
        </div>

*/
export function renderRecipes(
  recipes: Recipe[],
  parentDiv: HTMLDivElement,
  recipeIndicator: HTMLElement
): void {
  // ##Zeichnen unsere HTML
  // ## id = "gallery"
  // ## meldung Variable

  // ## 1. wir prüfen unsere Parameter parentDiv
  if (!parentDiv) {
    throw new Error("Es gibt nicht dieses Div-Element");
  }
  // ## 2. Wir prüfen unser Parameter recipes
  if (!Array.isArray(recipes)) {
    throw new Error(" Fehler bei dem Datenformat");
  }

  const cardHtml = recipes.map(recipeCardRender).join("");
  console.log("cardRecipes: ", cardHtml);

  // ###jetzt übergen wir unsere String an die parentDIV
  parentDiv.innerHTML = cardHtml;
}
