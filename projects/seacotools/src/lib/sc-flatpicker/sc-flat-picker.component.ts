import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  ElementRef,
  forwardRef,
  inject,
  input,
  Input,
  OnChanges,
  OnDestroy, signal,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule} from '@angular/forms';
import flatpickr from 'flatpickr';
import {CommonModule} from '@angular/common';
import {Instance} from 'flatpickr/dist/types/instance';
import {DateOption, Options} from 'flatpickr/dist/types/options';
import confirmDatePlugin from 'flatpickr/dist/plugins/confirmDate/confirmDate';
import {ScErrorMessageService} from '../sc-services/sc-error-message.service';


@Component({
  selector: 'sc-flatpicker',
  templateUrl: './sc-flat-picker.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ScFlatPickerComponent),
      multi: true,
    },
  ],
})
export class ScFlatPickerComponent implements AfterViewInit, ControlValueAccessor, OnChanges, OnDestroy{

  errorMessageService = inject(ScErrorMessageService);

  /** Whether the input is required. */
  @Input() required: boolean = false;

  /** Label for the input field. */
  @Input() label: string = '';

  /** Errors object for validation feedback. */
  errors = input<Record<string, boolean> | null>(null);

  /** Flatpickr options passed from the user. */
  @Input() options: Partial<Options> = {};
  @Input() minDate: string | number = '';
  @Input() maxDate: string | number = '';
  borderColorClass = input('border-gray-400 dark:border-gray-600');
  bgColorClass = input('bg-gray-50 dark:bg-gray-700');

  /**
   * Timezone handling: 'local' or 'utc'.
   * Default: 'local'
   */
  @Input() timezone: 'local' | 'utc' = 'local';
  showAllErrors = input(false);

  /** Tracks whether the input field has been touched. */
  touched = signal(false);

  /** Input element reference for Flatpickr. */
  @ViewChild('myDatepicker') myDatepicker!: ElementRef<HTMLInputElement>;

  /** Flatpickr instance for the date picker. */
  private datePicker?: Instance;

  /** Callback for when the value changes. */
  private onChange: (value: string | null) => void = () => {};

  /** Callback for when the input field is touched. */
  protected onTouch: () => void = () => {};

  /** Placeholder text for the input field. */
  @Input() placeholder: string = '';

  /** Whether the input element is disabled. */
  private disabled = false;
  private date?: Date;
  /** Value flatpickr refused for falling outside the current minDate/maxDate; replayed when the range moves. */
  private rejectedDate?: Date;
  /** Text of the field when it last matched the form value. */
  private syncedText = '';

