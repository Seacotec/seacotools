import { Component, inject } from '@angular/core';
import { ScButtonComponent, ScHelperService } from 'seacotools';

@Component({
  selector: 'example-dialogs-toasts',
  imports: [ScButtonComponent],
  template: `
    <div class="flex flex-wrap gap-2">
      <sc-button size="sm" appearance="soft" color="green" (buttonClick)="helper.toastSuccess('Voyage saved')"
        >Success</sc-button
      >
      <sc-button size="sm" appearance="soft" (buttonClick)="helper.toastInfo('New port call received')"
        >Information</sc-button
      >
      <sc-button
        size="sm"
        appearance="soft"
        color="yellow"
        (buttonClick)="helper.toastWarning('ETA changed by 6 hours')"
        >Warning</sc-button
      >
      <sc-button
        size="sm"
        appearance="soft"
        color="red"
        (buttonClick)="helper.toastError('Upload failed', { timeOut: 8000 })"
        >Error, 8 seconds</sc-button
      >
    </div>
  `,
})
export class DialogsToastsExample {
  protected readonly helper = inject(ScHelperService);
}
