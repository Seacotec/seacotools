import { Component, signal } from '@angular/core';
import { ScDialogCardComponent, ScDialogHeaderComponent } from 'seacotools';

@Component({
  selector: 'example-dialog-header-layout',
  imports: [ScDialogCardComponent, ScDialogHeaderComponent],
  template: `
    <div class="max-w-lg">
      <sc-dialog-header
        icon="user-circle"
        title="Agent details"
        subtitle="Port of Halmstad"
        (closeClick)="closed.set(true)"
      />
      <sc-dialog-card cssClass="mt-3 text-sm">
        <p>Jens Lindgren</p>
        <p class="text-sc-subtle">+46 35 17 22 50</p>
      </sc-dialog-card>
      @if (closed()) {
        <p class="mt-3 text-sm text-sc-subtle">closeClick received</p>
      }
    </div>
  `,
})
export class DialogHeaderLayoutExample {
  protected readonly closed = signal(false);
}
