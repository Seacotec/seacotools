import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, forwardRef, inject, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'sc-search-input',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => ScSearchInputComponent), multi: true }],
  templateUrl: './sc-search-input.component.html',
})
export class ScSearchInputComponent implements ControlValueAccessor {
  @Input() value = '';
  @Input() placeholder = 'Search';
  @Input() cssClass = '';
  @Output() valueChange = new EventEmitter<string>();

  disabled = false;

  baseClasses =
    'h-9 w-full rounded-lg border border-gray-400 bg-gray-50 px-3 text-sm text-sc-text focus:outline-none focus:ring-2 focus:ring-sc-accent/40 dark:border-gray-600 dark:bg-gray-700 ' +
    'disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600 dark:disabled:bg-gray-500 dark:disabled:text-gray-300';

  private changeDetectorRef = inject(ChangeDetectorRef);
  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  onInput(event: Event): void {
    this.value = (event.target as HTMLInputElement).value;
    this.valueChange.emit(this.value);
    this.onChange(this.value);
  }

  writeValue(value: string | null): void {
    this.value = value ?? '';
    this.changeDetectorRef.markForCheck();
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.changeDetectorRef.markForCheck();
  }
}
