import type { Recipe } from "../typ/recipe.js";
import { recipeCardRender } from "./recipeCardRender.js";

export function renderRecipes(
  recipes: Recipe[],
  parentDiv: HTMLDivElement,
  recipeIndicator: HTMLElement
): void {
  // ## 1. wir prüfen unsere Parameter parentDiv
  if (!parentDiv) {
    throw new Error("Es gibt nicht dieses Div-Element");
  }
  // ## 2. Wir prüfen unser Parameter recipes
  if (!Array.isArray(recipes)) {
    throw new Error(" Fehler bei dem Datenformat");
  }

  // ## 3. Wir lassen unsere Box mit der Funktion(recipeCardRender) rendern
  // Hier wird  alle Card-HTML-Strings durch Mappen erstellen

  const cardHtml = recipes.map(recipeCardRender).join("");
  //console.log("cardRecipes: ", cardHtml);

  // ###jetzt übergen wir unsere String an die parentDIV
  parentDiv.innerHTML = cardHtml;

  // ## 4. Im Nav laasen wir die Anzahl der Bilder, die geladen sind, zeigen
  if (recipeIndicator) {
    recipeIndicator.textContent = `${recipes.length} Fotos geladen.`;
  }
}
