import { Component, AfterViewInit, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { AnimationService } from '../../services/animation.service';

interface PiecePosition {
  x: number;
  y: number;
}

interface PieceDrag {
  piece: HTMLElement;
  pointerId: number;
  start: PiecePosition;
  origin: PiecePosition;
  bounds: DOMRect;
  moved: boolean;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements AfterViewInit, OnDestroy {

  @ViewChild('soundtrack') private soundtrack!: ElementRef<HTMLAudioElement>;

  private readonly piecePositions = new WeakMap<HTMLElement, PiecePosition>();
  private heldPiece?: PieceDrag;
  private pieceLayer = 0;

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

  pickUpPiece(event: PointerEvent): void {
    if (this.heldPiece || !event.isPrimary || event.button !== 0 || !(event.target instanceof Element)) return;

    const piece = event.target.closest<HTMLElement>('[data-collage-piece]');
    if (!piece) return;

    event.preventDefault();
    piece.setPointerCapture(event.pointerId);
    this.heldPiece = {
      piece,
      pointerId: event.pointerId,
      start: { x: event.clientX, y: event.clientY },
      origin: this.piecePositions.get(piece) ?? { x: 0, y: 0 },
      bounds: piece.getBoundingClientRect(),
      moved: false
    };
    piece.style.zIndex = String(++this.pieceLayer);
    piece.classList.add('is-held');
  }

  movePiece(event: PointerEvent): void {
    const drag = this.heldPiece;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const x = event.clientX - drag.start.x;
    const y = event.clientY - drag.start.y;
    if (!drag.moved && Math.hypot(x, y) < 4) return;

    drag.moved = true;
    this.positionPiece(drag.piece, { x: drag.origin.x + x, y: drag.origin.y + y });
  }

  dropPiece(event: PointerEvent): void {
    const drag = this.heldPiece;
    if (!drag || drag.pointerId !== event.pointerId || !(event.currentTarget instanceof HTMLElement)) return;

    this.movePiece(event);
    const board = event.currentTarget;
    const { left, right, top, bottom } = board.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (clientX < left || clientX > right || clientY < top || clientY > bottom) {
      this.cancelDrag(event);
      return;
    }

    if (drag.moved) {
      const target = document.elementsFromPoint(clientX, clientY)
        .map(element => element.closest<HTMLElement>('[data-collage-piece]'))
        .find(piece => piece && piece !== drag.piece && board.contains(piece));
      if (target) {
        const targetBounds = target.getBoundingClientRect();
        const x = targetBounds.left + targetBounds.width / 2 - (drag.bounds.left + drag.bounds.width / 2);
        const y = targetBounds.top + targetBounds.height / 2 - (drag.bounds.top + drag.bounds.height / 2);
        const targetPosition = this.piecePositions.get(target) ?? { x: 0, y: 0 };

        this.positionPiece(target, { x: targetPosition.x - x, y: targetPosition.y - y });
        this.positionPiece(drag.piece, { x: drag.origin.x + x, y: drag.origin.y + y });
      }
    }

    this.releasePiece(drag);
  }

  cancelDrag(event: PointerEvent): void {
    const drag = this.heldPiece;
    if (!drag || drag.pointerId !== event.pointerId) return;

    this.positionPiece(drag.piece, drag.origin);
    this.releasePiece(drag);
  }

  private positionPiece(piece: HTMLElement, position: PiecePosition): void {
    this.piecePositions.set(piece, position);
    piece.style.setProperty('--piece-x', position.x + 'px');
    piece.style.setProperty('--piece-y', position.y + 'px');
  }

  private releasePiece(drag: PieceDrag): void {
    this.heldPiece = undefined;
    drag.piece.classList.remove('is-held');
    if (drag.piece.hasPointerCapture(drag.pointerId)) drag.piece.releasePointerCapture(drag.pointerId);
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }
}
