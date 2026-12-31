import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ScBadgeComponent, ScButtonComponent, ScStatComponent } from 'seacotools';
import { ThemeService } from '../docs/theme.service';
import { CodeBlockComponent } from '../docs/ui/code-block.component';
import { FlagComponent } from '../docs/ui/flag.component';

@Component({
  selector: 'app-colours',
  imports: [CodeBlockComponent, FlagComponent, ScBadgeComponent, ScButtonComponent, ScStatComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      <p class="flex items-center gap-2 text-sm font-medium text-sc-subtle">
        <app-flag group="start" /> Start here
      </p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-sc-text">Colours and dark mode</h1>
      <p class="mt-2 max-w-[70ch] text-base leading-relaxed text-sc-subtle">
        Tokens are named after their job. Each one is a CSS variable and a Tailwind colour, and changes with
        dark mode by itself.
      </p>

      <h2 class="mt-10 text-xl font-semibold text-sc-text">Use a token</h2>
      <div class="mt-3 overflow-hidden rounded-xl"><app-code-block [code]="usage" /></div>

      <h2 class="mt-10 text-xl font-semibold text-sc-text">All tokens</h2>
      <p class="mt-1 text-sm text-sc-subtle">
        Left half: light mode. Right half: dark mode. Click a token to copy its Tailwind name.
      </p>
      @for (group of groups; track group.title) {
        <h3 class="mb-3 mt-6 text-sm font-semibold text-sc-text">{{ group.title }}</h3>
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          @for (token of group.tokens; track token) {
            <button
              type="button"
              class="cursor-pointer overflow-hidden rounded-lg border border-sc-border bg-sc-card text-left transition-colors hover:border-sc-primary focus-visible:outline-2 focus-visible:outline-sc-primary"
              (click)="copy(token)"
            >
              <span class="flex h-14" aria-hidden="true">
                <span class="token-light flex-1 bg-white"
                  ><span class="block h-full" [style.background]="'var(--sc-' + token + ')'"></span
                ></span>
                <span class="dark flex-1 bg-[#111827]"
                  ><span class="block h-full" [style.background]="'var(--sc-' + token + ')'"></span
                ></span>
              </span>
              <span class="block truncate px-2.5 py-2 font-mono text-xs text-sc-text">{{
                copied() === token ? 'Copied' : 'sc-' + token
              }}</span>
            </button>
          }
        </div>
      }

      <h2 class="mt-12 text-xl font-semibold text-sc-text">Dark mode</h2>
      <p class="mt-1 max-w-[70ch] text-sm leading-relaxed text-sc-subtle">
        The library follows a dark class on the html element, not the setting of the operating system. You
        decide when to set it.
      </p>
      <div class="mt-3 overflow-hidden rounded-xl"><app-code-block [code]="darkMode" /></div>
      <div class="chart-paper mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-sc-border p-6">
        <sc-button
          appearance="outline"
          [iconName]="theme.dark() ? 'sun' : 'moon'"
          (buttonClick)="theme.toggle()"
          >Switch to {{ theme.dark() ? 'light' : 'dark' }} mode</sc-button
        >
        <sc-badge tone="success">In port</sc-badge>
        <sc-badge tone="danger">Expired</sc-badge>
        <sc-stat label="Fuel used" value="1,234 t" />
      </div>
    </article>
  `,
})
export class ColoursComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly copied = signal('');
  protected readonly groups = [
    {
      title: 'Text, surfaces and borders',
      tokens: [
        'text',
        'subtle',
        'card',
        'surface',
        'muted',
        'muted-hover',
        'field',
        'field-border',
        'border',
      ],
    },
    {
      title: 'Primary and accent',
      tokens: [
        'primary',
        'primary-hover',
        'primary-soft',
        'primary-soft-fg',
        'primary-ring',
        'accent',
        'accent-hover',
        'accent-soft',
      ],
    },
    { title: 'Selection', tokens: ['selected-bg', 'selected-bar', 'list-selected-bg', 'list-selected-fg'] },
    {
      title: 'Status',
      tokens: [
        'success-bg',
        'success-fg',
        'success-solid',
        'warning-bg',
        'warning-fg',
        'warning-solid',
        'danger-bg',
        'danger-fg',
        'danger-solid',
        'info-bg',
        'info-fg',
        'neutral-bg',
        'neutral-fg',
      ],
    },
  ];
  protected readonly usage = `<!-- Tailwind classes -->
<p class="rounded-lg border border-sc-border bg-sc-card text-sc-text">Voyage 2614</p>

<!-- CSS variables, for example in a chart -->
<div style="background: var(--sc-primary)"></div>`;
  protected readonly darkMode = `document.documentElement.classList.toggle('dark', isDark);`;

  protected async copy(token: string): Promise<void> {
    await navigator.clipboard.writeText(`sc-${token}`);
    this.copied.set(token);
    setTimeout(() => this.copied.update((current) => (current === token ? '' : current)), 1500);
  }
}
