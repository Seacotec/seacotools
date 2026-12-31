import { Component, signal } from '@angular/core';
import { ScChipComponent } from 'seacotools';

@Component({
  selector: 'example-chip-option',
  imports: [ScChipComponent],
  template: `
    <sc-chip shape="rounded" tone="warning" [selected]="archived()" (chipClick)="archived.set(!archived())">
      {{ archived() ? 'Archived documents shown' : 'Show archived documents' }}
    </sc-chip>
  `,
})
export class ChipOptionExample {
  protected readonly archived = signal(false);
}
