import { Component } from '@angular/core';
import { ScButtonComponent } from 'seacotools';

@Component({
  selector: 'example-button-appearances',
  imports: [ScButtonComponent],
  template: `
    <div class="flex flex-col gap-3">
      @for (appearance of appearances; track appearance) {
        <div class="flex flex-wrap items-center gap-2">
          <span class="w-16 text-sm text-sc-subtle">{{ appearance }}</span>
          @for (color of colors; track color) {
            <sc-button size="sm" [appearance]="appearance" [color]="color">{{ color }}</sc-button>
          }
        </div>
      }
    </div>
  `,
})
export class ButtonAppearancesExample {
  protected readonly appearances = ['default', 'outline', 'soft', 'pills'] as const;
  protected readonly colors = ['blue', 'dark', 'light', 'green', 'red', 'yellow', 'purple', 'gray'] as const;
}
