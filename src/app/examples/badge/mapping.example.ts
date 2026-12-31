import { Component } from '@angular/core';
import { ScBadgeComponent, ScBadgeTone } from 'seacotools';

@Component({
  selector: 'example-badge-mapping',
  imports: [ScBadgeComponent],
  template: `
    <ul class="max-w-sm divide-y divide-sc-border text-sm">
      @for (certificate of certificates; track certificate.name) {
        <li class="flex items-center justify-between py-2">
          {{ certificate.name }}
          <sc-badge [tone]="tones[certificate.status]">{{ certificate.status }}</sc-badge>
        </li>
      }
    </ul>
  `,
})
export class BadgeMappingExample {
  protected readonly tones: Record<string, ScBadgeTone> = {
    valid: 'success',
    expiring: 'warning',
    expired: 'danger',
  };
  protected readonly certificates = [
    { name: 'Load line', status: 'valid' },
    { name: 'Safety equipment', status: 'expiring' },
    { name: 'Ballast water', status: 'expired' },
  ];
}
