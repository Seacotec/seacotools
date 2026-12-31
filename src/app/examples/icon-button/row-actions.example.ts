import { Component, signal } from '@angular/core';
import { TippyDirective } from '@ngneat/helipopper';
import { ScIconButtonComponent } from 'seacotools';

@Component({
  selector: 'example-icon-button-row-actions',
  imports: [ScIconButtonComponent, TippyDirective],
  template: `
    <div class="flex items-center gap-2">
      <sc-icon-button icon="pencil-square" label="Edit" tp="Edit" (buttonClick)="last.set('Edit')" />
      <sc-icon-button
        icon="envelope"
        label="Send to agent"
        tp="Send to agent"
        tone="success"
        (buttonClick)="last.set('Send to agent')"
      />
      <sc-icon-button
        icon="no-symbol"
        label="Block"
        tp="Block"
        tone="warning"
        (buttonClick)="last.set('Block')"
      />
      <sc-icon-button
        icon="trash"
        label="Delete"
        tp="Delete"
        tone="danger"
        (buttonClick)="last.set('Delete')"
      />
      <span class="ml-3 text-sm text-sc-subtle">{{ last() ? 'Clicked: ' + last() : 'Click an action' }}</span>
    </div>
  `,
})
export class IconButtonRowActionsExample {
  protected readonly last = signal('');
}
