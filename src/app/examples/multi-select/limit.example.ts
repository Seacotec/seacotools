import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScMultiSelectComponent } from 'seacotools';

@Component({
  selector: 'example-multi-select-limit',
  imports: [ReactiveFormsModule, ScMultiSelectComponent],
  template: `
    <div class="max-w-md">
      <sc-multi-select
        label="Languages (up to 3)"
        customHeight="lg"
        [searchable]="true"
        [maxSelectedItems]="3"
        [options]="languages"
        [formControl]="selected"
      />
      <p class="mt-3 text-sm text-sc-subtle">{{ selected.value.length }} of 3 selected</p>
    </div>
  `,
})
export class MultiSelectLimitExample {
  protected readonly languages = ['English', 'German', 'Turkish', 'Filipino', 'Ukrainian', 'Hindi'];
  protected readonly selected = new FormControl(['English', 'Turkish'], { nonNullable: true });
}
