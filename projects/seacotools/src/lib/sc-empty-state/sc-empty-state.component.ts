import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'sc-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // A static title="..." would stay on the host as a native tooltip.
  host: { '[class]': 'hostClasses', '[attr.title]': 'null' },
  templateUrl: './sc-empty-state.component.html',
})
export class ScEmptyStateComponent {
  @Input({ required: true }) title = '';
  @Input() description = '';
  @Input() cssClass = '';

  baseClasses = 'flex flex-col items-center justify-center gap-1 p-6 text-center';

  get hostClasses(): string {
    return `${this.baseClasses} ${this.cssClass}`;
  }
}
