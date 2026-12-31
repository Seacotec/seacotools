import { Component, signal } from '@angular/core';
import { ScButtonComponent, ScStatComponent } from 'seacotools';

@Component({
  selector: 'example-stat-loading',
  imports: [ScButtonComponent, ScStatComponent],
  template: `
    <div class="max-w-60">
      <sc-stat label="Average speed" [value]="speed()" [loading]="loading()" />
    </div>
    <sc-button
      class="mt-4 block"
      size="sm"
      appearance="soft"
      iconName="arrow-path"
      [disabled]="loading()"
      (buttonClick)="reload()"
      >Reload</sc-button
    >
  `,
})
export class StatLoadingExample {
  protected readonly loading = signal(false);
  protected readonly speed = signal('12.4 kn');

  protected reload(): void {
    this.loading.set(true);
    setTimeout(() => {
      this.speed.set(`${(11 + Math.random() * 3).toFixed(1)} kn`);
      this.loading.set(false);
    }, 1200);
  }
}
