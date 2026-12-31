import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { GroupId } from '../models';

/** Each group of pages has a signal flag, drawn in CSS. */
@Component({
  selector: 'app-flag',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="flag" [class]="'flag-' + group()" aria-hidden="true"></span>`,
  styles: `
    .flag {
      display: block;
      width: 1.125rem;
      height: 0.875rem;
      border-radius: 1px;
      box-shadow:
        0 0 0 1px rgb(255 255 255 / 0.25),
        0 0 0 1.5px rgb(15 34 54 / 0.35);
    }
    .flag-start {
      background: linear-gradient(#fff 0 0) center / 45% 45% no-repeat #1f5fae;
    }
    .flag-actions {
      background: linear-gradient(90deg, #f5c518 50%, #1f5fae 50%);
    }
    .flag-forms {
      background: linear-gradient(#f5c518 25%, #1f5fae 25% 75%, #f5c518 75%);
    }
    .flag-data {
      background: conic-gradient(#111827 25%, #f5c518 0 50%, #111827 0 75%, #f5c518 0);
    }
    .flag-layout {
      background: linear-gradient(90deg, #d0312d 33.4%, #fff 33.4% 66.7%, #1f5fae 66.7%);
    }
    .flag-services {
      background:
        linear-gradient(#f5c518 0 0) center / 100% 26% no-repeat,
        linear-gradient(#f5c518 0 0) center / 20% 100% no-repeat,
        #d0312d;
    }
    .flag-screens {
      background: linear-gradient(#1f5fae 0 0) center / 45% 45% no-repeat #fff;
    }
  `,
})
export class FlagComponent {
  readonly group = input.required<GroupId>();
}
