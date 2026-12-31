import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScSelectComponent } from 'seacotools';

@Component({
  selector: 'example-select-strings',
  imports: [ReactiveFormsModule, ScSelectComponent],
  template: `
    <div class="max-w-xs">
      <sc-select label="Vessel type" [options]="types" [firstEmpty]="true" [formControl]="type" />
      <p class="mt-3 text-sm text-sc-subtle">Value: {{ type.value ?? 'null' }}</p>
    </div>
  `,
})
export class SelectStringsExample {
  protected readonly types = ['Bulk carrier', 'Container ship', 'Tanker', 'General cargo'];
  protected readonly type = new FormControl<string | null>('Tanker');
}
