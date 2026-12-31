import { Component, inject } from '@angular/core';
import { ScButtonComponent, ScHelperService } from 'seacotools';

@Component({
  selector: 'example-dialogs-messages',
  imports: [ScButtonComponent],
  template: `
    <div class="flex flex-wrap gap-2">
      <sc-button size="sm" color="green" (buttonClick)="success()">Success</sc-button>
      <sc-button size="sm" (buttonClick)="info()">Information</sc-button>
      <sc-button size="sm" color="yellow" (buttonClick)="warning()">Warning</sc-button>
      <sc-button size="sm" color="red" (buttonClick)="error()">Error</sc-button>
    </div>
  `,
})
export class DialogsMessagesExample {
  private readonly helper = inject(ScHelperService);

  protected success(): void {
    this.helper.dialogSuccess({ title: 'Voyage saved', message: 'The agent has been informed.' });
  }

  protected info(): void {
    this.helper.dialogInfo({ message: 'Port times are shown in UTC.' });
  }

  protected warning(): void {
    this.helper.dialogWarning({
      title: 'Certificate expires soon',
      message: 'The load line certificate expires in 7 days.',
    });
  }

  protected error(): void {
    this.helper.dialogError('The voyage could not be saved. Check your connection and try again.');
  }
}
