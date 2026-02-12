
export interface Ingredient {
  name: string;
  isMissing: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prepTime: number;
  calories: number;
  ingredients: Ingredient[];
  steps: string[];
  dietaryTags: string[];
  imageUrl: string;
}

export interface ShoppingItem {
  name: string;
  recipeName: string;
  addedAt: number;
}
