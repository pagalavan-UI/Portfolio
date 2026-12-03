import { Component } from '@angular/core';

@Component({
  selector: 'app-landscape',
  host: { 'aria-hidden': 'true' },
  template: `
    <img class="panorama" src="assets/ghats.webp" alt="" fetchpriority="high" width="1440" height="480">
    <div class="mist"></div>
    <div class="lights">
      @for (light of lanterns; track $index) {
        <i [style.left.%]="light.x" [style.top.%]="light.y" [style.animation-delay]="light.delay"></i>
      }
    </div>`,
  styleUrl: './landscape.css'
})
export class Landscape {
  readonly lanterns = Array.from({length: 18}, (_, i) => ({
    x: (13 + i * 37) % 99, y: 46 + (i * 17) % 50, delay: -i * 1.7 + 's'
  }));
}
