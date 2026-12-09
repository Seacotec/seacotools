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
    'w-full rounded-lg border border-sc-field-border bg-sc-field px-2 py-2 text-sm text-sc-text focus:outline-none focus:ring-2 focus:ring-sc-accent/40 disabled:opacity-50 xl:py-1.5';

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
