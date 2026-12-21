import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

export type ScTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';
export type ScBadgeTone = ScTone | 'primary';

@Component({
  selector: 'sc-badge',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sc-badge.component.html',
})
export class ScBadgeComponent {
  @Input() tone: ScBadgeTone = 'neutral';
  @Input() size: 'xs' | 'sm' | 'md' = 'sm'; // xs: small uppercase tag, e.g. "<5k GT"
  @Input() dot = false;
  @Input() cssClass = '';

  baseClasses = 'inline-flex items-center gap-1 whitespace-nowrap font-medium';

  // Colors come from the design tokens, so no dark: variants are needed.
  toneClasses: Record<ScBadgeTone, string> = {
    primary: 'bg-sc-primary-soft text-sc-primary-soft-fg',
    success: 'bg-sc-success-bg text-sc-success-fg',
    warning: 'bg-sc-warning-bg text-sc-warning-fg',
    danger: 'bg-sc-danger-bg text-sc-danger-fg',
    info: 'bg-sc-info-bg text-sc-info-fg',
    neutral: 'bg-sc-neutral-bg text-sc-neutral-fg',
  };

  sizeClasses: Record<string, string> = {
    xs: 'rounded-sc-chip px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
    sm: 'rounded-full px-1.5 text-[11px]',
    md: 'rounded-full px-2.5 py-0.5 text-xs',
  };
}
