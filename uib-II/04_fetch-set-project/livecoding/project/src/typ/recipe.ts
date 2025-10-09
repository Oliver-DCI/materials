export interface Ingredient {
  name: string;
}

export interface Instruction {
  step: number;
  description: string;
}

export type MealType = "Breakfast" | "Lunch" | "Dinner" | "Snack" | "Dessert";

// Haupttyp für das Rezept
export interface Recipe {
  id: number;
  name: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  image: string;
  rating: number;
  reviewCount: number;
  mealType: MealType[];
}