  computedClasses = computed(() => {
    const borderColorClass = this.borderColorClass();
    const bgColorClass = this.bgColorClass();
    const defaultClasses = 'outline-none text-sm disabled:text-gray-600 disabled:bg-gray-300 dark:placeholder:text-gray-300 ' +
      'dark:disabled:bg-gray-500 dark:text-gray-100 dark:disabled:text-gray-300 w-full px-3 border rounded-lg ' +
      'focus:border-indigo-500 h-9 placeholder-gray-500 placeholder-opacity-70';
    if (this.errors() && (this.touched() || this.showAllErrors())) {
      return defaultClasses + ' border-red-500 dark:border-red-400 ' + bgColorClass;
    } else {
      return `${defaultClasses} ${borderColorClass} ${bgColorClass}`;
    }
  });

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (this.datePicker) {
      const minDateChanged = !!changes['minDate'] && changes['minDate'].currentValue !== undefined;
      const maxDateChanged = !!changes['maxDate'] && changes['maxDate'].currentValue !== undefined;

      if (minDateChanged) {
        const resolvedMinDate = this.getResolvedDate(this.minDate);
        this.datePicker.set('minDate', resolvedMinDate);
      }

      if (maxDateChanged) {
        const resolvedMaxDate = this.getResolvedDate(this.maxDate);
        this.datePicker.set('maxDate', resolvedMaxDate);
      }

      // Replay a value the old range rejected, so range and value can arrive in any order.
      if ((minDateChanged || maxDateChanged) && this.rejectedDate) {
        this.setPickerDate(this.rejectedDate);
      }
      if (minDateChanged || maxDateChanged) this.syncText();
    }
  }

  ngAfterViewInit(): void {
    const plugins = [];
    // Add Plugin for "Time Confirmation" if time is enabled
    if (this.options?.enableTime) {
      plugins.push(
        confirmDatePlugin({
          confirmText: 'OKAY',
          showAlways: true,
          confirmIcon: '',
        })
      );
    }

    // Handle timezone-specific options
    const formattedOptions: Partial<Options> = {
      ...this.options, // Keep user-provided options
      allowInput: true,
      dateFormat: this.options?.dateFormat ?? (this.options?.enableTime ? 'Y-m-d H:i' : 'Y-m-d'),
      minDate: this.getResolvedDate(this.minDate), // Convert minDate to string
      maxDate: this.getResolvedDate(this.maxDate), // Convert maxDate to string
      defaultDate: this.date,
      time_24hr: true,
      plugins: plugins,
      onChange: (value: Date[]) => this.emitValue(value),
      // flatpickr calls onClose before onChange when a day is picked, so check once it has finished.
      onClose: [() => Promise.resolve().then(() => this.emitTypedText()), ...[this.options?.onClose ?? []].flat()],
    };
    // Initialize Flatpickr
    this.datePicker = flatpickr(this.myDatepicker.nativeElement, formattedOptions);
    this.syncText();

    // `defaultDate` goes through the same range check, so it can be rejected just as well.
    if (this.date && this.datePicker.selectedDates.length === 0) {
      this.rejectedDate = this.date;
    }

    // Handle disabled state
    if (this.disabled && this.datePicker) {
      this.datePicker._input.disabled = true;
      this.cdr.detectChanges();
    }
  }

  // Sends the selected date to the form.
  private emitValue(value: Date[]): void {
    this.syncText();
    this.rejectedDate = undefined; // the user chose something else
    if (value && value.length) {
      let selectedDate = value[0];
      if (this.timezone === 'utc') {
        const offset = selectedDate.getTimezoneOffset() * 60 * 1000; // offset in milliseconds
        selectedDate = new Date(selectedDate.getTime() - offset);
      }
      this.onChange(selectedDate.toISOString());
    } else {
      this.onChange(null);
    }
  }

  /**
   * A click outside applies the typed text without calling onChange. Compares the text and not the date:
   * the text of an untouched field can hold less than the value, e.g. no time.
   */
  private emitTypedText(): void {
    if (this.datePicker?._input && this.datePicker._input.value !== this.syncedText) {
      this.emitValue(this.datePicker.selectedDates);
    }
  }

  private syncText(): void {
    this.syncedText = this.datePicker?._input.value ?? '';
  }

  /**
   * Resolves the `defaultDate` option based on the timezone.
   */
  private getResolvedDate(date: DateOption | DateOption[] | undefined): Date | undefined {
    const dateString = this.overrideDate(date);
    if (!dateString) return undefined;
    return this.handleTimeZone(dateString);
  }


  /**
   * Handles incoming date strings for setting the Flatpickr date.
   * Respects the configured timezone (UTC or local).
   */
  writeValue(dateString: string | null): void {
    if (!dateString) {
      this.date = undefined;
      this.rejectedDate = undefined;
      this.datePicker?.clear();
      return;
    }
    const date = this.handleTimeZone(dateString);
    if (!date) return;

    this.date = date;
    if (this.datePicker) {
      this.setPickerDate(date);
    }
    // Before ngAfterViewInit the value reaches flatpickr as `defaultDate`.
  }

  // Writes a date into flatpickr and records whether it was accepted.
  private setPickerDate(date: Date): void {
    if (!this.datePicker) return;
    this.datePicker.setDate(date);
    this.rejectedDate = this.datePicker.selectedDates.length === 0 ? date : undefined;
    this.syncText();
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouch = () => {
      this.touched.set(true);
      this.cdr.detectChanges(); // Trigger change detection
      fn();
    };
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disabled = isDisabled;
    if (this.datePicker) {
      this.datePicker._input.disabled = isDisabled;
      this.cdr.detectChanges();
    }
  }

  private handleTimeZone(dateString: string) {
    let date = new Date(dateString);
    if (isNaN(date.getTime())) {
      console.error('Invalid date:', dateString);
      return undefined;
    }
    if (this.timezone === 'utc') {
      // Subtract UTC offset to align the default date with UTC
      const offset = date.getTimezoneOffset() * 60 * 1000; // offset in milliseconds
      return new Date(date.getTime() + offset);
    }
    return date;
  }

  /**
   * Ensures the defaultDate passed to Flatpickr is converted to a string.
   */
  private overrideDate(defaultDate: any): string | undefined {
    if (!defaultDate) {
      return undefined;
    }

    if (typeof defaultDate === 'string') {
      // Ensure it's already a string
      return defaultDate;
    }

    if (typeof defaultDate === 'number' && !isNaN(defaultDate)) {
      // Accept epoch milliseconds
      return new Date(defaultDate).toISOString();
    }

    if (defaultDate instanceof Date && !isNaN(defaultDate.getTime())) {
      // Convert Date object to ISO string
      return defaultDate.toISOString();
    }

    console.error('Invalid defaultDate provided:', defaultDate);
    return undefined;
  }

  errorKeys(errors: Record<string, any> | null): string[] {
    return errors ? Object.keys(errors) : [];
  }

  getErrorMessage(errorKey: string, errorValue: any): string {
    return this.errorMessageService.getErrorMessage(errorKey, errorValue);
  }

  ngOnDestroy(): void {
    if (this.datePicker) {
      this.datePicker.destroy();
    }
  }

}
