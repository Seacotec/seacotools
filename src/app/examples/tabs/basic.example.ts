import { Component, signal } from '@angular/core';
import { ScTabOption, ScTabsComponent } from 'seacotools';

@Component({
  selector: 'example-tabs-basic',
  imports: [ScTabsComponent],
  template: `
    <sc-tabs ariaLabel="Vessel documents" [options]="tabs" [(value)]="active" />
    <div class="pt-4 text-sm">
      @switch (active()) {
        @case ('certificates') {
          <p>Class, load line and safety certificates.</p>
        }
        @case ('surveys') {
          <p>Planned and finished surveys.</p>
        }
        @case ('drawings') {
          <p>General arrangement and capacity plans.</p>
        }
      }
    </div>
  `,
})
export class TabsBasicExample {
  protected readonly active = signal('certificates');
  protected readonly tabs: ScTabOption<string>[] = [
    { value: 'certificates', label: 'Certificates', count: 12 },
    { value: 'surveys', label: 'Surveys', count: 3 },
    { value: 'drawings', label: 'Drawings' },
  ];
}
