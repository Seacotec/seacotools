import { Component, inject, signal } from '@angular/core';
import { ScButtonComponent, ScHelperService } from 'seacotools';

@Component({
  selector: 'example-dialogs-confirm',
  imports: [ScButtonComponent],
  template: `
    <div class="flex flex-wrap items-center gap-3">
      <sc-button color="red" iconName="trash" (buttonClick)="remove()">Delete voyage</sc-button>
      <sc-button appearance="outline" (buttonClick)="close()">Close voyage</sc-button>
      <span class="text-sm text-sc-subtle">{{ result() }}</span>
    </div>
  `,
})
export class DialogsConfirmExample {
  private readonly helper = inject(ScHelperService);
  protected readonly result = signal('');

  protected remove(): void {
    this.helper
      .dialogDeleteConfirmation('voyage 2614')
      .subscribe((confirmed) => this.result.set(confirmed ? 'Deleted' : 'Kept'));
  }

  protected close(): void {
    this.helper
      .dialogConfirmation({
        title: 'Close voyage?',
        message: 'You cannot add port calls afterwards.',
        acceptButton: 'Close voyage',
        declineButton: 'Keep open',
      })
      .subscribe((confirmed) => this.result.set(confirmed ? 'Closed' : 'Still open'));
  }
}
