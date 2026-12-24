import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { ScIconComponent } from '../sc-icon/sc-icon.component';

export type ScInsightTone = 'neutral' | 'good' | 'bad';

/** One short finding about the data above a table, e.g. "Most expensive: leg 37". Clickable when it can highlight or sort. */
@Component({
  selector: 'sc-insight',
  imports: [NgClass, NgTemplateOutlet, ScIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex' },
  templateUrl: './sc-insight.component.html',
})
export class ScInsightComponent {
  @Input() tone: ScInsightTone = 'neutral';
  @Input() icon = 'sparkles';
  @Input() clickable = false;
  @Input() active = false; // for a toggle: the highlight or sort is applied, click again to clear
  @Input() activeLabel = ''; // shown while active, e.g. "highlighted"
  @Input() cssClass = '';
  @Output() insightClick = new EventEmitter<MouseEvent>();

  baseClasses =
    'inline-flex items-center gap-1.5 rounded-sc-control border px-2.5 py-1 text-xs font-medium transition-colors';

  toneClasses: Record<ScInsightTone, string> = {
    neutral: 'border-sc-border bg-sc-card text-sc-subtle',
    good: 'border-transparent bg-sc-success-bg text-sc-success-fg',
    bad: 'border-transparent bg-sc-danger-bg text-sc-danger-fg',
  };
}
