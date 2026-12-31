import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import {
  ScBadgeComponent,
  ScBadgeTone,
  ScButtonComponent,
  ScChipComponent,
  ScEmptyStateComponent,
  ScHelperService,
  ScIconButtonComponent,
  ScLoadingPlaceholderComponent,
  ScPageChange,
  ScPaginatorComponent,
  ScRatingComponent,
  ScSearchInputComponent,
  ScSegmentOption,
  ScSegmentedComponent,
} from 'seacotools';
import { CertificateStatus, VESSELS, VESSEL_TYPES, Vessel } from './fleet.data';
import { VesselDialogComponent } from './vessel-dialog';

type SortKey = 'name' | 'type' | 'gt' | 'built';

@Component({
  selector: 'example-vessels',
  imports: [
    DecimalPipe,
    ScBadgeComponent,
    ScButtonComponent,
    ScChipComponent,
    ScEmptyStateComponent,
    ScIconButtonComponent,
    ScLoadingPlaceholderComponent,
    ScPaginatorComponent,
    ScRatingComponent,
    ScSearchInputComponent,
    ScSegmentedComponent,
  ],
  template: `
    <div class="flex flex-wrap items-center gap-3">
      <sc-search-input
        class="w-full sm:w-64"
        placeholder="Search name or IMO"
        [value]="term()"
        (valueChange)="term.set($event); page.set(1)"
      />
      <sc-segmented
        appearance="track"
        [options]="statuses()"
        [value]="status()"
        (valueChange)="status.set($event); page.set(1)"
      />
      <div class="ml-auto flex gap-2">
        <sc-icon-button icon="arrow-path" label="Reload" size="md" (buttonClick)="reload()" />
        <sc-button size="sm" iconName="plus" (buttonClick)="edit()">Add vessel</sc-button>
      </div>
    </div>

    <div class="mt-3 flex flex-wrap gap-2">
      @for (type of types; track type) {
        <sc-chip [selected]="activeTypes().has(type)" (chipClick)="toggleType(type)">{{ type }}</sc-chip>
      }
    </div>

    <div class="sc-table-wrap mt-4">
      <table class="sc-table">
        <thead>
          <tr>
            @for (column of columns; track column.key) {
              <th
                class="sortable"
                [class.num]="column.numeric"
                [attr.aria-sort]="sortKey() === column.key ? direction() : null"
                (click)="sort(column.key)"
              >
                {{ column.label }}
              </th>
            }
            <th class="center">CII</th>
            <th>Certificates</th>
            <th class="actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          @if (loading()) {
            <tr>
              <td colspan="7"><sc-loading-placeholder [lines]="8" /></td>
            </tr>
          } @else {
            @for (vessel of rows(); track vessel.id) {
              <tr>
                <td class="strong">
                  {{ vessel.name }}
                  <div class="muted text-xs font-normal">IMO {{ vessel.imo }}</div>
                </td>
                <td>{{ vessel.type }}</td>
                <td class="num">{{ vessel.gt | number }}</td>
                <td class="num">{{ vessel.built }}</td>
                <td class="center"><sc-rating size="sm" [value]="vessel.rating" /></td>
                <td>
                  <sc-badge [dot]="true" [tone]="tones[vessel.status]">{{ vessel.status }}</sc-badge>
                </td>
                <td class="actions">
                  <span class="row-actions">
                    <sc-icon-button
                      icon="pencil-square"
                      [label]="'Edit ' + vessel.name"
                      (buttonClick)="edit(vessel)"
                    />
                    <sc-icon-button
                      icon="trash"
                      tone="danger"
                      [label]="'Delete ' + vessel.name"
                      (buttonClick)="remove(vessel)"
                    />
                  </span>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="7">
                  <sc-empty-state
                    title="No vessels found"
                    description="No vessel matches your search and filters."
                  >
                    <sc-button size="sm" appearance="soft" (buttonClick)="clear()">Clear filters</sc-button>
                  </sc-empty-state>
                </td>
              </tr>
            }
          }
        </tbody>
      </table>
    </div>

    <sc-paginator
      class="mt-4 block"
      [total]="filtered().length"
      [limit]="limit()"
      [currentPage]="page()"
      [pageSizeOptions]="[8, 16, 24]"
      (changePage)="go($event)"
    />
  `,
})
export class VesselsExample {
  private readonly helper = inject(ScHelperService);
  private readonly vessels = signal<Vessel[]>(VESSELS);

