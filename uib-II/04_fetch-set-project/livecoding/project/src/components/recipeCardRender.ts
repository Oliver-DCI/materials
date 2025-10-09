import type { Recipe } from "../typ/recipe.ts";

export function recipeCardRender(recipe: Recipe): string {
  return `
    <div class="bg-white rounded-xl shadow-xl overflow-hidden transform transition duration-300 hover:scale-[1.02] hover:shadow-2xl border border-gray-100">
      <img 
        class="w-full h-48 object-cover object-center" 
        src="${recipe.image}" 
        alt="${recipe.name}"
      >
      <div class="p-4">
        <h3 class="text-lg font-semibold text-gray-900 line-clamp-2">${
          recipe.name
        }</h3>
        <p class="text-m text-indigo-600 mt-1">${recipe.mealType.join(", ")}</p>
      </div>
    </div>
  `;
}
