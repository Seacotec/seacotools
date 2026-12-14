import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'sc-dialog-card',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './sc-dialog-card.component.html',
})
export class ScDialogCardComponent {
  @Input() cssClass = '';

  baseClasses = 'rounded-sc-panel border border-sc-border bg-sc-field p-4 text-sm text-sc-text';
}
