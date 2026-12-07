import { Component, AfterViewInit, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { AnimationService } from '../../services/animation.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements AfterViewInit, OnDestroy {

  @ViewChild('soundtrack') private soundtrack!: ElementRef<HTMLAudioElement>;

  musicPlaying = false;
  musicError = '';

  async toggleMusic(): Promise<void> {
    const audio = this.soundtrack.nativeElement;
    this.musicError = '';
    if (!audio.paused) {
      audio.pause();
      return;
    }

    audio.volume = 0.28;
    try {
      await audio.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        this.reportMusicError();
      }
    }
  }

  ngOnDestroy(): void {
    this.soundtrack?.nativeElement.pause();
  }

  reportMusicError(): void {
    this.musicPlaying = false;
    this.musicError = 'Music could not play. Try again.';
  }

  constructor(
    private animationService: AnimationService,
    private el: ElementRef
  ) {}

  ngAfterViewInit(): void {
    // Directional reveals
    const left = this.el.nativeElement.querySelector('.gsap-left');
    const right = this.el.nativeElement.querySelector('.gsap-right');
    if (left) this.animationService.revealFromLeft(left);
    if (right) this.animationService.revealFromRight(right, 0.15);

    // Animated stat counters
    const counters = this.el.nativeElement.querySelectorAll('.counter[data-target]');
    counters.forEach((el: HTMLElement) => {
      const target = parseInt(el.getAttribute('data-target') || '0', 10);
      this.animationService.animateCounter(el, target, 1.8);
    });

    // Stagger stat cards
    const cards = this.el.nativeElement.querySelectorAll('.stat-card');
    if (cards.length) this.animationService.revealStagger(Array.from(cards), 0.1);
  }

  moveCollage(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') return;

    const board = event.currentTarget as HTMLElement;
    const bounds = board.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    board.style.setProperty('--collage-x', `${x * 28}px`);
    board.style.setProperty('--collage-y', `${y * 22}px`);
  }

  resetCollage(event: PointerEvent): void {
    const board = event.currentTarget as HTMLElement;
    board.style.removeProperty('--collage-x');
    board.style.removeProperty('--collage-y');
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }
}
