import { DecimalPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import {
  ScBadgeComponent,
  ScBadgeTone,
  ScEmptyStateComponent,
  ScIconComponent,
  ScInsightComponent,
  ScListItemComponent,
  ScPanelComponent,
  ScRatingComponent,
  ScRatingScaleComponent,
  ScSegmentOption,
  ScSegmentedComponent,
  ScStatComponent,
} from 'seacotools';
import { CertificateStatus, VESSELS } from './fleet.data';

@Component({
  selector: 'example-dashboard',
  imports: [
    DecimalPipe,
    ScBadgeComponent,
    ScEmptyStateComponent,
    ScIconComponent,
    ScInsightComponent,
    ScListItemComponent,
    ScPanelComponent,
    ScRatingComponent,
    ScRatingScaleComponent,
    ScSegmentedComponent,
    ScStatComponent,
  ],
  template: `
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex flex-wrap gap-2">
        <sc-insight
          tone="bad"
          icon="clock"
          activeLabel="filtered"
          [clickable]="true"
          [active]="onlyLate()"
          (insightClick)="onlyLate.set(!onlyLate())"
          >{{ lateCount }} vessels are behind schedule</sc-insight
        >
        <sc-insight tone="good" icon="arrow-trending-down">Fuel use fell by 6% in this period</sc-insight>
      </div>
      <sc-segmented appearance="track" [options]="periods" [(value)]="days" />
    </div>

    <div class="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <sc-stat class="sc-rise" label="Vessels" [value]="shown().length"
        ><sc-icon scStatIcon name="lifebuoy" class="h-5 w-5"
      /></sc-stat>
      <sc-stat class="sc-rise" label="Fuel used" [value]="(fuel() | number: '1.0-0') + ' t'"
        ><sc-icon scStatIcon name="fire" class="h-5 w-5"
      /></sc-stat>
      <sc-stat class="sc-rise" label="CO₂ emitted" [value]="(fuel() * 3.114 | number: '1.0-0') + ' t'"
        ><sc-icon scStatIcon name="cloud" class="h-5 w-5"
      /></sc-stat>
      <sc-stat
        class="sc-rise"
        label="Expired certificates"
        [value]="expired()"
        [valueClass]="expired() ? 'text-sc-danger-fg' : ''"
        ><sc-icon scStatIcon name="document-check" class="h-5 w-5"
      /></sc-stat>
    </div>

    <div class="mt-4 grid gap-4 xl:grid-cols-[20rem_minmax(0,1fr)]">
      <div class="h-[26rem]">
        <sc-panel class="h-full" title="Fleet" [titleBadge]="shown().length" [padded]="false">
          @for (vessel of shown(); track vessel.id) {
            <sc-list-item
              [title]="vessel.name"
              [subtitle]="vessel.type"
              [selected]="vessel.id === selected().id"
              (click)="selectedId.set(vessel.id)"
            >
              <sc-rating scListItemLeading size="sm" [value]="vessel.rating" />
              @if (vessel.late) {
                <sc-badge scListItemStatus tone="warning">late</sc-badge>
              }
            </sc-list-item>
          } @empty {
            <sc-empty-state title="No vessels" />
          }
        </sc-panel>
      </div>

      <sc-panel
        headerAlign="center"
        [headerDivider]="true"
        [title]="selected().name"
        [titleSuffix]="'IMO ' + selected().imo"
      >
        <sc-rating scPanelActions size="lg" [value]="selected().rating" />
        <p class="sc-label">CII rating</p>
        <sc-rating-scale
          class="mt-3 block"
          [zone]="selected().rating"
          [position]="selected().position"
          [label]="'Rating ' + selected().rating"
        />

        <p class="sc-label mt-8">Fuel per week</p>
        <div
          class="mt-3 flex h-36 items-end gap-2"
          role="img"
          [attr.aria-label]="'Fuel per week of ' + selected().name"
        >
          @for (week of weeks(); track $index) {
            <div
              class="flex-1 rounded-t bg-sc-primary transition-[height] duration-500"
              [style.height.%]="week"
            ></div>
          }
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
          <div>
            <p class="sc-label">Flag</p>
            <p class="sc-value">{{ selected().flag }}</p>
          </div>
          <div>
            <p class="sc-label">GT</p>
            <p class="sc-value">{{ selected().gt | number }}</p>
          </div>
          <div>
            <p class="sc-label">Built</p>
            <p class="sc-value">{{ selected().built }}</p>
          </div>
          <div>
            <p class="sc-label">Certificates</p>
            <sc-badge [dot]="true" [tone]="tones[selected().status]">{{ selected().status }}</sc-badge>
          </div>
        </div>
      </sc-panel>
    </div>
  `,
})
export class DashboardExample {
  private readonly vessels = VESSELS.slice(0, 12);
  protected readonly tones: Record<CertificateStatus, ScBadgeTone> = {
    valid: 'success',
    expiring: 'warning',
    expired: 'danger',
  };
  protected readonly periods: ScSegmentOption<number>[] = [
    { value: 30, label: '30 days' },
    { value: 90, label: '90 days' },
    { value: 365, label: 'Year' },
  ];
  protected readonly days = signal(90);
  protected readonly onlyLate = signal(false);
  protected readonly lateCount = this.vessels.filter((vessel) => vessel.late).length;
  protected readonly shown = computed(() => this.vessels.filter((vessel) => !this.onlyLate() || vessel.late));
  protected readonly selectedId = signal(1);
  protected readonly selected = computed(
    () => this.shown().find((vessel) => vessel.id === this.selectedId()) ?? this.shown()[0],
  );
  protected readonly fuel = computed(
    () => (this.shown().reduce((sum, vessel) => sum + vessel.fuel, 0) * this.days()) / 365,
  );
  protected readonly expired = computed(
    () => this.shown().filter((vessel) => vessel.status === 'expired').length,
  );
  protected readonly weeks = computed(() =>
    Array.from({ length: 12 }, (_, week) => 35 + ((this.selected().id * 31 + week * 23) % 60)),
  );
}
