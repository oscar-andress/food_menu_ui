import { AfterViewInit, Directive, ElementRef, EventEmitter, Input, OnDestroy, Output } from '@angular/core';

@Directive({
  selector: '[appInfiniteScrollDirective]',
  standalone: true,
  host: {
    'style.display': 'block', 
    'style.height': '1px',
    'style.width': '100%',
    'style.flex-shrink': '0', 
    'style.pointer-events': 'none' 
  }
})
export class InfiniteScrollDirective implements AfterViewInit, OnDestroy {
  
  @Output() scrolled = new EventEmitter<void>();
  @Input() rootMargin: string = '100px';
  @Input() threshold: number = 0;

  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    this.setupObserver();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private setupObserver(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          this.scrolled.emit();
        }
      },
      { threshold: this.threshold, rootMargin: this.rootMargin }
    );

    setTimeout(() => {
      // Check if the element still exists (in case the user navigated away quickly)
      if (this.el.nativeElement) {
        this.observer?.observe(this.el.nativeElement);
      }
    }, 100); // A 100ms delay is usually perfect for large lists
  }
}
