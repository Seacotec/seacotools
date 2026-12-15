import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'sc-list-item',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // A static title="..." would stay on the host as a native tooltip.
  host: { class: 'block', '[attr.title]': 'null' },
  templateUrl: './sc-list-item.component.html',
})
export class ScListItemComponent {
  @Input({ required: true }) title = '';
  @Input() subtitle = '';
  @Input() titleSuffix = ''; // small text right after the title, e.g. a port code
  @Input() meta = '';
  @Input() selected = false;
  @Input() cssClass = '';

  baseClasses =
    'flex w-full cursor-pointer items-start gap-2 rounded-lg px-2 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-sc-accent xl:py-1.5';

  stateClasses = {
    selected: 'bg-sc-accent-soft',
    idle: 'hover:bg-sc-muted',
  };
}
