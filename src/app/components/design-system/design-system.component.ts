import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { DsSectionComponent } from './ds-section.component';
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
import { ScNavHeaderComponent, ScNavItem } from '../../../../projects/seacotools/src/lib/sc-nav-header/sc-nav-header.component';
import { ScEmptyStateComponent } from '../../../../projects/seacotools/src/lib/sc-empty-state/sc-empty-state.component';
import { ScLoadingPlaceholderComponent } from '../../../../projects/seacotools/src/lib/sc-loading-placeholder/sc-loading-placeholder.component';
import { ScPageHeaderComponent, ScPageHeaderFact } from '../../../../projects/seacotools/src/lib/sc-page-header/sc-page-header.component';
import { ScSidebarListComponent, ScSidebarListItem } from '../../../../projects/seacotools/src/lib/sc-sidebar-list/sc-sidebar-list.component';
import { ScTabsComponent, ScTabOption } from '../../../../projects/seacotools/src/lib/sc-tabs/sc-tabs.component';
import { ScChipComponent } from '../../../../projects/seacotools/src/lib/sc-chip/sc-chip.component';
import { ScFlatPickerComponent } from '../../../../projects/seacotools/src/lib/sc-flatpicker/sc-flat-picker.component';
import { ScRatingComponent } from '../../../../projects/seacotools/src/lib/sc-rating/sc-rating.component';
import { ScRatingScaleComponent } from '../../../../projects/seacotools/src/lib/sc-rating-scale/sc-rating-scale.component';
import { ScInsightComponent } from '../../../../projects/seacotools/src/lib/sc-insight/sc-insight.component';
import { ScStatComponent } from '../../../../projects/seacotools/src/lib/sc-stat/sc-stat.component';
import { ScYearPickerComponent } from '../../../../projects/seacotools/src/lib/sc-year-picker/sc-year-picker.component';

type DesignSystemTab = 'foundations' | 'actions' | 'data' | 'navigation' | 'panels';

interface ColorTokenGroup {
  name: string;
  tokens: { name: string; variable: string }[];
}

interface DemoPort {
  name: string;
  code: string;
  summary: string;
  inPort: number;
  overdue: number;
}

interface DemoNotification {
  id: number;
  category: string;
  icon: string;
  tone: ScTone;
  title: string;
  time: string;
  read: boolean;
}

