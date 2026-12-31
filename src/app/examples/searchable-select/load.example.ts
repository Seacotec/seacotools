import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScSearchableSelectComponent } from 'seacotools';

const PORTS: Record<string, string[]> = {
  DE: ['DEBRE Bremen', 'DEHAM Hamburg', 'DEKEL Kiel'],
  GR: ['GRPIR Piraeus', 'GRSKG Thessaloniki', 'GRVOL Volos'],
  TR: ['TRIST Istanbul', 'TRIZM Izmir', 'TRMER Mersin'],
};

@Component({
  selector: 'example-searchable-select-load',
  imports: [ReactiveFormsModule, ScSearchableSelectComponent],
  template: `
    <div class="max-w-sm">
      <sc-searchable-select
        label="Port code"
        placeholder="Type the country code, e.g. GR"
        [options]="ports()"
        [formControl]="port"
        (searchChange)="load($event)"
      />
      <p class="mt-3 text-sm text-sc-subtle">Value: {{ port.value ?? 'null' }}</p>
    </div>
  `,
})
export class SearchableSelectLoadExample {
  protected readonly port = new FormControl<string | null>(null);
  protected readonly ports = signal<string[]>([]);

  protected load(term: string): void {
    if (term.length === 2) this.ports.set(PORTS[term.toUpperCase()] ?? []); // your request goes here
    if (term.length < 2) this.ports.set([]);
  }
}
