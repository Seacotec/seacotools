import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export interface ScPageHeaderFact {
  label: string;
  value: string | number | null | undefined;
  hideBelow?: 'sm' | 'md' | 'lg' | 'xl'; // hides the fact on narrower screens
}

@Component({
  selector: 'sc-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './sc-page-header.component.html',
})
export class ScPageHeaderComponent {
  @Input() label = ''; // small caption above the title, e.g. "Vessel"
  @Input() title = '';
  @Input() facts: ScPageHeaderFact[] = []; // label and value pairs, e.g. IMO, Type, GT
  @Input() cssClass = '';

  baseClasses =
    'flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-sc-panel border border-sc-border bg-sc-card px-5 py-3.5 text-sc-text shadow-sc-card';

  hideClasses: Record<string, string> = {
    sm: 'hidden sm:block',
    md: 'hidden md:block',
    lg: 'hidden lg:block',
    xl: 'hidden xl:block',
  };

  factClasses(fact: ScPageHeaderFact): string {
    return fact.hideBelow ? this.hideClasses[fact.hideBelow] : '';
  }
}
