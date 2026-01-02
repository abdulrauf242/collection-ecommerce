import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-debug-image',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-3 bg-light">
      <h5>Image Path Test</h5>
      <p>Testing image: assets/images/product-item-1.jpg</p>
      <img src="assets/images/product-item-1.jpg" alt="Test" style="max-width: 200px;" 
           onerror="this.style.border='3px solid red'; this.alt='IMAGE NOT FOUND'; console.error('Image failed:', this.src);"
           onload="console.log('Image loaded:', this.src); this.style.border='3px solid green';">
      <p>Check browser console for image load status</p>
    </div>
  `
})
export class DebugImageComponent {}

