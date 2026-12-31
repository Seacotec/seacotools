import { Component, computed, signal } from '@angular/core';
import { ScSearchInputComponent } from 'seacotools';

@Component({
  selector: 'example-search-input-signal',
  imports: [ScSearchInputComponent],
  template: `
    <div class="max-w-sm">
      <sc-search-input placeholder="Search port or code" [(value)]="term" />
      <ul class="mt-3 flex flex-col gap-1 text-sm">
        @for (port of results(); track port) {
          <li>{{ port }}</li>
        } @empty {
          <li class="text-sc-subtle">No port matches "{{ term() }}"</li>
        }
      </ul>
    </div>
  `,
})
export class SearchInputSignalExample {
  private readonly ports = ['NLRTM Rotterdam', 'DEHAM Hamburg', 'SGSIN Singapore', 'TRIZM Izmir'];
  protected readonly term = signal('');
  protected readonly results = computed(() =>
    this.ports.filter((port) => port.toLowerCase().includes(this.term().trim().toLowerCase())),
  );
}
