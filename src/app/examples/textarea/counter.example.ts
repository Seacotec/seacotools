import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ScTextareaComponent } from 'seacotools';

@Component({
  selector: 'example-textarea-counter',
  imports: [ReactiveFormsModule, ScTextareaComponent],
  template: `
    <div class="max-w-md">
      <sc-textarea
        label="Message to the agent"
        [rows]="4"
        [formControl]="message"
        [errors]="message.errors"
        [showAllErrors]="true"
      />
      <p class="mt-1 text-right text-xs text-sc-subtle">{{ message.value.length }} / {{ limit }}</p>
    </div>
  `,
})
export class TextareaCounterExample {
  protected readonly limit = 120;
  protected readonly message = new FormControl('Please arrange fresh water and a crew change on arrival.', {
    nonNullable: true,
    validators: Validators.maxLength(this.limit),
  });
}
