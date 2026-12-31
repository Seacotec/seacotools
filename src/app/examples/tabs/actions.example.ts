import { Component, signal } from '@angular/core';
import { ScButtonComponent, ScTabOption, ScTabsComponent } from 'seacotools';

@Component({
  selector: 'example-tabs-actions',
  imports: [ScButtonComponent, ScTabsComponent],
  template: `
    <sc-tabs [options]="tabs" [(value)]="active">
      <sc-button scTabsActions size="sm" appearance="soft" iconName="plus">Add crew member</sc-button>
    </sc-tabs>
  `,
})
export class TabsActionsExample {
  protected readonly active = signal('deck');
  protected readonly tabs: ScTabOption<string>[] = [
    { value: 'deck', label: 'Deck', count: 9 },
    { value: 'engine', label: 'Engine', count: 6 },
    { value: 'galley', label: 'Galley', count: 2 },
  ];
}
