
import { Component, input, output, signal, computed, effect } from '@angular/core';
import { Recipe, Ingredient } from '../models/types';

@Component({
  selector: 'app-cooking-mode',
  standalone: true,
  template: `
    <div class="fixed inset-0 bg-white z-50 flex flex-col">
      <!-- Header -->
      <header class="p-6 border-b flex items-center justify-between bg-white sticky top-0 z-10">
        <div class="flex items-center gap-4">
          <button (click)="close.emit()" class="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
            <i class="fas fa-times text-xl"></i>
          </button>
          <div>
            <h2 class="text-xl font-bold text-slate-900">{{recipe().name}}</h2>
            <p class="text-sm text-slate-500">Step {{currentStep() + 1}} of {{recipe().steps.length}}</p>
          </div>
        </div>
        <div class="flex gap-2">
           <button (click)="toggleVoice()" 
             [class]="voiceEnabled() ? 'bg-orange-500 text-white shadow-orange-200' : 'bg-slate-100 text-slate-600'"
             class="px-5 py-3 rounded-2xl font-bold transition-all shadow-lg flex items-center gap-2">
             <i class="fas" [class]="voiceEnabled() ? 'fa-volume-up' : 'fa-volume-mute'"></i>
             {{ voiceEnabled() ? 'Voice ON' : 'Voice OFF' }}
           </button>
        </div>
      </header>

      <!-- Progress Bar -->
      <div class="w-full h-1.5 bg-slate-100">
        <div class="h-full bg-orange-500 transition-all duration-500" [style.width.%]="progress()"></div>
      </div>

      <main class="flex-grow overflow-y-auto p-6 md:p-12 max-w-4xl mx-auto w-full">
        <!-- Step Content -->
        <div class="mb-12">
          <span class="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Current Instruction
          </span>
          <h1 class="text-3xl md:text-5xl font-extrabold text-slate-900 step-text mb-8">
            {{ recipe().steps[currentStep()] }}
          </h1>
        </div>

        <!-- Ingredients Checklist for this context -->
        <div class="bg-slate-50 rounded-3xl p-8 border border-slate-100">
          <h3 class="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <i class="fas fa-list-check text-orange-500"></i>
            Ingredients for this recipe
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            @for (ing of recipe().ingredients; track ing.name) {
              <div class="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100">
                <div class="flex items-center gap-3">
                  <div class="w-6 h-6 rounded-full border-2 border-slate-200 flex items-center justify-center">
                    @if (!ing.isMissing) { <i class="fas fa-check text-[10px] text-green-500"></i> }
                  </div>
                  <span [class.line-through]="!ing.isMissing" [class.text-slate-400]="!ing.isMissing" class="font-medium text-slate-700">
                    {{ing.name}}
                  </span>
                </div>
                @if (ing.isMissing) {
                  <button (click)="addMissing(ing)" class="text-orange-500 hover:text-orange-600 text-sm font-bold flex items-center gap-1">
                    <i class="fas fa-cart-plus"></i> Add
                  </button>
                }
              </div>
            }
          </div>
        </div>
      </main>

      <!-- Footer Controls -->
      <footer class="p-6 border-t bg-white sticky bottom-0 flex justify-between gap-4 max-w-4xl mx-auto w-full">
        <button 
          (click)="prevStep()"
          [disabled]="currentStep() === 0"
          class="flex-1 py-5 rounded-2xl font-bold bg-slate-100 text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:bg-slate-200">
          Previous
        </button>
        
        @if (currentStep() < recipe().steps.length - 1) {
          <button 
            (click)="nextStep()"
            class="flex-[2] py-5 rounded-2xl font-bold bg-slate-900 text-white shadow-xl shadow-slate-200 transition-all hover:bg-orange-500">
            Next Step
          </button>
        } @else {
          <button 
            (click)="close.emit()"
            class="flex-[2] py-5 rounded-2xl font-bold bg-green-500 text-white shadow-xl shadow-green-100 transition-all hover:bg-green-600">
            Done! Enjoy Meal
          </button>
        }
      </footer>
    </div>
  `
})
export class CookingModeComponent {
  recipe = input.required<Recipe>();
  close = output<void>();
  addToCart = output<{name: string, recipe: string}>();

  currentStep = signal(0);
  voiceEnabled = signal(true);
  progress = computed(() => ((this.currentStep() + 1) / this.recipe().steps.length) * 100);

  constructor() {
    effect(() => {
      if (this.voiceEnabled()) {
        this.speak(this.recipe().steps[this.currentStep()]);
      }
    });
  }

  nextStep() {
    if (this.currentStep() < this.recipe().steps.length - 1) {
      this.currentStep.update(s => s + 1);
    }
  }

  prevStep() {
    if (this.currentStep() > 0) {
      this.currentStep.update(s => s - 1);
    }
  }

  toggleVoice() {
    this.voiceEnabled.update(v => !v);
    if (!this.voiceEnabled()) {
      window.speechSynthesis.cancel();
    }
  }

  addMissing(ing: Ingredient) {
    this.addToCart.emit({ name: ing.name, recipe: this.recipe().name });
    ing.isMissing = false; // Mark as "handled" in local UI state
  }

  private speak(text: string) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  }
}
