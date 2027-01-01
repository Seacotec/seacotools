import {ChangeDetectionStrategy, Component, EventEmitter, forwardRef, inject, Input, OnChanges, Output, SimpleChanges} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {NgSelectModule} from '@ng-select/ng-select';
import {ScErrorMessageService} from '../sc-services/sc-error-message.service';
import {createId} from '../core/utils/create-id';

@Component({
  selector: 'sc-searchable-select',
  standalone: true,
  imports: [CommonModule, NgSelectModule, ReactiveFormsModule],
  templateUrl: './sc-searchable-select.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ScSearchableSelectComponent),
      multi: true,
    }
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScSearchableSelectComponent implements ControlValueAccessor, OnChanges {

  errorMessageService = inject(ScErrorMessageService);
  control = new FormControl<any>(null);
  id = createId();

  @Input() options: any[] = [];
  @Input() label: string = '';
  @Input() placeholder: string = 'Search...';
  @Input() searchable: boolean = true; // Auto filter toggle
  @Input() groupBy: string = ''; // Property to group options by (empty = no grouping)
  @Input() displayKey: string = '';
  @Input() addTag = false;
  @Input() errors: Record<string, any> | null = null;
  @Input() showAllErrors = false;
  @Input() required = false;
  @Input() appendTo = 'body'; // the dropdown should be appended in the DOM
  @Output() searchChange = new EventEmitter<string>(); // typed text, e.g. to load the options; the form value only changes on selection

  onChange = (value: any) => {};
  onTouch = () => {};

  getLabel(option: any): string {
    if (typeof option === 'string') {
      return option; // For string arrays, simply use the string itself.
    }
    return option[this.displayKey] || ''; // For objects, use the provided key.
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['showAllErrors']) {
      this.onElTouch();
    }
  }

  onSelectionChanged(selected: any): void {
    this.onChange(selected ?? null); // ng-select reports undefined when cleared
  }

  search(value: { term: string }): void {
    if (this.searchable) {
      this.searchChange.emit(value.term);
    }
  }

  // ControlValueAccessor implementation
  writeValue(value: any): void {
    this.control.setValue(value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    if (isDisabled) this.control.disable();
    else this.control.enable();
  }

  errorKeys(errors: Record<string, any> | null): string[] {
    return errors ? Object.keys(errors) : [];
  }

  getErrorMessage(errorKey: string, errorValue: any): string {
    return this.errorMessageService.getErrorMessage(errorKey, errorValue);
  }

  onElTouch() {
    const parent  = document.getElementById(this.id);
    if (parent) {
      const elements = parent.getElementsByClassName('ng-select-container');
      if (elements.length) {
        const element = elements[0] as HTMLElement;
        element.style.borderColor = (this.errors) ? '#fb2c36' : '#99a1af';
      }
    }
  }
}
