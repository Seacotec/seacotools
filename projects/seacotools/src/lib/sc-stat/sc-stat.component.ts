import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'sc-stat',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // A static title="..." would stay on the host as a native tooltip. Use tp="..." for a tooltip.
  host: { class: 'block', '[attr.title]': 'null' },
  templateUrl: './sc-stat.component.html',
})
export class ScStatComponent {
  @Input({ required: true }) label = '';
  @Input() value: string | number | null | undefined = ''; // already formatted, e.g. "1,234.5 t"
  @Input() loading = false; // shows a grey bar in place of the value
  @Input() valueClass = ''; // replaces the value color, e.g. "text-sc-danger-fg"
  @Input() cssClass = '';
}
