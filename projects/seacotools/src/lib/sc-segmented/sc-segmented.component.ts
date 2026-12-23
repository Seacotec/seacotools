import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';

export interface ScSegmentOption<T> {
  value: T;
  label: string;
  count?: number; // small number after the label, e.g. rows per filter
  dot?: 'success' | 'warning' | 'danger' | 'info'; // colored dot before the label
}

@Component({
  selector: 'sc-segmented',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'hostClasses', role: 'radiogroup' },
  templateUrl: './sc-segmented.component.html',
})
export class ScSegmentedComponent<T = string | number> {
  @Input({ required: true }) options: ScSegmentOption<T>[] = [];
  @Input() value?: T;
  @Input() appearance: 'pill' | 'track' = 'pill'; // pill: filled buttons, track: segments inside a muted track
  @Input() cssClass = '';
  @Output() valueChange = new EventEmitter<T>();

  private readonly styles = {
    pill: {
      host: 'flex gap-1',
      base: 'flex-1 cursor-pointer rounded-full px-2 py-2 text-xs font-medium transition-colors xl:py-1',
      active: 'bg-sc-accent text-sc-accent-fg',
      idle: 'bg-sc-muted hover:bg-sc-muted-hover',
    },
    track: {
      host: 'inline-flex flex-wrap items-center gap-0.5 rounded-sc-control bg-sc-muted p-0.5',
      base: 'inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-sc-control px-3 py-1.5 text-xs font-medium transition-colors',
      active: 'bg-sc-card text-sc-text shadow-sc-card',
      idle: 'text-sc-subtle hover:text-sc-text',
    },
  };

  dotClasses = {
    success: 'bg-sc-success-fg',
    warning: 'bg-sc-warning-fg',
    danger: 'bg-sc-danger-fg',
    info: 'bg-sc-info-fg',
  };

  get baseClasses(): string {
    return this.styles[this.appearance].base;
  }

  get stateClasses(): { active: string; idle: string } {
    return this.styles[this.appearance];
  }

  get hostClasses(): string {
    return `${this.styles[this.appearance].host} ${this.cssClass}`;
  }

  select(option: ScSegmentOption<T>): void {
    this.value = option.value;
    this.valueChange.emit(option.value);
  }
}
