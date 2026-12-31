import { Component, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { ScSearchInputComponent } from 'seacotools';

@Component({
  selector: 'example-search-input-debounce',
  imports: [ReactiveFormsModule, ScSearchInputComponent],
  template: `
    <div class="max-w-sm">
      <sc-search-input placeholder="Search crew" [formControl]="search" />
      <p class="mt-3 text-sm text-sc-subtle">
        {{ requests() }} requests sent, last search: "{{ lastTerm() }}"
      </p>
    </div>
  `,
})
export class SearchInputDebounceExample {
  protected readonly search = new FormControl('', { nonNullable: true });
  protected readonly requests = signal(0);
  protected readonly lastTerm = signal('');

  constructor() {
    this.search.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((term) => {
        this.requests.update((count) => count + 1);
        this.lastTerm.set(term);
      });
  }
}
