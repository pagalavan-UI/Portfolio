import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  readonly heroClips = [
    { source: 'assets/hero-ooty-3535.mp4', poster: 'assets/hero-ooty-3535.webp' },
    { source: 'assets/hero-ooty-3479.mp4', poster: 'assets/hero-ooty-3479.webp' }
  ];

  activePath = 'home';

  @HostListener('window:scroll')
  updateActivePath(): void {
    const footer = document.getElementById('contact');
    if (footer && footer.getBoundingClientRect().bottom <= window.innerHeight + 100) {
      this.activePath = 'info';
      return;
    }

    const paths = [
      { id: 'stack', name: 'skills' },
      { id: 'about', name: 'life' },
      { id: 'work', name: 'work' }
    ];
    this.activePath = paths.find(path => (document.getElementById(path.id)?.getBoundingClientRect().top ?? Infinity) <= 160)?.name ?? 'home';
  }

  scrollToSection(id: string, dock: HTMLElement): void {
    const section = document.getElementById(id);
    if (!section) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dockBottom = dock.getBoundingClientRect().bottom;
    const target = section.getBoundingClientRect().top + window.scrollY - dockBottom - 16;
    window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
