import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScInputComponent } from 'seacotools';

@Component({
  selector: 'example-forms-custom-message',
  imports: [ReactiveFormsModule, ScInputComponent],
  template: `
    <div class="max-w-xs">
      <sc-input label="Port code" [formControl]="code" [errors]="code.errors" [showAllErrors]="true" />
    </div>
  `,
})
export class FormsCustomMessageExample {
  protected readonly code = new FormControl('ROTTERDAM', (control) =>
    /^[A-Z]{5}$/.test(control.value ?? '')
      ? null
      : { portCode: { message: 'Use the 5 letter UN/LOCODE, for example NLRTM' } },
  );
}
