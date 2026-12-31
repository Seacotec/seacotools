import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { CodeBlockComponent } from './code-block.component';
import { SourceService } from './source.service';

interface SourceTab {
  id: string;
  label: string;
}

/** Shows the source of one or more example files, starting with the template of the first one. */
@Component({
  selector: 'app-source-view',
  imports: [CodeBlockComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-wrap gap-1 bg-[#0b1a2b] px-3 pt-2" role="tablist" aria-label="Source code">
      @for (tab of tabs(); track tab.id) {
        <button
          type="button"
          role="tab"
          class="cursor-pointer rounded-t-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#7cc4ff]"
          [class]="tab.id === active() ? 'bg-[#0f2236] text-white' : 'text-[#9fb3c6] hover:text-white'"
          [attr.aria-selected]="tab.id === active()"
          (click)="selected.set(tab.id)"
        >
          {{ tab.label }}
        </button>
      }
    </div>
    @if (failed()) {
      <p class="bg-[#0f2236] p-4 text-sm text-[#d5e0ea]">
        The source could not be loaded. Restart the dev server if this example is new.
      </p>
    } @else {
      <app-code-block [code]="code()" [maxHeight]="maxHeight()" />
    }
  `,
})
export class SourceViewComponent {
  readonly files = input.required<string[]>();
  readonly maxHeight = input('26rem');

  private readonly sources = inject(SourceService);
  private readonly loaded = signal<Record<string, string>>({});
  protected readonly failed = signal(false);
  protected readonly selected = signal('template');

  private readonly template = computed(() => this.sources.template(this.loaded()[this.files()[0]] ?? ''));

  protected readonly tabs = computed<SourceTab[]>(() => [
    ...(this.template() ? [{ id: 'template', label: 'Template' }] : []),
    ...this.files().map((file) => ({
      id: file,
      label: this.files().length > 1 ? `${file.split('/').pop()}.ts` : 'Full component',
    })),
  ]);

  protected readonly active = computed(() => {
    const tabs = this.tabs();
    return tabs.some((tab) => tab.id === this.selected()) ? this.selected() : tabs[0].id;
  });

  protected readonly code = computed(() =>
    this.active() === 'template' ? this.template() : (this.loaded()[this.active()] ?? 'Loading…'),
  );

  constructor() {
    effect(() => {
      const files = this.files();
      this.failed.set(false);
      Promise.all(files.map(async (file) => [file, await this.sources.load(file)] as const))
        .then((entries) => this.loaded.set(Object.fromEntries(entries)))
        .catch(() => this.failed.set(true));
    });
  }
}
