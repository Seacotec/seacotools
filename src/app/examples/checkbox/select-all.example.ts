import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ScCheckboxComponent } from 'seacotools';

@Component({
  selector: 'example-checkbox-select-all',
  imports: [FormsModule, ScCheckboxComponent],
  template: `
    <sc-checkbox label="All holds" [ngModel]="all()" (ngModelChange)="toggleAll($event)" />
    <div class="mt-2 flex flex-col gap-2 pl-6">
      @for (hold of holds(); track hold.name) {
        <sc-checkbox
          [label]="hold.name"
          [ngModel]="hold.checked"
          (ngModelChange)="toggle(hold.name, $event)"
        />
      }
    </div>
  `,
})
export class CheckboxSelectAllExample {
  protected readonly holds = signal([
    { name: 'Hold 1', checked: true },
    { name: 'Hold 2', checked: true },
    { name: 'Hold 3', checked: false },
  ]);
  protected readonly all = computed(() => this.holds().every((hold) => hold.checked));

  protected toggle(name: string, checked: boolean): void {
    this.holds.update((holds) => holds.map((hold) => (hold.name === name ? { ...hold, checked } : hold)));
  }

  protected toggleAll(checked: boolean): void {
    if (checked !== this.all()) this.holds.update((holds) => holds.map((hold) => ({ ...hold, checked })));
  }
}
