import { Component, computed, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScButtonComponent } from '../../../../projects/seacotools/src/lib/sc-button/sc-button.component';
import { ScDialogHeaderComponent } from '../../../../projects/seacotools/src/lib/sc-dialog-header/sc-dialog-header.component';
import { ScDialogCardComponent } from '../../../../projects/seacotools/src/lib/sc-dialog-card/sc-dialog-card.component';
import { ScIconComponent } from '../../../../projects/seacotools/src/lib/sc-icon/sc-icon.component';
import { ScIconButtonComponent, ScIconButtonTone } from '../../../../projects/seacotools/src/lib/sc-icon-button/sc-icon-button.component';
import { ScBadgeComponent, ScTone } from '../../../../projects/seacotools/src/lib/sc-badge/sc-badge.component';
import { ScPanelComponent } from '../../../../projects/seacotools/src/lib/sc-panel/sc-panel.component';
import { ScListItemComponent } from '../../../../projects/seacotools/src/lib/sc-list-item/sc-list-item.component';
import { ScSegmentedComponent, ScSegmentOption } from '../../../../projects/seacotools/src/lib/sc-segmented/sc-segmented.component';
import { ScSearchInputComponent } from '../../../../projects/seacotools/src/lib/sc-search-input/sc-search-input.component';
import { ScEmptyStateComponent } from '../../../../projects/seacotools/src/lib/sc-empty-state/sc-empty-state.component';
import { ScLoadingPlaceholderComponent } from '../../../../projects/seacotools/src/lib/sc-loading-placeholder/sc-loading-placeholder.component';

interface DemoPort {
  name: string;
  code: string;
  summary: string;
  inPort: number;
  overdue: number;
}

@Component({
  selector: 'app-design-system',
  imports: [ReactiveFormsModule, ScIconComponent, ScIconButtonComponent, ScButtonComponent, ScDialogHeaderComponent, ScDialogCardComponent, ScPanelComponent, ScBadgeComponent, ScListItemComponent, ScSegmentedComponent, ScSearchInputComponent, ScEmptyStateComponent, ScLoadingPlaceholderComponent],
  templateUrl: './design-system.component.html',
})
export class DesignSystemComponent {
  iconButtonTones: { tone: ScIconButtonTone; icon: string }[] = [
    { tone: 'accent', icon: 'pencil-square' },
    { tone: 'success', icon: 'envelope' },
    { tone: 'warning', icon: 'no-symbol' },
    { tone: 'danger', icon: 'trash' },
  ];
  buttonAppearances: ('default' | 'outline' | 'soft')[] = ['default', 'outline', 'soft'];
  buttonColors: ('blue' | 'light' | 'gray' | 'dark' | 'green' | 'yellow' | 'red' | 'purple')[] = ['blue', 'light', 'gray', 'dark', 'green', 'yellow', 'red', 'purple'];

  tones: ScTone[] = ['success', 'warning', 'danger', 'info', 'neutral'];

  colorTokens = [
    { name: 'surface', variable: '--sc-surface' },
    { name: 'muted', variable: '--sc-muted' },
    { name: 'muted-hover', variable: '--sc-muted-hover' },
    { name: 'border', variable: '--sc-border' },
    { name: 'accent', variable: '--sc-accent' },
    { name: 'accent-soft', variable: '--sc-accent-soft' },
    { name: 'success', variable: '--sc-success-bg' },
    { name: 'warning', variable: '--sc-warning-bg' },
    { name: 'danger', variable: '--sc-danger-bg' },
    { name: 'info', variable: '--sc-info-bg' },
  ];

  windowOptions: ScSegmentOption<number>[] = [
    { value: 7, label: '7 days' },
    { value: 14, label: '14 days' },
    { value: 30, label: '30 days' },
  ];

  ports: DemoPort[] = [
    { name: 'Rotterdam', code: 'NLRTM', summary: '3 calls · next in 2 days', inPort: 1, overdue: 0 },
    { name: 'Singapore', code: 'SGSIN', summary: '5 calls · next today', inPort: 2, overdue: 1 },
    { name: 'Izmir', code: 'TRIZM', summary: '1 call · next in 9 days', inPort: 0, overdue: 0 },
    { name: 'Houston', code: 'USHOU', summary: '2 calls · next in 5 days', inPort: 0, overdue: 2 },
  ];

  search = signal('');
  searchControl = new FormControl('');
  windowDays = signal(14);
  selectedCode = signal('SGSIN');
  loading = signal(false);

  filteredPorts = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.ports.filter((port) => !term || port.name.toLowerCase().includes(term) || port.code.toLowerCase().includes(term));
  });

  selectedPort = computed(() => this.ports.find((port) => port.code === this.selectedCode()));

  reload(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2000);
  }
}
