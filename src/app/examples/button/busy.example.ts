import { Component, signal } from '@angular/core';
import { ScButtonComponent } from 'seacotools';

@Component({
  selector: 'example-button-busy',
  imports: [ScButtonComponent],
  template: `
    <sc-button [disabled]="saving()" [iconName]="saving() ? 'arrow-path' : 'check'" (buttonClick)="save()">
      {{ saving() ? 'Saving…' : 'Save changes' }}
    </sc-button>
  `,
})
export class ButtonBusyExample {
  protected readonly saving = signal(false);

  protected save(): void {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 1500); // your request goes here
  }
}