  protected readonly tones: Record<CertificateStatus, ScBadgeTone> = {
    valid: 'success',
    expiring: 'warning',
    expired: 'danger',
  };
  protected readonly types = VESSEL_TYPES;
  protected readonly columns: { key: SortKey; label: string; numeric: boolean }[] = [
    { key: 'name', label: 'Vessel', numeric: false },
    { key: 'type', label: 'Type', numeric: false },
    { key: 'gt', label: 'GT', numeric: true },
    { key: 'built', label: 'Built', numeric: true },
  ];

  protected readonly term = signal('');
  protected readonly status = signal<CertificateStatus | 'all'>('all');
  protected readonly activeTypes = signal(new Set<string>());
  protected readonly sortKey = signal<SortKey>('name');
  protected readonly direction = signal<'ascending' | 'descending'>('ascending');
  protected readonly page = signal(1);
  protected readonly limit = signal(8);
  protected readonly loading = signal(false);

  protected readonly statuses = computed<ScSegmentOption<CertificateStatus | 'all'>[]>(() => {
    const count = (status: CertificateStatus) =>
      this.vessels().filter((vessel) => vessel.status === status).length;
    return [
      { value: 'all', label: 'All', count: this.vessels().length },
      { value: 'valid', label: 'Valid', count: count('valid'), dot: 'success' },
      { value: 'expiring', label: 'Expiring', count: count('expiring'), dot: 'warning' },
      { value: 'expired', label: 'Expired', count: count('expired'), dot: 'danger' },
    ];
  });

  protected readonly filtered = computed(() => {
    const term = this.term().trim().toLowerCase();
    const key = this.sortKey();
    const factor = this.direction() === 'ascending' ? 1 : -1;
    return this.vessels()
      .filter((vessel) => !term || `${vessel.name} ${vessel.imo}`.toLowerCase().includes(term))
      .filter((vessel) => this.status() === 'all' || vessel.status === this.status())
      .filter((vessel) => !this.activeTypes().size || this.activeTypes().has(vessel.type))
      .sort((a, b) => (a[key] === b[key] ? 0 : a[key] < b[key] ? -factor : factor));
  });
  protected readonly rows = computed(() =>
    this.filtered().slice((this.page() - 1) * this.limit(), this.page() * this.limit()),
  );

  protected toggleType(type: string): void {
    const next = new Set(this.activeTypes());
    if (!next.delete(type)) next.add(type);
    this.activeTypes.set(next);
    this.page.set(1);
  }

  protected sort(key: SortKey): void {
    this.direction.set(
      this.sortKey() === key && this.direction() === 'ascending' ? 'descending' : 'ascending',
    );
    this.sortKey.set(key);
  }

  protected go({ take, skip }: ScPageChange): void {
    this.limit.set(take);
    this.page.set(skip / take + 1);
  }

  protected clear(): void {
    this.term.set('');
    this.status.set('all');
    this.activeTypes.set(new Set());
    this.page.set(1);
  }

  protected reload(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 1200);
  }

  protected edit(vessel?: Vessel): void {
    this.helper
      .dialogCommon(VesselDialogComponent, { data: vessel, width: '36rem', closeButton: false })
      .subscribe((values?: Partial<Vessel>) => {
        if (!values) return;
        if (vessel) {
          this.vessels.update((list) =>
            list.map((item) => (item.id === vessel.id ? { ...item, ...values } : item)),
          );
          this.helper.toastSuccess('Vessel saved');
        } else {
          const id = Math.max(0, ...this.vessels().map((item) => item.id)) + 1;
          this.vessels.update((list) => [
            ...list,
            { id, rating: '', position: 0, fuel: 0, late: false, status: 'valid', ...values } as Vessel,
          ]);
          this.helper.toastSuccess('Vessel added');
        }
      });
  }

  protected remove(vessel: Vessel): void {
    this.helper.dialogDeleteConfirmation(vessel.name).subscribe((confirmed) => {
      if (!confirmed) return;
      this.vessels.update((list) => list.filter((item) => item.id !== vessel.id));
      if (!this.rows().length) this.page.set(Math.max(1, this.page() - 1));
      this.helper.toastSuccess(`${vessel.name} deleted`);
    });
  }
}
