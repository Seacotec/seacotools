import { Component } from '@angular/core';
import { ScBadgeComponent, ScButtonComponent, ScPageHeaderComponent, ScPageHeaderFact } from 'seacotools';

@Component({
  selector: 'example-page-header-vessel',
  imports: [ScBadgeComponent, ScButtonComponent, ScPageHeaderComponent],
  template: `
    <sc-page-header label="Vessel" title="MV Baltic Star" [facts]="facts">
      <sc-badge scPageHeaderBadges tone="success" [dot]="true">In service</sc-badge>
      <sc-button scPageHeaderActions size="sm" appearance="outline" iconName="pencil-square">Edit</sc-button>
    </sc-page-header>
  `,
})
export class PageHeaderVesselExample {
  protected readonly facts: ScPageHeaderFact[] = [
    { label: 'IMO', value: 9234567 },
    { label: 'Flag', value: 'Cyprus' },
    { label: 'GT', value: '4,980', hideBelow: 'md' },
    { label: 'Built', value: 2009, hideBelow: 'lg' },
  ];
}
