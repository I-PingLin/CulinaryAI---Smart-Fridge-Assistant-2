
import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AiService } from './services/ai.service';
import { FridgeStateService } from './services/fridge-state.service';
import { CameraCaptureComponent } from './components/camera-capture.component';
import { RecipeCardComponent } from './components/recipe-card.component';
import { CookingModeComponent } from './components/cooking-mode.component';
import { ShoppingListComponent } from './components/shopping-list.component';
import { Recipe } from './models/types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    CameraCaptureComponent, 
    RecipeCardComponent, 
    CookingModeComponent,
    ShoppingListComponent
  ],
  templateUrl: './app.component.html',
  styles: [`
    .sidebar-active { background: #f97316; color: white; box-shadow: 0 10px 15px -3px rgba(249, 115, 22, 0.2); }
  `]
})
export class AppComponent {
  private aiService = inject(AiService);
  protected state = inject(FridgeStateService);
  
  isAnalyzing = signal(false);
  activeTab = signal<'fridge' | 'shopping'>('fridge');
  selectedRecipe = signal<Recipe | null>(null);
  
  filters = ['All', 'Vegetarian', 'Vegan', 'Keto', 'Gluten-Free', 'Low-Carb', 'High-Protein'];

  async onImageCaptured(base64: string) {
    this.isAnalyzing.set(true);
    try {
      const result = await this.aiService.analyzeFridge(base64);
      this.state.detectedIngredients.set(result.ingredients);
      this.state.recipes.set(result.recipes);
    } catch (err) {
      console.error(err);
      alert("AI analysis failed. Please try again with a clearer photo.");
    } finally {
      this.isAnalyzing.set(false);
    }
  }

  setFilter(filter: string) {
    this.state.activeFilter.set(filter);
  }

  addToShoppingList(data: {name: string, recipe: string}) {
    this.state.addToShoppingList(data.name, data.recipe);
  }
}
