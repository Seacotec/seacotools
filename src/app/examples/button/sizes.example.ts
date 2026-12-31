import { Component } from '@angular/core';
import { ScButtonComponent } from 'seacotools';

@Component({
  selector: 'example-button-sizes',
  imports: [ScButtonComponent],
  template: `
    <div class="flex flex-wrap items-center gap-3">
      <sc-button size="xs" iconName="plus">xs</sc-button>
      <sc-button size="sm" iconName="plus">sm</sc-button>
      <sc-button size="base" iconName="plus">base</sc-button>
      <sc-button size="lg" iconName="plus">lg</sc-button>
      <sc-button size="xl" iconName="plus">xl</sc-button>
    </div>
  `,
})
export class ButtonSizesExample {}
