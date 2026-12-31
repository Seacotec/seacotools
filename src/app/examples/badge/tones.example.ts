import { Component } from '@angular/core';
import { ScBadgeComponent } from 'seacotools';

@Component({
  selector: 'example-badge-tones',
  imports: [ScBadgeComponent],
  template: `
    <div class="flex flex-wrap gap-2">
      @for (tone of tones; track tone) {
        <sc-badge [tone]="tone">{{ tone }}</sc-badge>
      }
    </div>
    <div class="mt-3 flex flex-wrap gap-2">
      @for (tone of tones; track tone) {
        <sc-badge [tone]="tone" [dot]="true">{{ tone }}</sc-badge>
      }
    </div>
  `,
})
export class BadgeTonesExample {
  protected readonly tones = ['success', 'warning', 'danger', 'info', 'neutral', 'primary'] as const;
}