@Component({
  selector: 'app-design-system',
  imports: [ReactiveFormsModule, DsSectionComponent, ScIconComponent, ScIconButtonComponent, ScButtonComponent, ScDialogHeaderComponent, ScDialogCardComponent, ScPanelComponent, ScBadgeComponent, ScListItemComponent, ScSegmentedComponent, ScSearchInputComponent, ScEmptyStateComponent, ScLoadingPlaceholderComponent, ScNavHeaderComponent, ScPageHeaderComponent, ScSidebarListComponent, ScTabsComponent, ScChipComponent, ScStatComponent, ScInsightComponent, ScRatingComponent, ScRatingScaleComponent, ScYearPickerComponent, ScFlatPickerComponent],
  templateUrl: './design-system.component.html',
  host: { '(document:click)': 'closeNotificationsOnOutsideClick($event)' },
})
export class DesignSystemComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  pageTabs: ScTabOption<DesignSystemTab>[] = [
    { value: 'foundations', label: 'Foundations' },
    { value: 'actions', label: 'Actions & inputs' },
    { value: 'data', label: 'Data display' },
    { value: 'navigation', label: 'Navigation & layout' },
    { value: 'panels', label: 'Panels & dialogs' },
  ];
  private requestedTab = toSignal(this.route.queryParamMap.pipe(map((params) => params.get('tab'))), { initialValue: null });
  activeTab = computed<DesignSystemTab>(() => this.pageTabs.find((tab) => tab.value === this.requestedTab())?.value ?? 'foundations');

  selectTab(tab: DesignSystemTab): void {
    this.router.navigate([], { relativeTo: this.route, queryParams: { tab }, queryParamsHandling: 'merge', replaceUrl: true });
  }

  constructor() {
    afterNextRender(() => {
      this.refreshColorValues();
      const observer = new MutationObserver(() => this.refreshColorValues());
      const themeAttributes = { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] };
      observer.observe(document.documentElement, themeAttributes);
      observer.observe(document.body, themeAttributes);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  vesselFacts: ScPageHeaderFact[] = [
    { label: 'IMO', value: 9123456 },
    { label: 'Type', value: 'Bulk carrier', hideBelow: 'xl' },
    { label: 'GT', value: '32,500 t', hideBelow: 'xl' },
  ];

  vesselItems: ScSidebarListItem[] = [
    { id: 1, title: 'MV Seaco Demo', shortTitle: 'MSD', subtitle: 'IMO 9123456' },
    { id: 2, title: 'MV Baltic Star', subtitle: 'IMO 9234567', tag: '<5k GT', tagTooltip: 'Below 5.000 GT' },
    { id: 3, title: 'MV Nordic Wave', subtitle: 'IMO 9345678' },
  ];
  selectedVesselId: string | number = 1;
  sidebarCollapsed = false;
  multiSelectedIds: (string | number)[] = [1];
  multiCollapsed = false;
  pickerYear = new Date().getFullYear() - 1;
  rangeStart = new FormControl<string | null>(`${new Date().getFullYear() - 1}-01-01`);
  rangeEnd = new FormControl<string | null>(`${new Date().getFullYear() - 1}-12-31`);

  get selectedVesselTitle(): string {
    return this.vesselItems.find((item) => item.id === this.selectedVesselId)?.title ?? '';
  }

  docTabs: ScTabOption<string>[] = [
    { value: 'periodical', label: 'Periodical' },
    { value: 'non-periodical', label: 'Non-periodical', count: 12 },
    { value: 'certificates', label: 'Certificates' },
  ];
  activeDocTab = 'periodical';

  chipCategories = ['Regulatory', 'Technical', 'Safety'];
  activeChips = new Set<string>(['Technical']);
  showArchived = false;
  ratings = ['A', 'B', 'C', 'D', 'E'];

  toggleChip(category: string): void {
    this.activeChips.has(category) ? this.activeChips.delete(category) : this.activeChips.add(category);
    this.activeChips = new Set(this.activeChips);
  }

  iconButtonTones: { tone: ScIconButtonTone; icon: string }[] = [
    { tone: 'accent', icon: 'pencil-square' },
    { tone: 'success', icon: 'envelope' },
    { tone: 'warning', icon: 'no-symbol' },
    { tone: 'danger', icon: 'trash' },
  ];
  buttonAppearances: ('default' | 'outline' | 'soft')[] = ['default', 'outline', 'soft'];
  buttonColors: ('blue' | 'light' | 'gray' | 'dark' | 'green' | 'yellow' | 'red' | 'purple')[] = ['blue', 'light', 'gray', 'dark', 'green', 'yellow', 'red', 'purple'];

  navItems: ScNavItem[] = [
    { path: '/design-system', label: 'Design system', icon: 'squares-2x2', exact: true },
    { path: '/inputs', label: 'Inputs', icon: 'pencil-square', groupLabel: 'Components' },
    { path: '/tables', label: 'Tables', icon: 'folder' },
    { path: '/buttons', label: 'Buttons', icon: 'check-badge', count: 3 },
    { path: '/validations', label: 'Validations', icon: 'cog-6-tooth' },
  ];

  notificationsOpen = signal(false);
  notificationToneClasses: Record<ScTone, string> = {
    success: 'bg-sc-success-bg text-sc-success-fg',
    warning: 'bg-sc-warning-bg text-sc-warning-fg',
    danger: 'bg-sc-danger-bg text-sc-danger-fg',
    info: 'bg-sc-info-bg text-sc-info-fg',
    neutral: 'bg-sc-neutral-bg text-sc-neutral-fg',
  };
  notifications = signal<DemoNotification[]>([
    { id: 1, category: 'Release', icon: 'rocket-launch', tone: 'info', title: 'Welcome to SEACOSTAR v.26.7', time: '94 days ago', read: false },
    { id: 2, category: 'Release', icon: 'rocket-launch', tone: 'info', title: 'Welcome to SEACOSTAR v26.5', time: '115 days ago', read: false },
    { id: 3, category: 'Settings', icon: 'cog-8-tooth', tone: 'warning', title: 'Certificate expires in 7 days', time: '2 hours ago', read: false },
  ]);
  unreadNotifications = computed(() => this.notifications().filter((notification) => !notification.read));
  unreadCount = computed(() => this.unreadNotifications().length);

  tones: ScTone[] = ['success', 'warning', 'danger', 'info', 'neutral'];

  colorGroups: ColorTokenGroup[] = [
    {
      name: 'Neutral',
      tokens: [
        { name: 'surface', variable: '--sc-surface' },
        { name: 'card', variable: '--sc-card' },
        { name: 'muted', variable: '--sc-muted' },
        { name: 'muted-hover', variable: '--sc-muted-hover' },
        { name: 'border', variable: '--sc-border' },
      ],
    },
    {
      name: 'Brand',
      tokens: [
        { name: 'accent', variable: '--sc-accent' },
        { name: 'accent-soft', variable: '--sc-accent-soft' },
        { name: 'primary', variable: '--sc-primary' },
        { name: 'primary-hover', variable: '--sc-primary-hover' },
        { name: 'primary-soft', variable: '--sc-primary-soft' },
        { name: 'primary-ring', variable: '--sc-primary-ring' },
      ],
    },
    {
      name: 'Selection',
      tokens: [
        { name: 'selected-bg', variable: '--sc-selected-bg' },
        { name: 'selected-bar', variable: '--sc-selected-bar' },
        { name: 'list-selected', variable: '--sc-list-selected-bg' },
      ],
    },
    {
      name: 'Status',
      tokens: [
        { name: 'success', variable: '--sc-success-bg' },
        { name: 'warning', variable: '--sc-warning-bg' },
        { name: 'danger', variable: '--sc-danger-bg' },
        { name: 'info', variable: '--sc-info-bg' },
      ],
    },
  ];
  colorValues = signal<Record<string, string>>({});
  copiedVariable = signal('');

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
  controlsSearch = signal('');
  controlsWindowDays = signal(14);
  trackWindowDays = signal(14);
  insightActive = signal(false);
  statusFilter = signal('all');
  statusOptions: ScSegmentOption<string>[] = [
    { value: 'all', label: 'All', count: 126 },
    { value: 'validated', label: 'Validated', count: 125, dot: 'success' },
    { value: 'pending', label: 'Pending', count: 1, dot: 'warning' },
    { value: 'issues', label: 'Issues', count: 0, dot: 'danger' },
  ];
  selectedCode = signal('SGSIN');
  loading = signal(false);

  filteredPorts = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.ports.filter((port) => !term || port.name.toLowerCase().includes(term) || port.code.toLowerCase().includes(term));
  });

  selectedPort = computed(() => this.ports.find((port) => port.code === this.selectedCode()));

  markAllAsRead(): void {
    this.notifications.update((list) => list.map((notification) => ({ ...notification, read: true })));
  }

  closeNotificationsOnOutsideClick(event: Event): void {
    if (!(event.target as HTMLElement).closest('[data-notifications]')) {
      this.notificationsOpen.set(false);
    }
  }

  copyVariable(variable: string): void {
    navigator.clipboard.writeText(variable).then(() => {
      this.copiedVariable.set(variable);
      setTimeout(() => this.copiedVariable.update((current) => (current === variable ? '' : current)), 1200);
    });
  }

  private refreshColorValues(): void {
    const probe = document.createElement('div');
    probe.style.display = 'none';
    document.body.appendChild(probe);
    const values: Record<string, string> = {};
    for (const group of this.colorGroups) {
      for (const token of group.tokens) {
        probe.style.backgroundColor = `var(${token.variable})`;
        values[token.variable] = this.toHex(getComputedStyle(probe).backgroundColor);
      }
    }
    probe.remove();
    this.colorValues.set(values);
  }

  // Converts rgb()/rgba() to hex; other color syntaxes are shown as returned
  private toHex(color: string): string {
    const match = color.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+%?))?\s*\)$/);
    if (!match) return color;
    const channels = [match[1], match[2], match[3]].map((channel) => Number(channel).toString(16).padStart(2, '0'));
    const alphaRaw = match[4];
    const alpha = alphaRaw === undefined ? 1 : alphaRaw.endsWith('%') ? parseFloat(alphaRaw) / 100 : parseFloat(alphaRaw);
    if (alpha < 1) channels.push(Math.round(alpha * 255).toString(16).padStart(2, '0'));
    return `#${channels.join('')}`;
  }

  reload(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2000);
  }
}
