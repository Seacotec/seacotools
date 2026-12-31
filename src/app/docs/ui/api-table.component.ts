import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ScBadgeComponent } from 'seacotools';
import { API, TYPES } from '../api.generated';
import { describeMember } from '../descriptions';
import { CodeBlockComponent } from './code-block.component';

@Component({
  selector: 'app-api-table',
  imports: [ScBadgeComponent, CodeBlockComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (inputs().length) {
      <div class="sc-table-wrap">
        <table class="sc-table">
          <thead>
            <tr>
              <th>Input</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            @for (item of inputs(); track item.name) {
              <tr>
                <td class="nowrap strong">
                  <code class="font-mono text-[13px]">{{ item.name }}</code>
                  @if (item.required) {
                    <sc-badge class="ml-2" tone="danger" size="xs">required</sc-badge>
                  }
                </td>
                <td>
                  <code class="break-words font-mono text-xs text-sc-primary-soft-fg">{{ item.type }}</code>
                </td>
                <td>
                  <code class="font-mono text-xs">{{ item.defaultValue || '–' }}</code>
                </td>
                <td class="min-w-56">{{ item.text }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
    @if (outputs().length) {
      <div class="sc-table-wrap mt-4">
        <table class="sc-table">
          <thead>
            <tr>
              <th>Output</th>
              <th>Emits</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            @for (item of outputs(); track item.name) {
              <tr>
                <td class="nowrap strong">
                  <code class="font-mono text-[13px]">{{ item.name }}</code>
                </td>
                <td>
                  <code class="font-mono text-xs text-sc-primary-soft-fg">{{ item.type }}</code>
                </td>
                <td class="min-w-56">{{ item.text }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
    @if (slots().length) {
      <p class="mt-4 text-sm text-sc-subtle">
        Content slots:
        @for (slot of slots(); track slot) {
          <code
            class="mr-1.5 mt-1 inline-block rounded bg-sc-muted px-1.5 py-0.5 font-mono text-xs text-sc-text"
            >{{ slot }}</code
          >
        }
      </p>
    }
    @if (types()) {
      <div class="mt-4 overflow-hidden rounded-xl"><app-code-block [code]="types()" /></div>
    }
  `,
})
export class ApiTableComponent {
  readonly selector = input.required<string>();

  private readonly api = computed(() => API[this.selector()]);
  protected readonly inputs = computed(() =>
    this.api().inputs.map((item) => ({
      ...item,
      text: describeMember(this.selector(), item.name, item.description),
    })),
  );
  protected readonly outputs = computed(() =>
    this.api().outputs.map((item) => ({
      ...item,
      text: describeMember(this.selector(), item.name, item.description),
    })),
  );
  protected readonly slots = computed(() => this.api().slots);

  /** Source of every library type used by the inputs and outputs, including types used by those types. */
  protected readonly types = computed(() => {
    const found = new Set<string>();
    const collect = (text: string) => {
      for (const name of Object.keys(TYPES)) {
        if (!found.has(name) && new RegExp(`\\b${name}\\b`).test(text)) {
          found.add(name);
          collect(TYPES[name]);
        }
      }
    };
    [...this.api().inputs, ...this.api().outputs].forEach((item) => collect(item.type));
    return [...found].map((name) => TYPES[name]).join('\n\n');
  });
}
