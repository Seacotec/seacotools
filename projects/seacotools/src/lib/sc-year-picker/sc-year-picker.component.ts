import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ScIconComponent } from '../sc-icon/sc-icon.component';

@Component({
  selector: 'sc-year-picker',
  imports: [ScIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './sc-year-picker.component.html',
})
export class ScYearPickerComponent {
  @Input({ required: true }) year = new Date().getFullYear();
  @Input() minYear: number | null = null;
  @Input() maxYear = new Date().getFullYear(); // normally the current year
  @Input() rangeLabel = 'Date range'; // caption above the optional range fields
  @Input() cssClass = '';
  @Output() yearChange = new EventEmitter<number>();

  buttonClasses =
    'inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-sc-subtle transition-colors hover:bg-sc-muted hover:text-sc-text focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-primary/40 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent';

  get canGoBack(): boolean {
    return this.minYear === null || this.year > this.minYear;
  }

  get canGoForward(): boolean {
    return this.year < this.maxYear;
  }

  change(year: number): void {
    this.year = year;
    this.yearChange.emit(year);
  }
}
