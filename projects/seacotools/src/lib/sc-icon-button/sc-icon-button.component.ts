import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { ScIconComponent } from '../sc-icon/sc-icon.component';

export type ScIconButtonTone = 'accent' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'sc-icon-button',
  imports: [NgClass, ScIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // A static title="..." would stay on the host as a native tooltip.
  host: { class: 'inline-flex', '[attr.title]': 'null' },
  templateUrl: './sc-icon-button.component.html',
})
export class ScIconButtonComponent {
  @Input({ required: true }) icon = '';
  @Input({ required: true }) label = ''; // accessible name, use tp="..." on the host for a tooltip
  @Input() tone: ScIconButtonTone = 'accent'; // hover colour
  @Input() size: 'sm' | 'md' = 'sm';
  @Input() disabled = false;
  @Input() cssClass = '';
  @Output() buttonClick = new EventEmitter<MouseEvent>();

  baseClasses =
    'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-sc-muted text-sc-subtle ring-1 ring-sc-border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-accent/40 disabled:cursor-not-allowed disabled:opacity-50';

  toneClasses: Record<ScIconButtonTone, string> = {
    accent: 'enabled:hover:bg-sc-accent enabled:hover:text-sc-accent-fg',
    success: 'enabled:hover:bg-sc-success-solid enabled:hover:text-sc-success-solid-fg',
    warning: 'enabled:hover:bg-sc-warning-solid enabled:hover:text-sc-warning-solid-fg',
    danger: 'enabled:hover:bg-sc-danger-solid enabled:hover:text-sc-danger-solid-fg',
  };

  sizeClasses: Record<string, string> = { sm: 'h-8 w-8', md: 'h-9 w-9' };
}
