import { Component, input } from '@angular/core';

@Component({
  selector: 'ds-section',
  host: { class: 'block' },
  template: `
    <section class="mb-8">
      <h2 class="font-semibold text-sc-text">{{ title() }}</h2>
      @if (description()) {
        <p class="mb-3 mt-0.5 text-xs text-sc-subtle">{{ description() }}</p>
      } @else {
        <div class="mb-2"></div>
      }
      <div [class]="surface() ? 'rounded-xl bg-sc-muted p-4' : ''"><ng-content /></div>
    </section>
  `,
})
export class DsSectionComponent {
  title = input.required<string>();
  description = input('');
  surface = input(false);
}
