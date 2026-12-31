import {
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  DestroyRef,
  OutputRef,
  ViewContainerRef,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  reflectComponentType,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ScCheckboxComponent, ScInputComponent, ScSegmentedComponent, ScSelectComponent } from 'seacotools';
import { API } from '../api.generated';
import { Playground, PlaygroundControl } from '../models';
import { CodeBlockComponent } from './code-block.component';

/** Creates a library component, sets its inputs from the controls and shows the matching template code. */
@Component({
  selector: 'app-playground',
  imports: [
    FormsModule,
    CodeBlockComponent,
    ScCheckboxComponent,
    ScInputComponent,
    ScSegmentedComponent,
    ScSelectComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="rounded-xl border border-sc-border">
      <div
        class="grid grid-cols-[minmax(0,1fr)]"
        [class]="playground().wide ? '' : 'lg:grid-cols-[minmax(0,1fr)_19rem]'"
      >
        <div
          class="chart-paper flex flex-col rounded-t-xl"
          [class]="playground().wide ? 'min-h-40' : 'min-h-56 lg:rounded-tr-none'"
        >
          <div class="flex flex-1 items-center justify-center p-6 text-sc-text">
            <div class="min-w-0" [class]="playground().frame ?? ''"><ng-container #host /></div>
          </div>
          @if (outputNames().length) {
            <p
              class="border-t border-sc-border px-4 py-2 font-mono text-xs text-sc-subtle"
              aria-live="polite"
            >
              {{ lastEvent() || 'Events appear here: ' + outputNames().join(', ') }}
            </p>
          }
        </div>
        <div
          class="border-t border-sc-border bg-sc-card p-4"
          [class]="
            playground().wide
              ? 'grid gap-3 sm:grid-cols-2 lg:grid-cols-4'
              : 'flex flex-col gap-3 lg:rounded-tr-xl lg:border-l lg:border-t-0'
          "
        >
          @if (playground().content !== undefined) {
            <sc-input label="Content" [ngModel]="content()" (ngModelChange)="content.set($event ?? '')" />
          }
          @for (control of playground().controls; track control.name) {
            @switch (control.kind) {
              @case ('boolean') {
                <sc-checkbox
                  [label]="control.name"
                  [ngModel]="values()[control.name]"
                  (ngModelChange)="set(control, $event)"
                />
              }
              @case ('select') {
                @if (fitsSegmented(control)) {
                  <div>
                    <p class="mb-1 text-sm font-medium text-sc-text">{{ control.name }}</p>
                    <sc-segmented
                      appearance="track"
                      [options]="segments(control)"
                      [value]="values()[control.name]"
                      (valueChange)="set(control, $event)"
                    />
                  </div>
                } @else {
                  <sc-select
                    [label]="control.name"
                    [options]="control.options ?? []"
                    [ngModel]="values()[control.name]"
                    (ngModelChange)="set(control, $event)"
                  />
                }
              }
              @default {
                <sc-input
                  [label]="control.name"
                  [inputType]="control.kind === 'number' ? 'number' : 'text'"
                  [ngModel]="values()[control.name]"
                  (ngModelChange)="set(control, $event)"
                />
              }
            }
          }
        </div>
      </div>
      <div class="overflow-hidden rounded-b-xl"><app-code-block [code]="code()" /></div>
    </div>
  `,
})
export class PlaygroundComponent {
  readonly playground = input.required<Playground>();
  readonly selector = input.required<string>();

  private readonly host = viewChild.required('host', { read: ViewContainerRef });
  private componentRef?: ComponentRef<unknown>;
  private textNode?: Text;

  protected readonly values = linkedSignal<Record<string, any>>(() =>
    Object.fromEntries(this.playground().controls.map((control) => [control.name, control.value])),
  );
  protected readonly content = linkedSignal(() => this.playground().content ?? '');
  protected readonly lastEvent = signal('');
  protected readonly outputNames = computed(() =>
    (API[this.selector()]?.outputs ?? []).map((output) => output.name),
  );

  protected readonly code = computed(() => {
    const { controls, fixedCode = [], content } = this.playground();
    const defaults = Object.fromEntries(
      (API[this.selector()]?.inputs ?? []).map((item) => [
        item.name,
        item.defaultValue.replace(/^['"]|['"]$/g, ''),
      ]),
    );
    const attributes = [...fixedCode];
    for (const control of controls) {
      const value = this.values()[control.name];
      if (control.code) {
        if (value) attributes.push(control.code);
      } else if (String(value ?? '') !== (defaults[control.name] ?? '')) {
        attributes.push(
          typeof value === 'string' && control.kind !== 'number'
            ? `${control.name}="${value}"`
            : `[${control.name}]="${value}"`,
        );
      }
    }
    const tag = this.selector();
    const oneLine = [tag, ...attributes].join(' ');
    const open = oneLine.length > 90 ? `${tag}\n  ${attributes.join('\n  ')}\n` : oneLine;
    return content === undefined
      ? `<${open}${open.endsWith('\n') ? '' : ' '}/>`
      : `<${open}>${this.content()}</${tag}>`;
  });

  constructor() {
    effect(() => {
      const playground = this.playground();
      const values = this.values();
      const content = this.content();
      const host = this.host();
      untracked(() => this.render(playground, values, content, host));
    });
    inject(DestroyRef).onDestroy(() => this.componentRef?.destroy());
  }

  protected set(control: PlaygroundControl, value: unknown): void {
    const next = control.kind === 'number' ? Number(value ?? 0) : (value ?? '');
    if (this.values()[control.name] !== next)
      this.values.update((values) => ({ ...values, [control.name]: next }));
  }

  protected fitsSegmented(control: PlaygroundControl): boolean {
    return (control.options ?? []).join('').length <= 22;
  }

  protected segments(control: PlaygroundControl) {
    return (control.options ?? []).map((option) => ({ value: option, label: option || 'none' }));
  }

  private render(
    playground: Playground,
    values: Record<string, unknown>,
    content: string,
    host: ViewContainerRef,
  ): void {
    if (!this.componentRef || playground.remount || this.componentRef.componentType !== playground.component)
      this.create(playground, host);
    if (this.textNode && this.textNode.data !== content) this.textNode.data = content;
    for (const control of playground.controls) {
      const value = values[control.name];
      this.componentRef!.setInput(control.name, 'on' in control ? (value ? control.on : null) : value);
    }
    this.componentRef!.changeDetectorRef.markForCheck();
  }

  private create(playground: Playground, host: ViewContainerRef): void {
    host.clear();
    this.textNode = playground.content === undefined ? undefined : document.createTextNode('');
    const slots = reflectComponentType(playground.component)?.ngContentSelectors ?? [];
    const projectableNodes = slots.map((slot) => (slot === '*' && this.textNode ? [this.textNode] : []));
    const ref = host.createComponent(playground.component, { projectableNodes });
    for (const [name, value] of Object.entries(playground.fixed ?? {})) ref.setInput(name, value);
    const instance = ref.instance as Record<string, OutputRef<unknown> | undefined>;
    for (const name of this.outputNames()) {
      instance[name]?.subscribe((value) => {
        const isDomEvent = value === undefined || value instanceof Event;
        this.lastEvent.set(`${name}(${isDomEvent ? '' : JSON.stringify(value)})`);
        const bound = Object.entries(playground.bindings ?? {}).find(([, output]) => output === name)?.[0];
        if (!bound) return;
        if (bound in this.values()) this.values.update((values) => ({ ...values, [bound]: value }));
        else ref.setInput(bound, value);
      });
    }
    this.componentRef = ref;
  }
}
