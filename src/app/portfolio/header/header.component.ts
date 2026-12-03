import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  readonly resume = 'assets/Pagalavan_M_Angular_Developer_Resume.pdf';
  readonly sections = [
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];
  activeSection = '';

  readonly projects = [
    {
      name: 'Shoe Rack',
      category: 'E-commerce · Web',
      description: 'A footwear storefront with product filters and a shopping cart that updates as you shop.',
      image: 'assets/Shopping.png',
      alt: 'Shoe Rack storefront preview',
      technologies: ['Angular', 'TypeScript', 'RxJS'],
      notes: 'Product filters narrow the catalog by multiple attributes. An RxJS store keeps cart state in sync across the storefront.',
      live: 'https://shoe-rack-nu.vercel.app/'
    },
    {
      name: 'Smart Deal Zone',
      category: 'Business automation · Web',
      description: 'A business platform for managing products, inventory, and orders.',
      image: 'assets/product.webp',
      alt: 'Smart Deal Zone product management preview',
      technologies: ['Angular', 'TypeScript', 'REST APIs'],
      notes: 'Inventory screens let users create and categorize products and track stock across their catalog.',
      route: '/portfolio/smartdeal'
    },
    {
      name: 'Smart Deal Zone for Android',
      category: 'Business automation · Mobile',
      description: 'A companion Android app with workflows for inventory, order tracking, and reporting.',
      image: 'assets/mobile.webp',
      alt: 'Preview of the Smart Deal Zone mobile experience',
      technologies: ['Ionic', 'Capacitor', 'Android'],
      notes: 'Ionic and Capacitor bring business workflows to Android, including stock tracking, order status, and reports.',
      route: '/portfolio/mobile',
      mobile: true
    }
  ];

  readonly tools = [
    { name: 'Angular', description: 'I build reusable UI components and responsive screens for storefronts and business workflows.' },
    { name: 'TypeScript', description: 'I type component inputs, API responses, and application state so changes are easier to maintain.' },
    { name: 'RxJS', description: 'I use reactive streams to keep UI state in sync, including the Shoe Rack shopping cart.' },
    { name: 'Ionic', description: 'I use Ionic components to build business interfaces that work well on Android touchscreens.' },
    { name: 'Capacitor', description: 'I use Capacitor to package web interfaces for Android and connect them to native capabilities.' },
    { name: 'REST APIs', description: 'I connect frontend screens to application data for workflows such as product and order management.' },
    { name: 'HTML & SCSS', description: 'I use semantic markup and responsive styles to organize interfaces across screen sizes.' },
    { name: 'Git', description: 'I use Git to manage changes and GitHub to share and review project code.' }
  ];

  selectedTool = this.tools[0];

  @HostListener('window:scroll')
  updateActiveSection(): void {
    const position = window.innerHeight * 0.4;
    const current = [...this.sections].reverse().find(({ id }) => {
      const section = document.getElementById(id);
      return section && section.getBoundingClientRect().top <= position;
    });
    this.activeSection = current?.id ?? '';
  }
}
