import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'sc-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // A static title="..." would stay on the host as a native tooltip.
  host: { '[class]': 'hostClasses', '[attr.title]': 'null' },
  templateUrl: './sc-panel.component.html',
})
export class ScPanelComponent {
  @Input() title = '';
  @Input() titleSuffix = ''; // muted text on the title line, e.g. a port code
  @Input() titleBadge: string | number | null = null; // count pill right after the title, e.g. 185
  @Input() subtitle = '';
  @Input() headerAlign: 'baseline' | 'center' = 'baseline'; // center for headers with an icon or buttons
  @Input() headerDivider = false; // line under the header row
  @Input() scroll = true;
  @Input() padded = true;
  @Input() cssClass = '';

  baseClasses = 'flex min-h-0 flex-col rounded-sc-panel bg-sc-surface text-sm text-sc-text shadow-lg ring-1 ring-sc-ring backdrop-blur';

  get hostClasses(): string {
    return `${this.baseClasses} ${this.cssClass}`;
  }
}
