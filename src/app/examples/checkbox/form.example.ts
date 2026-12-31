import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScCheckboxComponent } from 'seacotools';

@Component({
  selector: 'example-checkbox-form',
  imports: [ReactiveFormsModule, ScCheckboxComponent],
  template: `
    <div class="flex flex-col gap-3">
      <sc-checkbox label="Notify the agent by email" [formControl]="notify" />
      <sc-checkbox [formControl]="terms">I accept the <strong>charter terms</strong></sc-checkbox>
      <sc-checkbox label="Archived (set by the system)" [formControl]="archived" />
      <p class="text-sm text-sc-subtle">notify: {{ notify.value }}, terms: {{ terms.value }}</p>
    </div>
  `,
})
export class CheckboxFormExample {
  protected readonly notify = new FormControl(true);
  protected readonly terms = new FormControl(false);
  protected readonly archived = new FormControl({ value: true, disabled: true });
}
