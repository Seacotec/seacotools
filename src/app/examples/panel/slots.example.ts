import { Component, computed, signal } from '@angular/core';
import {
  ScEmptyStateComponent,
  ScIconButtonComponent,
  ScIconComponent,
  ScListItemComponent,
  ScPanelComponent,
  ScSearchInputComponent,
} from 'seacotools';

@Component({
  selector: 'example-panel-slots',
  imports: [
    ScEmptyStateComponent,
    ScIconButtonComponent,
    ScIconComponent,
    ScListItemComponent,
    ScPanelComponent,
    ScSearchInputComponent,
  ],
  template: `
    <div class="h-96 max-w-lg">
      <sc-panel
        class="h-full"
        title="Ports"
        headerAlign="center"
        [titleBadge]="results().length"
        [padded]="false"
      >
        <sc-icon scPanelIcon name="map-pin" class="h-6 w-6" />
        <sc-icon-button scPanelActions icon="plus" label="Add port" />
        <sc-search-input scPanelToolbar placeholder="Search port" [(value)]="term" />
        @for (port of results(); track port) {
          <sc-list-item [title]="port" subtitle="Terminal and agent data" />
        } @empty {
          <sc-empty-state title="No ports found" description="Try a different name." />
        }
        <span scPanelFooter class="text-xs text-sc-subtle">Updated 5 minutes ago</span>
      </sc-panel>
    </div>
  `,
})
export class PanelSlotsExample {
  private readonly ports = [
    'Antwerp',
    'Hamburg',
    'Houston',
    'Izmir',
    'Piraeus',
    'Rotterdam',
    'Santos',
    'Singapore',
  ];
  protected readonly term = signal('');
  protected readonly results = computed(() =>
    this.ports.filter((port) => port.toLowerCase().includes(this.term().toLowerCase())),
  );
}
