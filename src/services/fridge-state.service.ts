
import { Injectable, signal, computed } from '@angular/core';
import { Recipe, ShoppingItem } from '../models/types';

@Injectable({
  providedIn: 'root'
})
export class FridgeStateService {
  detectedIngredients = signal<string[]>([]);
  recipes = signal<Recipe[]>([]);
  shoppingList = signal<ShoppingItem[]>([]);
  activeFilter = signal<string>('All');
  
  filteredRecipes = computed(() => {
    const filter = this.activeFilter().toLowerCase();
    const allRecipes = this.recipes();
    if (filter === 'all') return allRecipes;
    return allRecipes.filter(r => 
      r.dietaryTags.some(tag => tag.toLowerCase().includes(filter))
    );
  });

  addToShoppingList(ingredientName: string, recipeName: string) {
    this.shoppingList.update(list => [
      ...list, 
      { name: ingredientName, recipeName, addedAt: Date.now() }
    ]);
  }

  removeFromShoppingList(index: number) {
    this.shoppingList.update(list => list.filter((_, i) => i !== index));
  }

  clearAll() {
    this.detectedIngredients.set([]);
    this.recipes.set([]);
  }
}
