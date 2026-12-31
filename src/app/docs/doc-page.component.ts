import { ChangeDetectionStrategy, Component, computed, effect, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScBadgeComponent, ScIconComponent, ScLoadingPlaceholderComponent } from 'seacotools';
import { CATALOG, GROUPS } from './catalog';
import { ComponentDoc } from './models';
import { ApiTableComponent } from './ui/api-table.component';
import { CodeBlockComponent } from './ui/code-block.component';
import { ExampleCardComponent } from './ui/example-card.component';
import { FlagComponent } from './ui/flag.component';
import { PlaygroundComponent } from './ui/playground.component';

/** Page of one catalog entry. The slug comes from the route. */
@Component({
  selector: 'app-doc-page',
  imports: [
    ApiTableComponent,
    CodeBlockComponent,
    ExampleCardComponent,
    FlagComponent,
    PlaygroundComponent,
    RouterLink,
    ScBadgeComponent,
    ScIconComponent,
    ScLoadingPlaceholderComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (entry(); as entry) {
      <div class="mx-auto grid max-w-[84rem] gap-10 px-4 py-8 sm:px-8 xl:grid-cols-[minmax(0,1fr)_12rem]">
        <article class="min-w-0">
          <header>
            <p class="flex items-center gap-2 text-sm font-medium text-sc-subtle">
              <app-flag [group]="entry.group" /> {{ groupTitle() }}
            </p>
            <h1 class="mt-2 flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight text-sc-text">
              {{ entry.title }}
              @if (entry.deprecated) {
                <sc-badge tone="warning" size="md">Deprecated</sc-badge>
              }
            </h1>
            <p class="mt-2 max-w-[70ch] text-base leading-relaxed text-sc-subtle">{{ entry.summary }}</p>
            @if (entry.deprecated) {
              <p class="mt-3 max-w-[70ch] rounded-lg bg-sc-warning-bg px-4 py-3 text-sm text-sc-warning-fg">
                {{ entry.deprecated }}
              </p>
            }
            @if (importLine()) {
              <div class="mt-5 max-w-3xl overflow-hidden rounded-xl">
                <app-code-block [code]="importLine()" />
              </div>
            }
          </header>

          @if (doc(); as doc) {
            @if (doc.playground; as playground) {
              <section id="playground" class="mt-12 scroll-mt-20">
                <h2 class="mb-4 text-xl font-semibold text-sc-text">Playground</h2>
                <app-playground [playground]="playground" [selector]="entry.selectors![0]" />
              </section>
            }

            @if (doc.examples.length) {
              <section id="examples" class="mt-12 scroll-mt-20">
                <h2 class="mb-6 text-xl font-semibold text-sc-text">Examples</h2>
                <div class="space-y-12">
                  @for (example of doc.examples; track example.file; let index = $index) {
                    <app-example-card [example]="example" [anchor]="'example-' + index" />
                  }
                </div>
              </section>
            }

            @if (doc.notes?.length) {
              <section id="notes" class="mt-12 scroll-mt-20">
                <h2 class="mb-4 text-xl font-semibold text-sc-text">Good to know</h2>
                <ul class="max-w-[75ch] space-y-3">
                  @for (note of doc.notes; track note) {
                    <li class="flex gap-3 text-sm leading-relaxed text-sc-text">
                      <sc-icon name="light-bulb" class="h-5 w-5 text-sc-warning-solid" /><span
                        class="min-w-0 flex-1"
                        >{{ note }}</span
                      >
                    </li>
                  }
                </ul>
              </section>
            }

            @if (entry.selectors?.length) {
              <section id="api" class="mt-12 scroll-mt-20">
                <h2 class="mb-4 text-xl font-semibold text-sc-text">Inputs and outputs</h2>
                @for (selector of entry.selectors; track selector) {
                  @if (entry.selectors!.length > 1) {
                    <h3 class="mb-2 mt-6 font-mono text-sm font-semibold text-sc-text">{{ selector }}</h3>
                  }
                  <app-api-table [selector]="selector" />
                }
              </section>
            }
          } @else {
            <sc-loading-placeholder class="mt-12 block" [lines]="6" />
          }

          <nav
            class="mt-16 flex justify-between gap-4 border-t border-sc-border pt-6 text-sm"
            aria-label="Previous and next page"
          >
            @if (previous(); as page) {
              <a [routerLink]="page.path" class="font-medium text-sc-primary-soft-fg hover:underline"
                >← {{ page.title }}</a
              >
            } @else {
              <span></span>
            }
            @if (next(); as page) {
              <a [routerLink]="page.path" class="font-medium text-sc-primary-soft-fg hover:underline"
                >{{ page.title }} →</a
              >
            }
          </nav>
        </article>

        <aside class="hidden xl:block">
          <nav class="sticky top-20 text-sm" aria-label="On this page">
            <p class="mb-3 font-semibold text-sc-text">On this page</p>
            <ul class="space-y-2 border-l border-sc-border">
              @for (link of toc(); track link.id) {
                <li [class.pl-3]="link.nested">
                  <a
                    class="block pl-3 text-sc-subtle hover:text-sc-primary-soft-fg"
                    [routerLink]="[]"
                    [fragment]="link.id"
                    >{{ link.label }}</a
                  >
                </li>
              }
            </ul>
          </nav>
        </aside>
      </div>
    } @else {
      <div class="px-8 py-20 text-center">
        <h1 class="text-2xl font-bold text-sc-text">This page does not exist</h1>
        <a routerLink="/" class="mt-3 inline-block text-sc-primary-soft-fg hover:underline"
          >Browse all components</a
        >
      </div>
    }
  `,
})
export class DocPageComponent {
  readonly slug = input.required<string>();

  protected readonly doc = signal<ComponentDoc | undefined>(undefined);
  private readonly pages = CATALOG.filter((entry) => entry.load);
  protected readonly entry = computed(() => this.pages.find((entry) => entry.slug === this.slug()));
  protected readonly groupTitle = computed(
    () => GROUPS.find((group) => group.id === this.entry()?.group)?.title ?? '',
  );
  protected readonly importLine = computed(() => {
    const names = this.entry()?.imports ?? [];
    return names.length ? `import { ${names.join(', ')} } from 'seacotools';` : '';
  });
  private readonly index = computed(() => CATALOG.indexOf(this.entry()!));
  protected readonly previous = computed(() => CATALOG[this.index() - 1]);
  protected readonly next = computed(() => CATALOG[this.index() + 1]);

  protected readonly toc = computed(() => {
    const doc = this.doc();
    if (!doc) return [];
    return [
      ...(doc.playground ? [{ id: 'playground', label: 'Playground', nested: false }] : []),
      ...(doc.examples.length ? [{ id: 'examples', label: 'Examples', nested: false }] : []),
      ...doc.examples.map((example, index) => ({
        id: `example-${index}`,
        label: example.title,
        nested: true,
      })),
      ...(doc.notes?.length ? [{ id: 'notes', label: 'Good to know', nested: false }] : []),
      ...(this.entry()?.selectors?.length ? [{ id: 'api', label: 'Inputs and outputs', nested: false }] : []),
    ];
  });

  constructor() {
    effect(() => {
      const entry = this.entry();
      this.doc.set(undefined);
      entry?.load?.().then((module) => {
        if (this.entry() === entry) this.doc.set(module.doc);
      });
    });
  }
}
