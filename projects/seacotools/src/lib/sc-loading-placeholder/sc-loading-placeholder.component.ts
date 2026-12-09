import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'sc-loading-placeholder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClasses', 'aria-busy': 'true' },
  templateUrl: './sc-loading-placeholder.component.html',
})
export class ScLoadingPlaceholderComponent {
  @Input() lines = 3;
  @Input() cssClass = '';

  baseClasses = 'flex flex-col gap-2 p-2';
  lineClasses = 'h-4 animate-pulse rounded bg-sc-muted';

  get hostClasses(): string {
    return `${this.baseClasses} ${this.cssClass}`;
  }

  get lineIndexes(): number[] {
    return Array.from({ length: this.lines }, (unused, index) => index);
  }
}
