import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'sc-rating',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex' },
  template: `<span [class]="classes">{{ value || '-' }}</span>`,
})
export class ScRatingComponent {
  @Input() value: string | null | undefined = ''; // CII rating "A" (best) to "E" (worst); empty shows a dash
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() cssClass = '';

  private readonly sizeClasses = { sm: 'h-5 w-6 text-[11px]', md: 'h-6 w-8 text-xs', lg: 'h-8 w-8 text-sm' };

  get classes(): string {
    const letter = (this.value ?? '').toString().trim().toLowerCase();
    const tone = letter.length === 1 && 'abcde'.includes(letter) ? letter : 'none';
    return `sc-rating sc-rating--${tone} ${this.sizeClasses[this.size]} ${this.cssClass}`;
  }
}
