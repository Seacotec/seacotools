import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScButtonComponent, ScIconComponent } from 'seacotools';
import { CodeBlockComponent } from '../docs/ui/code-block.component';
import { FlagComponent } from '../docs/ui/flag.component';

@Component({
  selector: 'app-getting-started',
  imports: [CodeBlockComponent, FlagComponent, RouterLink, ScButtonComponent, ScIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="mx-auto max-w-4xl px-4 py-8 sm:px-8">
      <p class="flex items-center gap-2 text-sm font-medium text-sc-subtle">
        <app-flag group="start" /> Start here
      </p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-sc-text">Getting started</h1>
      <p class="mt-2 max-w-[70ch] text-base leading-relaxed text-sc-subtle">
        You need an Angular 21 project with Tailwind CSS 4.
      </p>

      @for (step of steps; track step.title; let index = $index) {
        <section class="mt-10">
          <h2 class="text-xl font-semibold text-sc-text">{{ index + 1 }}. {{ step.title }}</h2>
          <p class="mt-1 max-w-[70ch] text-sm leading-relaxed text-sc-subtle">{{ step.text }}</p>
          <div class="mt-3 overflow-hidden rounded-xl"><app-code-block [code]="step.code" /></div>
        </section>
      }

      <section class="mt-10">
        <h2 class="text-xl font-semibold text-sc-text">Result</h2>
        <div
          class="chart-paper mt-3 flex items-center gap-4 rounded-xl border border-sc-border p-6 text-sc-text"
        >
          <sc-icon name="bell" class="h-6 w-6 text-sc-primary" />
          <sc-button (buttonClick)="count.set(count() + 1)">Clicked {{ count() }} times</sc-button>
        </div>
      </section>

      <section class="mt-10">
        <h2 class="text-xl font-semibold text-sc-text">Next</h2>
        <ul class="mt-3 list-inside list-disc space-y-2 text-sm text-sc-text">
          <li>
            <a routerLink="/guides/forms" class="text-sc-primary-soft-fg hover:underline"
              >Build a form with validation</a
            >
          </li>
          <li>
            <a routerLink="/guides/dialogs" class="text-sc-primary-soft-fg hover:underline"
              >Ask for confirmation and show toasts</a
            >
          </li>
          <li>
            <a routerLink="/screens/vessels" class="text-sc-primary-soft-fg hover:underline"
              >See a complete list screen with its code</a
            >
          </li>
        </ul>
      </section>
    </article>
  `,
})
export class GettingStartedComponent {
  protected readonly count = signal(0);
  protected readonly steps = [
    {
      title: 'Install the package',
      text: 'npm 7 and later installs the peer dependencies as well.',
      code: 'npm install seacotools',
    },
    {
      title: 'Add the styles',
      text: 'In src/styles.css. The @source line lets Tailwind find the classes used inside the library. Without it the components have no styling.',
      code: `@import "tailwindcss";
@import "ngx-toastr/toastr";
@import "@ng-select/ng-select/themes/default.theme.css";
@import "flatpickr/dist/flatpickr.min.css";
@import "tippy.js/dist/tippy.css";
/* after the ng-select theme, which it restyles */
@import "seacotools/styles/seacotools.css";

@source "../node_modules/seacotools/**/*.{mjs,js}";
@custom-variant dark (&:where(.dark, .dark *));`,
    },
    {
      title: 'Add the providers',
      text: 'In src/app/app.config.ts. Toasts, tooltips and dialogs need them. For the spinner, also place an ngx-spinner element in the root component.',
      code: `import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideDialogConfig } from '@ngneat/dialog';
import { popperVariation, provideTippyConfig, provideTippyLoader, tooltipVariation } from '@ngneat/helipopper/config';
import { provideToastr } from 'ngx-toastr';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideToastr({ positionClass: 'toast-bottom-right' }),
    provideDialogConfig({ enableClose: { escape: 'onlyLastStrategy', backdrop: false } }),
    provideTippyLoader(() => import('tippy.js')),
    provideTippyConfig({
      defaultVariation: 'tooltip',
      variations: { tooltip: tooltipVariation, popper: popperVariation },
    }),
  ],
};`,
    },
    {
      title: 'Use a component',
      text: 'Every component is standalone. Import the ones you use.',
      code: `import { Component, signal } from '@angular/core';
import { ScButtonComponent, ScIconComponent } from 'seacotools';

@Component({
  selector: 'app-counter',
  imports: [ScButtonComponent, ScIconComponent],
  template: \`
    <sc-icon name="bell" class="h-6 w-6 text-sc-primary" />
    <sc-button (buttonClick)="count.set(count() + 1)">Clicked {{ count() }} times</sc-button>
  \`,
})
export class CounterComponent {
  protected readonly count = signal(0);
}`,
    },
  ];
}
