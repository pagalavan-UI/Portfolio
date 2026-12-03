import { Component, signal } from '@angular/core';
import { Landscape } from './landscape';

@Component({selector:'app-journal', imports:[Landscape], templateUrl:'./journal.html'})
export class Journal {
  // Daily levels from GitHub's public contribution calendar, through 2026-12-31.
  readonly contributionLevels = '00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000442001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000'.split('');
  readonly projects = [
    {name:'Shoe Rack', kind:'Storefront', image:'Shopping.png', stack:'Angular · RxJS · TypeScript', detail:'Browse footwear, narrow the catalog by product attributes, and keep the cart in sync across screens.', link:'https://shoe-rack-nu.vercel.app/', action:'Visit storefront'},
    {name:'Smart Deal Zone', kind:'Web application', image:'product.webp', stack:'Angular · REST APIs', detail:'One workspace for organizing products, tracking stock, and following orders through a multi-vendor business.', link:'/portfolio/smartdeal', action:'Explore web features'},
    {name:'Smart Deal Zone Mobile', kind:'Android application', image:'mobile.webp', stack:'Ionic · Capacitor', detail:'Inventory, payments, and order tracking adapted for an Android touchscreen.', link:'/portfolio/mobile', action:'Explore mobile features'},
    {name:'This portfolio', kind:'Creative development', image:'ghats.webp', stack:'Angular · CSS motion', detail:'An illustrated field journal with an interactive toolkit, keyboard navigation, and a reduced-motion scene.', link:'https://github.com/pagalavan-UI/Portfolio/tree/feat/portfolio-redesign', action:'Explore the code'}
  ];
  readonly tools = [
    {name:'Angular', use:'Reusable components and reactive forms for business workflows.'},
    {name:'RxJS', use:'Reactive state keeps the Shoe Rack cart in sync across views.'},
    {name:'TypeScript', use:'Typed models connect components to product and order data.'},
    {name:'Ionic', use:'Touch-friendly screens for the Smart Deal Zone companion app.'},
    {name:'Capacitor', use:'A native Android container for the mobile application.'},
    {name:'REST APIs', use:'Connect inventory and order interfaces to business data.'}
  ];
  readonly tool = signal(this.tools[0]);
  readonly light = signal(localStorage.getItem('atlas-theme') !== 'dark');
  readonly paused = signal(false);

  moveScene(event: PointerEvent, hero: HTMLElement) {
    if (event.pointerType !== 'mouse' || this.paused() || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = hero.getBoundingClientRect();
    hero.style.setProperty('--pan', ((event.clientX - bounds.left) / bounds.width - 0.5) * 5 + 'px');
  }

  toggleTheme() { this.light.update(value => !value); localStorage.setItem('atlas-theme', this.light() ? 'light' : 'dark'); }
}
