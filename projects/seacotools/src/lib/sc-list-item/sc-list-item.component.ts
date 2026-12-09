import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'sc-list-item',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './sc-list-item.component.html',
})
export class ScListItemComponent {
  @Input({ required: true }) title = '';
  @Input() subtitle = '';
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
