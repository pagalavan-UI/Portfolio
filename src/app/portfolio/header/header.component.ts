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
      route: '/portfolio/smartdeal'
    },
    {
      name: 'Smart Deal Zone for Android',
      category: 'Business automation · Mobile',
      description: 'A companion Android app with workflows for inventory, order tracking, and reporting.',
      image: 'assets/mobile.webp',
      alt: 'Preview of the Smart Deal Zone mobile experience',
      technologies: ['Ionic', 'Capacitor', 'Android'],
      route: '/portfolio/mobile',
      mobile: true
    }
  ];

  readonly skills = [
    {
      title: 'Angular & frontend',
      description: 'Reusable components, reactive state, and responsive interfaces.',
      tools: ['Angular', 'TypeScript', 'RxJS', 'JavaScript', 'HTML', 'SCSS']
    },
    {
      title: 'Mobile development',
      description: 'Cross-platform interfaces and Android integration.',
      tools: ['Ionic', 'Capacitor', 'Android']
    },
    {
      title: 'Integration & delivery',
      description: 'API integrations, version control, and deployment workflows.',
      tools: ['REST APIs', 'Swagger', 'Git', 'GitHub', 'CI/CD']
    }
  ];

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
