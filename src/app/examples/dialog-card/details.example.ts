import { Component } from '@angular/core';
import { ScDialogCardComponent } from 'seacotools';

@Component({
  selector: 'example-dialog-card-details',
  imports: [ScDialogCardComponent],
  template: `
    <sc-dialog-card class="block max-w-md" cssClass="grid grid-cols-[8rem_1fr] gap-y-2 text-sm">
      <span class="text-sc-subtle">Contact</span><span>Jens Lindgren</span>
      <span class="text-sc-subtle">Phone</span><span>+46 35 17 22 50</span>
      <span class="text-sc-subtle">Office hours</span><span>08:00 to 17:00</span>
    </sc-dialog-card>
  `,
})
export class DialogCardDetailsExample {}
