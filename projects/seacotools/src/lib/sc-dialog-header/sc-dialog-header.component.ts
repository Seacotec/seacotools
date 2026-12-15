import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { ScIconComponent } from '../sc-icon/sc-icon.component';

@Component({
  selector: 'sc-dialog-header',
  imports: [NgClass, ScIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // A static title="..." would stay on the host as a native tooltip.
  host: { class: 'block', '[attr.title]': 'null' },
  templateUrl: './sc-dialog-header.component.html',
})
export class ScDialogHeaderComponent {
  @Input({ required: true }) title = '';
  @Input() subtitle = '';
  @Input() icon = '';
  @Input() cssClass = '';
  @Output() closeClick = new EventEmitter<void>();

  baseClasses =
    'mb-4 flex items-center justify-between gap-4 overflow-hidden rounded-sc-panel border border-sc-info-bg bg-linear-to-r from-sc-accent-soft to-sc-accent-soft/40 px-6 py-2 shadow-[0_18px_40px_rgba(15,23,42,0.08)]';

  closeButtonClasses =
    'cursor-pointer inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sc-surface text-sc-subtle shadow-sm ring-1 ring-sc-ring transition hover:text-sc-text';
}
