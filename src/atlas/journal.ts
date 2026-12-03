import { Component, signal } from '@angular/core';
import { Landscape } from './landscape';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({selector:'app-journal', imports:[Landscape, FormsModule], templateUrl:'./journal.html'})
export class Journal {
  readonly projects = [
    {name:'Shoe Rack', kind:'Storefront', image:'Shopping.png', stack:'Angular · RxJS · TypeScript', detail:'Browse footwear, narrow the catalog by product attributes, and keep the cart in sync across screens.', link:'https://shoe-rack-nu.vercel.app/', action:'Visit storefront'},
    {name:'Smart Deal Zone', kind:'Web application', image:'product.webp', stack:'Angular · REST APIs', detail:'One workspace for organizing products, tracking stock, and following orders through a multi-vendor business.', link:'/portfolio/smartdeal', action:'Explore web features'},
    {name:'Smart Deal Zone Mobile', kind:'Android application', image:'mobile.webp', stack:'Ionic · Capacitor', detail:'Inventory, payments, and order tracking adapted for an Android touchscreen.', link:'/portfolio/mobile', action:'Explore mobile features'}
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
  readonly light = signal(localStorage.getItem('atlas-theme') === 'light');
  readonly paused = signal(false);

  moveScene(event: PointerEvent, hero: HTMLElement) {
    if (event.pointerType !== 'mouse' || this.paused() || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = hero.getBoundingClientRect();
    hero.style.setProperty('--pan', ((event.clientX - bounds.left) / bounds.width - 0.5) * 5 + 'px');
  }

  readonly sending = signal(false);
  readonly status = signal('');
  toggleTheme() { this.light.update(value => !value); localStorage.setItem('atlas-theme', this.light() ? 'light' : 'dark'); }
  async send(form: HTMLFormElement) {
    if (this.sending() || !form.reportValidity()) return;
    const fields = Object.fromEntries(new FormData(form));
    this.sending.set(true);
    this.status.set('');
    try {
      await emailjs.send('service_1jb8fo7','template_z010udo',{...fields, from_name: fields['name'], user_name: fields['name'], from_email: fields['email'], reply_to: fields['email'], to_name:'Pagalavan M.'},'e4XbnhZJVxNM1VcwS');
      this.status.set('Message sent. Thank you!'); form.reset();
    } catch { this.status.set('Delivery failed. Use the email link to reach me directly.'); }
    finally { this.sending.set(false); }
  }
}
