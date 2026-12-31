import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScSelectComponent } from 'seacotools';

@Component({
  selector: 'example-select-objects',
  imports: [JsonPipe, ReactiveFormsModule, ScSelectComponent],
  template: `
    <div class="max-w-xs">
      <sc-select label="Port" [options]="ports" [keys]="['code', 'name']" [formControl]="port" />
      <pre class="mt-3 text-xs text-sc-subtle">{{ port.value | json }}</pre>
    </div>
  `,
})
export class SelectObjectsExample {
  protected readonly ports = [
    { id: 1, code: 'NLRTM', name: 'Rotterdam' },
    { id: 2, code: 'DEHAM', name: 'Hamburg' },
    { id: 3, code: 'TRIZM', name: 'Izmir' },
  ];
  protected readonly port = new FormControl(this.ports[0]);
}
