import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Example } from '../models';
import { SourceViewComponent } from './source-view.component';

@Component({
  selector: 'app-example-card',
  imports: [NgComponentOutlet, SourceViewComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <section [id]="anchor()" class="scroll-mt-20">
      <h3 class="text-lg font-semibold text-sc-text">{{ example().title }}</h3>
      <p class="mt-1 max-w-[70ch] text-sm leading-relaxed text-sc-subtle">{{ example().description }}</p>
      <div class="mt-3 rounded-xl border border-sc-border">
        <div class="chart-paper rounded-t-xl p-5 text-sc-text sm:p-6">
          <ng-container *ngComponentOutlet="example().component" />
        </div>
        <div class="overflow-hidden rounded-b-xl">
          <app-source-view [files]="files()" />
        </div>
      </div>
    </section>
  `,
})
export class ExampleCardComponent {
  readonly example = input.required<Example>();
  readonly anchor = input.required<string>();
  protected readonly files = computed(() => [this.example().file, ...(this.example().extraFiles ?? [])]);
}
