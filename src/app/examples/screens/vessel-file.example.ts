import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  ScBadgeComponent,
  ScBadgeTone,
  ScButtonComponent,
  ScEmptyStateComponent,
  ScFlatPickerComponent,
  ScHelperService,
  ScIconButtonComponent,
  ScPageHeaderComponent,
  ScPageHeaderFact,
  ScSidebarListComponent,
  ScSidebarListItem,
  ScTabOption,
  ScTabsComponent,
  ScTextareaComponent,
  ScTimePickerComponent,
  ScYearPickerComponent,
} from 'seacotools';
import { CertificateStatus, VESSELS } from './fleet.data';

@Component({
  selector: 'example-vessel-file',
  imports: [
    ReactiveFormsModule,
    ScBadgeComponent,
    ScButtonComponent,
    ScEmptyStateComponent,
    ScFlatPickerComponent,
    ScIconButtonComponent,
    ScPageHeaderComponent,
    ScSidebarListComponent,
    ScTabsComponent,
    ScTextareaComponent,
    ScTimePickerComponent,
    ScYearPickerComponent,
  ],
  template: `
    <div
      class="grid gap-4 xl:h-[38rem]"
      [class]="collapsed ? 'xl:grid-cols-[3.5rem_minmax(0,1fr)]' : 'xl:grid-cols-[16rem_minmax(0,1fr)]'"
    >
      <sc-sidebar-list
        title="Vessels"
        toggleLabel="Vessel"
        searchPlaceholder="Name or IMO"
        [toggleText]="vessel().name"
        [collapsible]="true"
        [(collapsed)]="collapsed"
        [items]="items"
        [selectedId]="selectedId()"
        (selectedChange)="selectedId.set($event)"
      >
        <sc-year-picker
          scSidebarListFooter
          [year]="year()"
          [minYear]="2022"
          [maxYear]="2026"
          (yearChange)="year.set($event)"
        />
      </sc-sidebar-list>

      <div class="min-w-0 flex flex-col gap-4 overflow-y-auto">
        <sc-page-header label="Vessel" [title]="vessel().name" [facts]="facts()">
          <sc-badge scPageHeaderBadges [dot]="true" [tone]="tones[vessel().status]">{{
            vessel().status
          }}</sc-badge>
          <sc-button
            scPageHeaderActions
            size="sm"
            iconName="arrow-down-tray"
            appearance="soft"
            (buttonClick)="helper.toastInfo('Download started')"
            >Download file</sc-button
          >
        </sc-page-header>

        <div class="sc-card p-4">
          <sc-tabs ariaLabel="Vessel file" [options]="tabs()" [(value)]="tab" />
          <div class="pt-4">
            @switch (tab()) {
              @case ('documents') {
                <div class="sc-table-wrap">
                  <table class="sc-table sc-table--compact">
                    <thead>
                      <tr>
                        <th>Document</th>
                        <th>Valid until</th>
                        <th class="actions">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (document of documents(); track document.name) {
                        <tr>
                          <td class="strong">{{ document.name }}</td>
                          <td class="nowrap">{{ document.until }}</td>
                          <td class="actions">
                            <sc-icon-button icon="eye" [label]="'View ' + document.name" />
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              }
              @case ('arrival') {
                <form class="grid max-w-xl gap-4 sm:grid-cols-2">
                  <sc-flatpicker label="Arrival date" [formControl]="arrivalDate" />
                  <sc-time-picker label="Pilot on board" [formControl]="arrivalTime" />
                  <sc-textarea class="sm:col-span-2" label="Message to the agent" [formControl]="message" />
                  <div class="sm:col-span-2">
                    <sc-button size="sm" (buttonClick)="helper.toastSuccess('Arrival notice sent')"
                      >Send arrival notice</sc-button
                    >
                  </div>
                </form>
              }
              @case ('defects') {
                <sc-empty-state
                  title="No open defects"
                  [description]="'Nothing was reported in ' + year() + '.'"
                />
              }
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class VesselFileExample {
  protected readonly helper = inject(ScHelperService);
  private readonly vessels = VESSELS.slice(0, 10);
  protected readonly tones: Record<CertificateStatus, ScBadgeTone> = {
    valid: 'success',
    expiring: 'warning',
    expired: 'danger',
  };
  protected readonly items: ScSidebarListItem[] = this.vessels.map((vessel) => ({
    id: vessel.id,
    title: vessel.name,
    shortTitle: vessel.name.slice(3, 6).toUpperCase(),
    subtitle: `IMO ${vessel.imo}`,
    tag: vessel.gt < 5000 ? '<5k GT' : undefined,
  }));

  protected collapsed = false;
  protected readonly selectedId = signal<string | number>(1);
  protected readonly year = signal(2026);
  protected readonly tab = signal('documents');
  protected readonly arrivalDate = new FormControl('2026-03-14');
  protected readonly arrivalTime = new FormControl('09:30');
  protected readonly message = new FormControl('Please arrange fresh water and a crew change.');

  protected readonly vessel = computed(() => this.vessels.find((vessel) => vessel.id === this.selectedId())!);
  protected readonly facts = computed<ScPageHeaderFact[]>(() => [
    { label: 'IMO', value: this.vessel().imo },
    { label: 'Type', value: this.vessel().type, hideBelow: 'sm' },
    { label: 'Flag', value: this.vessel().flag, hideBelow: 'md' },
    { label: 'Built', value: this.vessel().built, hideBelow: 'lg' },
  ]);
  protected readonly documents = computed(() =>
    ['Class certificate', 'Load line', 'Safety equipment', 'Ballast water'].map((name, index) => ({
      name,
      until: `${this.year() + 1 + (index % 3)}-0${index + 3}-15`,
    })),
  );
  protected readonly tabs = computed<ScTabOption<string>[]>(() => [
    { value: 'documents', label: 'Documents', count: this.documents().length },
    { value: 'arrival', label: 'Arrival notice' },
    { value: 'defects', label: 'Defects', count: 0 },
  ]);
}
