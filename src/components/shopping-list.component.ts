
import { Component, input, output } from '@angular/core';
import { ShoppingItem } from '../models/types';

@Component({
  selector: 'app-shopping-list',
  standalone: true,
  template: `
    <div class="max-w-2xl mx-auto py-8 px-4">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-3xl font-extrabold text-slate-900">Shopping List</h2>
          <p class="text-slate-500">{{ items().length }} items needed for your meals</p>
        </div>
        <div class="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
          <i class="fas fa-basket-shopping text-2xl text-orange-500"></i>
        </div>
      </div>

      @if (items().length === 0) {
        <div class="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-slate-200">
          <div class="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <i class="fas fa-clipboard-list text-3xl text-slate-300"></i>
          </div>
          <h3 class="text-xl font-bold text-slate-800 mb-2">List is Empty</h3>
          <p class="text-slate-500">Add missing ingredients while exploring recipes or during cooking mode.</p>
        </div>
      } @else {
        <div class="space-y-4">
          @for (item of items(); track item.addedAt; let idx = $index) {
            <div class="group bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between transition-all hover:shadow-md">
              <div class="flex items-center gap-4">
                <button (click)="remove.emit(idx)" class="w-6 h-6 rounded-md border-2 border-slate-200 hover:border-green-500 hover:bg-green-50 transition-colors flex items-center justify-center group-hover:border-slate-300">
                   <i class="fas fa-check text-[10px] opacity-0 group-hover:opacity-10 transition-opacity"></i>
                </button>
                <div>
                  <h4 class="font-bold text-slate-800">{{item.name}}</h4>
                  <p class="text-[10px] text-slate-400 uppercase tracking-tighter">For {{item.recipeName}}</p>
                </div>
              </div>
              <button (click)="remove.emit(idx)" class="text-slate-300 hover:text-red-500 transition-colors p-2">
                <i class="fas fa-trash-can text-sm"></i>
              </button>
            </div>
          }
        </div>
      }
    </div>
  `
})
export class ShoppingListComponent {
  items = input.required<ShoppingItem[]>();
  remove = output<number>();
}
