import { NgClass } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { ScBadgeComponent, ScTone } from '../../../../projects/seacotools/src/lib/sc-badge/sc-badge.component';
import { ScIconComponent } from '../../../../projects/seacotools/src/lib/sc-icon/sc-icon.component';

interface DemoReport {
  id: number;
  date: string;
  type: string;
  status: 'Okay' | 'Locked' | 'Error';
  location: string;
  charterer: string;
  bunkers: { name: string; amount: number }[];
}

interface DemoVessel {
  name: string;
  imo: number;
  flag: string;
  grossTonnage: number;
}

@Component({
  selector: 'app-table-styles',
  imports: [NgClass, ScBadgeComponent, ScIconComponent],
  templateUrl: './table-styles.component.html',
})
export class TableStylesComponent {
  vessels: DemoVessel[] = [
    { name: 'A LA MARINE', imo: 9386524, flag: 'Belgium', grossTonnage: 16023 },
    { name: 'AFRICAN WIND', imo: 9423633, flag: 'Portugal', grossTonnage: 20973 },
    { name: 'AGAETE', imo: 9044932, flag: 'Antigua And Barbuda', grossTonnage: 2480 },
    { name: 'AILA', imo: 9354337, flag: 'Finland', grossTonnage: 9131 },
    { name: 'ALAND', imo: 9147459, flag: 'Antigua And Barbuda', grossTonnage: 1996 },
    { name: 'ANNIKA BRAREN', imo: 9849148, flag: 'Germany', grossTonnage: 2996 },
  ];

  reports: DemoReport[] = [
    {
      id: 1,
      date: 'Mar 16, 2026 13:00',
      type: 'Off Hire End',
      status: 'Okay',
      location: 'Lat 51 42.1N Long 003 15.7E',
      charterer: 'Charterer1',
      bunkers: [
        { name: 'MGO LS', amount: 28.8 },
        { name: 'HFO LS', amount: 135.4 },
      ],
    },
    {
      id: 2,
      date: 'Feb 12, 2026 21:35',
      type: 'Off Hire Start',
      status: 'Okay',
      location: 'EMS ANCHORAGE 9',
      charterer: 'Charterer1',
      bunkers: [
        { name: 'MGO LS', amount: 101 },
        { name: 'HFO LS', amount: 135.4 },
        { name: 'HFO ULS', amount: 5.7 },
      ],
    },
    {
      id: 3,
      date: 'Dec 29, 2024 21:31',
      type: 'Charter Start',
      status: 'Locked',
      location: 'Vancouver',
      charterer: 'Charterer1',
      bunkers: [{ name: 'MGO LS', amount: 184.93 }],
    },
    {
      id: 4,
      date: 'Nov 03, 2024 08:10',
      type: 'Bunkering',
      status: 'Error',
      location: 'Singapore',
      charterer: 'Charterer2',
      bunkers: [{ name: 'HFO ULS', amount: 12.5 }],
    },
  ];

  vesselColumns: { field: keyof DemoVessel; label: string; numeric?: boolean }[] = [
    { field: 'name', label: 'Vessel name' },
    { field: 'imo', label: 'IMO' },
    { field: 'flag', label: 'Flag state' },
    { field: 'grossTonnage', label: 'Gross tonnage', numeric: true },
  ];

  sortField = signal<keyof DemoVessel | null>(null);
  sortDirection = signal<'ascending' | 'descending'>('ascending');

  sortedVessels = computed(() => {
    const field = this.sortField();
    if (!field) return this.vessels;
    const direction = this.sortDirection() === 'ascending' ? 1 : -1;
    return [...this.vessels].sort((first, second) => (first[field] > second[field] ? 1 : first[field] < second[field] ? -1 : 0) * direction);
  });

  sortBy(field: keyof DemoVessel): void {
    if (this.sortField() === field) {
      this.sortDirection.update((direction) => (direction === 'ascending' ? 'descending' : 'ascending'));
    } else {
      this.sortField.set(field);
      this.sortDirection.set('ascending');
    }
  }

  ariaSort(field: keyof DemoVessel): 'ascending' | 'descending' | null {
    return this.sortField() === field ? this.sortDirection() : null;
  }

  selectedReportId = signal<number | null>(2);
  selectedVesselName = signal<string | null>('AILA');

  selectedReport = computed(() => this.reports.find((report) => report.id === this.selectedReportId()));

  statusTone(status: DemoReport['status']): ScTone {
    if (status === 'Okay') return 'success';
    if (status === 'Error') return 'danger';
    return 'neutral';
  }
}
