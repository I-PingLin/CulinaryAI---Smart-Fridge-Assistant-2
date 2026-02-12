
import { Component, output, signal, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-camera-capture',
  standalone: true,
  template: `
    <div class="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-xl border border-slate-100 transition-all hover:shadow-2xl">
      @if (!previewUrl()) {
        <div class="text-center">
          <div class="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i class="fas fa-camera text-4xl text-orange-500"></i>
          </div>
          <h2 class="text-2xl font-bold text-slate-800 mb-2">Snap Your Fridge</h2>
          <p class="text-slate-500 mb-8 max-w-xs">Show me what's inside, and I'll suggest the perfect meal.</p>
          
          <div class="flex flex-col gap-3">
            <button 
              (click)="fileInput.click()"
              class="px-8 py-4 bg-orange-500 text-white rounded-2xl font-semibold shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all flex items-center justify-center gap-3">
              <i class="fas fa-upload"></i>
              Upload Photo
            </button>
            <input #fileInput type="file" accept="image/*" class="hidden" (change)="handleFile($event)">
          </div>
        </div>
      } @else {
        <div class="relative w-full max-w-md overflow-hidden rounded-2xl border-4 border-orange-100 shadow-lg">
          <img [src]="previewUrl()" class="w-full h-auto object-cover max-h-[400px]" alt="Fridge Preview">
          <button 
            (click)="previewUrl.set(null)"
            class="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-slate-800 hover:bg-white transition-colors">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="mt-8 flex gap-4">
          <button 
            (click)="analyze()"
            class="px-10 py-4 bg-green-500 text-white rounded-2xl font-bold shadow-lg shadow-green-200 hover:bg-green-600 transition-all">
            Analyze Ingredients
          </button>
        </div>
      }
    </div>
  `
})
export class CameraCaptureComponent {
  previewUrl = signal<string | null>(null);
  base64Data = signal<string | null>(null);
  imageCaptured = output<string>();

  handleFile(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewUrl.set(e.target.result);
        const base64 = e.target.result.split(',')[1];
        this.base64Data.set(base64);
      };
      reader.readAsDataURL(file);
    }
  }

  analyze() {
    const data = this.base64Data();
    if (data) {
      this.imageCaptured.emit(data);
    }
  }
}
