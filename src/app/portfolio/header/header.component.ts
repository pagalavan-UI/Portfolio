import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  readonly heroClips = [
    { source: 'assets/hero-ooty-3535.mp4', poster: 'assets/hero-ooty-3535.webp', label: 'Ooty at night' },
    { source: 'assets/hero-ooty-3479.mp4', poster: 'assets/hero-ooty-3479.webp', label: 'Ooty in daylight' }
  ];

  activePath = 'life';

  @HostListener('window:scroll')
  updateActivePath(): void {
    const footer = document.getElementById('contact');
    if (footer && footer.getBoundingClientRect().bottom <= window.innerHeight + 100) {
      this.activePath = 'info';
      return;
    }

    const paths = [
      { id: 'achievements', name: 'wows' },
      { id: 'about', name: 'life' },
      { id: 'work', name: 'work' },
      { id: 'home', name: 'life' }
    ];
    this.activePath = paths.find(path => (document.getElementById(path.id)?.getBoundingClientRect().top ?? Infinity) <= 160)?.name ?? 'life';
  }

  scrollToSection(id: string): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
