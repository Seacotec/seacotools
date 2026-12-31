import { Component, signal } from '@angular/core';
import { ScButtonComponent, ScEmptyStateComponent } from 'seacotools';

@Component({
  selector: 'example-empty-state-action',
  imports: [ScButtonComponent, ScEmptyStateComponent],
  template: `
    <sc-empty-state title="No documents found" description="No document matches your filters.">
      <sc-button size="sm" appearance="soft" (buttonClick)="cleared.set(true)">{{
        cleared() ? 'Filters cleared' : 'Clear filters'
      }}</sc-button>
    </sc-empty-state>
  `,
})
export class EmptyStateActionExample {
  protected readonly cleared = signal(false);
}
