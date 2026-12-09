import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';

export interface ScSegmentOption<T> {
  value: T;
  label: string;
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
  @Input() cssClass = '';
  @Output() valueChange = new EventEmitter<T>();

  baseClasses = 'flex-1 cursor-pointer rounded-full px-2 py-2 text-xs font-medium transition-colors xl:py-1';

  stateClasses = {
    active: 'bg-sc-accent text-sc-accent-fg',
    idle: 'bg-sc-muted hover:bg-sc-muted-hover',
  };

  get hostClasses(): string {
    return `flex gap-1 ${this.cssClass}`;
  }

  select(option: ScSegmentOption<T>): void {
    this.value = option.value;
    this.valueChange.emit(option.value);
  }
}
