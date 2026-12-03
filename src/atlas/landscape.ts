import { AfterViewInit, Component, ElementRef, inject } from '@angular/core';

@Component({
  selector: 'app-landscape',
  template: `
    <div class="sky"><canvas width="800" height="360"></canvas></div>
    <div class="aurora"></div>
    <div class="meteor"></div>
    @for (layer of layers; track layer) {
      <div class="ridge" [style.--depth]="layer + 1">
        <canvas width="800" height="360"></canvas>
      </div>
    }
    <div class="lights">
      @for (light of lanterns; track $index) {
        <i [style.left.%]="light.x" [style.top.%]="light.y"
           [style.--delay]="light.delay + 's'" [style.--size]="light.size + 'px'"></i>
      }
    </div>`,
  host: {'aria-hidden': 'true'},
  styleUrl: './landscape.css'
})
export class Landscape implements AfterViewInit {
  private readonly host = inject(ElementRef<HTMLElement>);
  readonly layers = [0, 1, 2, 3, 4];
  readonly lanterns = Array.from({length: 13}, (_, i) => ({
    x: 43 + (i * 17) % 54, y: 24 + (i * 13) % 62,
    delay: -i * 2.3, size: 3 + (i * 7) % 11
  }));

  ngAfterViewInit() {
    const canvases = this.host.nativeElement.querySelectorAll('canvas');
    let ctx = canvases[0].getContext('2d');
    if (!ctx) return;
    let seed = 81;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const sky = ctx.createLinearGradient(0, 0, 0, 360);
    sky.addColorStop(0, '#101636');
    sky.addColorStop(.48, '#504367');
    sky.addColorStop(.74, '#dd8d81');
    sky.addColorStop(1, '#ffc784');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 800, 360);
    for (let i = 0; i < 190; i++) {
      ctx.fillStyle = 'rgba(255,240,214,' + (.25 + random() * .7) + ')';
      ctx.fillRect(random() * 800, random() * 180, 1, 1);
    }
    ctx.fillStyle = '#ffdeae';
    ctx.beginPath();
    ctx.arc(625, 165, 38, 0, Math.PI * 2);
    ctx.fill();
    for (let layer = 0; layer < 4; layer++) {
      ctx = canvases[layer + 1].getContext('2d')!;
      ctx.fillStyle = ['#706583','#4c546f','#284457','#112e3b'][layer];
      ctx.beginPath();
      ctx.moveTo(0, 360);
      for (let x = 0; x <= 805; x += 5) {
        const ridge = Math.sin(x / 63 + layer * 4) * 22 + Math.cos(x / 43 + layer) * 14 + Math.sin(x / 160) * 19;
        ctx.lineTo(x, 205 + layer * 26 + ridge + random() * 3);
      }
      ctx.lineTo(805, 360);
      ctx.fill();
    }
    ctx = canvases[5].getContext('2d')!;
    for (let x = -8; x < 810; x += 3 + random() * 5) {
      const ground = 345 - 17 * Math.cos(x / 100);
      const height = 15 + random() * 32 + 15 * Math.cos(x / 100);
      ctx.fillStyle = '#091e26';
      ctx.fillRect(x, ground - height / 2, 2, 65);
      for (let tier = 0; tier < 3; tier++) {
        const y = ground - height + tier * height * .19;
        const spread = height * (.085 + tier * .045);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - spread, y + height * .49);
        ctx.lineTo(x + spread, y + height * .49);
        ctx.fill();
      }
      ctx.fillRect(x - 5, ground, 12, 65);
    }
  }
}
