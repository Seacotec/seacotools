import { Component, signal } from '@angular/core';
import { ScIconButtonComponent, ScNavHeaderComponent, ScNavItem } from 'seacotools';

@Component({
  selector: 'example-nav-header-basic',
  imports: [ScIconButtonComponent, ScNavHeaderComponent],
  template: `
    <div class="overflow-x-auto rounded-xl border border-sc-border">
      <sc-nav-header title="SEACODEMO" ariaLabel="Demo module" [items]="items">
        <sc-icon-button
          scNavActions
          icon="bell"
          label="Notifications"
          size="md"
          (buttonClick)="message.set('Notifications opened')"
        />
      </sc-nav-header>
    </div>
    <p class="mt-3 text-sm text-sc-subtle">{{ message() }}</p>
  `,
})
export class NavHeaderBasicExample {
  protected readonly message = signal('The first item is a link to this page and shows the active state.');
  protected readonly items: ScNavItem[] = [
    { label: 'Fleet', icon: 'squares-2x2', path: '/components/nav-header' },
    {
      label: 'Certificates',
      icon: 'document-check',
      count: 3,
      action: () => this.message.set('Certificates clicked'),
    },
    {
      label: 'Settings',
      icon: 'cog-6-tooth',
      groupLabel: 'Admin',
      action: () => this.message.set('Settings clicked'),
    },
  ];
}
