import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ScIconComponent } from '../sc-icon/sc-icon.component';

export interface ScNavItem {
  path?: string | readonly unknown[]; // router commands, relative to the current route
  action?: () => void; // runs on click instead of navigating, e.g. to warn that a selection is missing
  label: string;
  shortLabel?: string; // shown below the 2xl breakpoint when the label is long
  icon: string;
  exact?: boolean; // match the route exactly for the active state
  count?: number | null; // optional number shown after the label
  groupLabel?: string; // starts a new group: a divider and this small label are shown before the item
}

@Component({
  selector: 'sc-nav-header',
  imports: [RouterLink, RouterLinkActive, ScIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  templateUrl: './sc-nav-header.component.html',
})
export class ScNavHeaderComponent {
  @Input() items: ScNavItem[] = [];
  @Input() logoSrc = ''; // module logo image URL
  @Input() logoAlt = ''; // alt text of the logo, defaults to the title
  @Input() logoDarkSrc = ''; // optional logo for dark mode
  @Input() titleSrc = ''; // optional image of the module name, replaces the title text
  @Input() titleDarkSrc = ''; // optional title image for dark mode
  @Input() title = ''; // module name shown next to the logo
  @Input() ariaLabel = 'Sections';
  @Input() cssClass = '';

  logoClasses = 'h-8 w-auto object-contain';
  titleClasses = 'h-[21px] w-auto object-contain';

  headerClasses = 'flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-sc-border bg-sc-surface px-4 py-2.5';

  linkClasses =
    'inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-base font-medium text-sc-subtle transition-colors hover:bg-sc-muted hover:text-sc-text focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-accent/40';

  activeClasses = '!bg-sc-accent-soft !text-sc-info-fg';
}
