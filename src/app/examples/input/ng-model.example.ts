import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ScInputComponent } from 'seacotools';

@Component({
  selector: 'example-input-ng-model',
  imports: [FormsModule, ScInputComponent],
  template: `
    <div class="max-w-sm">
      <sc-input label="Remark" [(ngModel)]="remark" />
      <p class="mt-3 text-sm text-sc-subtle">{{ remark.length }} characters</p>
    </div>
  `,
})
export class InputNgModelExample {
  protected remark = 'Berth 4, port side';
}
