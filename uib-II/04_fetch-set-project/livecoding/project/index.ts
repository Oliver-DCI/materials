import { fetchRecipe } from "./src/api/api.js";
import { renderRecipes } from "./src/components/renderRecipe.js";
import { API_URL as url } from "./src/env/constanten.js";

// ## Maindiv
// ###
async function main() {
  const parentDiv = document.getElementById("gallery") as HTMLDivElement;
  const recipeIndicator = document.getElementById(
    "status-indicator"
  ) as HTMLElement;
  try {
    // ## 1. recipeItem
    // ## 2. Api abrufen fetchRecipe();
    if (parentDiv) {
      parentDiv.innerHTML = `
      <p class = "text-2xl text-center text-gray-600"> Daten werden hochgeladen</p
      `;
    }
    // ==================================
    // ### wir rufen unsere Funktion fetchRecipe aus der Datei api.ts
    const recipe = await fetchRecipe(url);
    //console.log(recipe);

    // ============= Hier zeichnen wir unsere HTML und rufen wir
    // die Funktion RenderRecipes aus der Datei renserRecipes.ts
    /* 
    export function renderRecipes(
      recipes: Recipe[],
      parentDiv: HTMLDivElement,
      recipeIndicator: HTMLElement
    */
    if (!Array.isArray(recipe)) {
      throw new Error("Die Daten sind nicht angekommen");
    }
    renderRecipes(recipe, parentDiv, recipeIndicator);
  } catch (error: any) {
    console.error("Ein Fehler ist eingetreten(main)");
    if (parentDiv) {
      parentDiv.innerHTML = `
                        <div class="col-span-full p-8 bg-red-100 border border-red-400 text-red-700 rounded-lg shadow-lg">
                            <p>Fehler beim Laden der App ${error.message}</p>
                        </div>
                    `;
    }
    if (recipeIndicator) {
      return (recipeIndicator.textContent = "Laden fehlgeschlagen.");
    }
  }
}
//main();
document.addEventListener("DOMContentLoaded", main);
