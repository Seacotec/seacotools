import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'sc-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClasses' },
  templateUrl: './sc-panel.component.html',
})
export class ScPanelComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() scroll = true;
  @Input() padded = true;
  @Input() cssClass = '';

  baseClasses = 'flex min-h-0 flex-col rounded-sc-panel bg-sc-surface text-sm text-sc-text shadow-lg ring-1 ring-sc-ring backdrop-blur';

  get hostClasses(): string {
    return `${this.baseClasses} ${this.cssClass}`;
  }
}
