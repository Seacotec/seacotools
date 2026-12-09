import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

export type ScTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

@Component({
  selector: 'sc-badge',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sc-badge.component.html',
})
export class ScBadgeComponent {
  @Input() tone: ScTone = 'neutral';
  @Input() size: 'sm' | 'md' = 'sm';
  @Input() dot = false;
  @Input() cssClass = '';

  baseClasses = 'inline-flex items-center gap-1 whitespace-nowrap rounded-full font-medium';

  // Colors come from the design tokens, so no dark: variants are needed.
  toneClasses: Record<ScTone, string> = {
    success: 'bg-sc-success-bg text-sc-success-fg',
    warning: 'bg-sc-warning-bg text-sc-warning-fg',
    danger: 'bg-sc-danger-bg text-sc-danger-fg',
    info: 'bg-sc-info-bg text-sc-info-fg',
    neutral: 'bg-sc-neutral-bg text-sc-neutral-fg',
  };

  sizeClasses: Record<string, string> = {
    sm: 'px-1.5 text-[11px]',
    md: 'px-2.5 py-0.5 text-xs',
  };
}
