import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'sc-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block' },
  templateUrl: './sc-chip.component.html',
})
export class ScChipComponent {
  @Input() selected = false;
  @Input() tone: 'primary' | 'warning' = 'primary'; // color when selected
  @Input() shape: 'pill' | 'rounded' = 'pill'; // pill for filters, rounded for on/off options
  @Input() disabled = false;
  @Input() cssClass = '';
  @Output() chipClick = new EventEmitter<MouseEvent>();

  baseClasses =
    'inline-flex cursor-pointer items-center gap-1.5 border text-xs font-medium whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-primary/40 disabled:cursor-not-allowed disabled:opacity-50';

  shapeClasses = { pill: 'rounded-full px-3 py-1', rounded: 'rounded-sc-control px-2.5 py-1.5' };

  idleClasses = 'border-sc-border bg-sc-card text-sc-subtle hover:bg-sc-muted';
  selectedClasses = {
    primary: 'border-sc-primary-ring bg-sc-primary-soft text-sc-primary-soft-fg',
    warning: 'border-transparent bg-sc-warning-bg text-sc-warning-fg',
  };

  get classes(): string {
    const state = this.selected ? this.selectedClasses[this.tone] : this.idleClasses;
    return `${this.baseClasses} ${this.shapeClasses[this.shape]} ${state} ${this.cssClass}`;
  }
}
