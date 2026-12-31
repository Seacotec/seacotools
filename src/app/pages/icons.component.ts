import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  ScButtonComponent,
  ScEmptyStateComponent,
  ScIconComponent,
  ScSearchInputComponent,
  ScSegmentOption,
  ScSegmentedComponent,
} from 'seacotools';
import { OUTLINE_ICONS } from '../../../projects/seacotools/src/lib/sc-icon/icon-store/outline-icons';
import { ApiTableComponent } from '../docs/ui/api-table.component';
import { CodeBlockComponent } from '../docs/ui/code-block.component';
import { FlagComponent } from '../docs/ui/flag.component';

@Component({
  selector: 'app-icons',
  imports: [
    ApiTableComponent,
    CodeBlockComponent,
    FlagComponent,
    ScButtonComponent,
    ScEmptyStateComponent,
    ScIconComponent,
    ScSearchInputComponent,
    ScSegmentedComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      <p class="flex items-center gap-2 text-sm font-medium text-sc-subtle">
        <app-flag group="start" /> Start here
      </p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-sc-text">Icons</h1>
      <p class="mt-2 max-w-[70ch] text-base leading-relaxed text-sc-subtle">
        {{ names.length }} icons, each as outline and solid. Size and colour come from CSS classes; without a
        size class an icon is 20px. Click an icon to see its code.
      </p>

      <div
        class="sticky top-14 z-10 mt-6 grid gap-3 border-b border-sc-border bg-sc-card py-3 sm:grid-cols-[minmax(0,20rem)_auto_1fr] sm:items-center"
      >
        <sc-search-input placeholder="Search, for example arrow" [(value)]="term" />
        <sc-segmented appearance="track" [options]="styles" [(value)]="appearance" />
        <span class="text-sm text-sc-subtle sm:text-right" aria-live="polite"
          >{{ results().length }} icons</span
        >
      </div>

      <div class="mt-4 overflow-hidden rounded-xl"><app-code-block [code]="code()" /></div>

      <div class="mt-4 grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2">
        @for (name of results(); track name) {
          <button
            type="button"
            class="flex cursor-pointer flex-col items-center gap-2 rounded-lg px-2 py-4 text-sc-text transition-colors hover:bg-sc-muted focus-visible:outline-2 focus-visible:outline-sc-primary"
            [class.bg-sc-primary-soft]="name === selected()"
            [attr.aria-pressed]="name === selected()"
            (click)="selected.set(name)"
          >
            <sc-icon [name]="name" [appearance]="appearance()" class="h-6 w-6" />
            <span class="w-full text-center text-xs leading-tight text-sc-subtle [overflow-wrap:anywhere]">{{
              name
            }}</span>
          </button>
        }
      </div>
      @if (!results().length) {
        <sc-empty-state title="No icon found" [description]="'No icon name contains ' + term()">
          <sc-button size="sm" appearance="soft" (buttonClick)="term.set('')">Clear search</sc-button>
        </sc-empty-state>
      }

      <h2 class="mb-4 mt-12 text-xl font-semibold text-sc-text">Inputs</h2>
      <app-api-table selector="sc-icon" />
    </article>
  `,
})
export class IconsComponent {
  protected readonly names = Object.keys(OUTLINE_ICONS);
  protected readonly term = signal('');
  protected readonly selected = signal('bell');
  protected readonly appearance = signal<'outline' | 'solid'>('outline');
  protected readonly styles: ScSegmentOption<'outline' | 'solid'>[] = [
    { value: 'outline', label: 'Outline' },
    { value: 'solid', label: 'Solid' },
  ];
  protected readonly results = computed(() => {
    const words = this.term().trim().toLowerCase().split(/\s+/);
    return this.names.filter((name) => words.every((word) => name.includes(word)));
  });
  protected readonly code = computed(
    () =>
      `<sc-icon name="${this.selected()}"${this.appearance() === 'solid' ? ' appearance="solid"' : ''} class="h-5 w-5 text-sc-primary" />`,
  );
}
