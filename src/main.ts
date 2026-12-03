import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, withInMemoryScrolling } from '@angular/router';
import { Journal } from './atlas/journal';

@Component({selector: 'app-root', imports: [RouterOutlet], template: '<router-outlet />'})
class App {}

bootstrapApplication(App, {providers: [provideRouter([
  {path: 'portfolio/smartdeal', loadComponent: () => import('./app/smartdeal/smartdeal.component').then(m => m.SmartdealComponent)},
  {path: 'portfolio/mobile', loadComponent: () => import('./app/mobileoverview/mobileoverview.component').then(m => m.MobileoverviewComponent)},
  {path: '**', component: Journal}
], withInMemoryScrolling({anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled'}))]}).catch(console.error);
