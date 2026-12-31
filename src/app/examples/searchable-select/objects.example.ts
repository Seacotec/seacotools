import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScSearchableSelectComponent } from 'seacotools';

@Component({
  selector: 'example-searchable-select-objects',
  imports: [JsonPipe, ReactiveFormsModule, ScSearchableSelectComponent],
  template: `
    <div class="max-w-sm">
      <sc-searchable-select
        label="Port"
        displayKey="name"
        placeholder="Type a port name"
        [options]="ports"
        [formControl]="port"
      />
      <pre class="mt-3 text-xs text-sc-subtle">{{ port.value | json }}</pre>
    </div>
  `,
})
export class SearchableSelectObjectsExample {
  protected readonly ports = [
    { code: 'NLRTM', name: 'Rotterdam' },
    { code: 'DEHAM', name: 'Hamburg' },
    { code: 'SGSIN', name: 'Singapore' },
    { code: 'USHOU', name: 'Houston' },
  ];
  protected readonly port = new FormControl<{ code: string; name: string } | string | null>(null);
}
