import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

export interface ScTabOption<T> {
  value: T;
  label: string;
  count?: number | null; // optional number after the label
}

@Component({
  selector: 'sc-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './sc-tabs.component.html',
})
export class ScTabsComponent<T = string | number> {
  @Input({ required: true }) options: ScTabOption<T>[] = [];
  @Input() value?: T;
  @Input() ariaLabel = 'Tabs';
  @Input() cssClass = '';
  @Output() valueChange = new EventEmitter<T>();

  baseClasses = 'inline-block cursor-pointer rounded-t-lg border-b-2 px-3 py-2 text-sm font-medium transition-colors';
  stateClasses = {
    active: 'border-sc-primary text-sc-primary-soft-fg',
    idle: 'border-transparent text-sc-subtle hover:bg-sc-muted hover:text-sc-text',
  };

  select(option: ScTabOption<T>): void {
    this.value = option.value;
    this.valueChange.emit(option.value);
  }
}
