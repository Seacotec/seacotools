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
  @Input() ariaLabel = 'Sections';
  @Input() cssClass = '';

  headerClasses = 'flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-sc-border bg-sc-surface px-4 py-2.5';

  linkClasses =
    'inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-base font-medium text-sc-subtle transition-colors hover:bg-sc-muted hover:text-sc-text focus:outline-none focus-visible:ring-2 focus-visible:ring-sc-accent/40';

  activeClasses = '!bg-sc-accent-soft !text-sc-info-fg';
}
