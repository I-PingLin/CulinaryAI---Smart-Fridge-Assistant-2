
import { Component, input, output } from '@angular/core';
import { Recipe } from '../models/types';

@Component({
  selector: 'app-recipe-card',
  standalone: true,
  template: `
    <div class="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group flex flex-col h-full">
      <div class="relative h-48 overflow-hidden">
        <img [src]="recipe().imageUrl" class="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" [alt]="recipe().name">
        <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-700 shadow-sm">
          {{recipe().calories}} kcal
        </div>
        <div class="absolute bottom-4 left-4 flex gap-2">
          @for (tag of recipe().dietaryTags.slice(0, 2); track tag) {
            <span class="bg-orange-500 text-white px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider">
              {{tag}}
            </span>
          }
        </div>
      </div>
      
      <div class="p-6 flex flex-col flex-grow">
        <div class="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
          <span class="flex items-center gap-1"><i class="fas fa-clock text-orange-400"></i> {{recipe().prepTime}} MIN</span>
          <span class="flex items-center gap-1"><i class="fas fa-signal text-orange-400"></i> {{recipe().difficulty}}</span>
        </div>
        
        <h3 class="text-xl font-bold text-slate-800 mb-3 group-hover:text-orange-500 transition-colors">{{recipe().name}}</h3>
        
        <div class="mb-6 flex-grow">
          <p class="text-xs text-slate-400 mb-2 font-semibold">ESSENTIALS</p>
          <div class="flex flex-wrap gap-1.5">
            @for (ing of recipe().ingredients.slice(0, 4); track ing.name) {
              <span [class]="ing.isMissing ? 'bg-red-50 text-red-500 border-red-100' : 'bg-green-50 text-green-600 border-green-100'" 
                class="text-[10px] px-2 py-1 rounded-md border font-medium">
                {{ing.name}}
              </span>
            }
            @if (recipe().ingredients.length > 4) {
              <span class="text-[10px] text-slate-400 self-center">+{{recipe().ingredients.length - 4}} more</span>
            }
          </div>
        </div>

        <button 
          (click)="select.emit(recipe())"
          class="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-orange-500 transition-all flex items-center justify-center gap-2 group/btn">
          Start Cooking
          <i class="fas fa-arrow-right text-sm group-hover/btn:translate-x-1 transition-transform"></i>
        </button>
      </div>
    </div>
  `
})
export class RecipeCardComponent {
  recipe = input.required<Recipe>();
  select = output<Recipe>();
}
