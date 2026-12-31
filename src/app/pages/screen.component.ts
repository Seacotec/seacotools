import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATALOG } from '../docs/catalog';
import { FlagComponent } from '../docs/ui/flag.component';
import { SourceViewComponent } from '../docs/ui/source-view.component';
import { SCREENS } from '../examples/screens';

@Component({
  selector: 'app-screen',
  imports: [FlagComponent, NgComponentOutlet, RouterLink, SourceViewComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-[90rem] px-4 py-8 sm:px-8">
      @if (screen(); as screen) {
        <p class="flex items-center gap-2 text-sm font-medium text-sc-subtle">
          <app-flag group="screens" /> Real screens
        </p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight text-sc-text">{{ screen.title }}</h1>
        <p class="mt-2 max-w-[70ch] text-base leading-relaxed text-sc-subtle">{{ entry()?.summary }}</p>
        <div class="chart-paper mt-6 rounded-xl border border-sc-border p-4 text-sc-text sm:p-6">
          <ng-container *ngComponentOutlet="screen.component" />
        </div>

        <h2 class="mt-10 text-xl font-semibold text-sc-text">Components on this screen</h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          @for (part of parts(); track part.path) {
            <li>
              <a
                class="block rounded-md bg-sc-muted px-2.5 py-1 text-sm text-sc-text hover:bg-sc-muted-hover"
                [routerLink]="part.path"
                >{{ part.title }}</a
              >
            </li>
          }
        </ul>

        <h2 class="mb-4 mt-10 text-xl font-semibold text-sc-text">Code</h2>
        <div class="overflow-hidden rounded-xl border border-sc-border">
          <app-source-view maxHeight="36rem" [files]="[screen.file, ...(screen.extraFiles ?? [])]" />
        </div>
      } @else {
        <h1 class="text-2xl font-bold text-sc-text">This screen does not exist</h1>
        <a routerLink="/" class="mt-3 inline-block text-sc-primary-soft-fg hover:underline"
          >Browse all components</a
        >
      }
    </div>
  `,
})
export class ScreenComponent {
  readonly slug = input.required<string>();
  protected readonly screen = computed(() => SCREENS[this.slug()]);
  protected readonly entry = computed(() =>
    CATALOG.find((entry) => entry.group === 'screens' && entry.slug === this.slug()),
  );
  protected readonly parts = computed(() =>
    CATALOG.filter((entry) => PARTS[this.slug()]?.includes(entry.slug)),
  );
}

const PARTS: Record<string, string[]> = {
  dashboard: [
    'insight',
    'segmented',
    'stat',
    'panel',
    'list-item',
    'rating',
    'rating-scale',
    'badge',
    'empty-state',
  ],
  vessels: [
    'search-input',
    'segmented',
    'chip',
    'button',
    'icon-button',
    'table',
    'paginator',
    'rating',
    'badge',
    'loading-placeholder',
    'empty-state',
    'dialog-header',
    'dialog-card',
    'forms',
    'dialogs',
  ],
  'vessel-file': [
    'sidebar-list',
    'year-picker',
    'page-header',
    'tabs',
    'table',
    'badge',
    'date-picker',
    'time-picker',
    'textarea',
    'empty-state',
    'dialogs',
  ],
};
