import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ScBadgeComponent,
  ScButtonComponent,
  ScCheckboxComponent,
  ScChipComponent,
  ScDialogCardComponent,
  ScDialogHeaderComponent,
  ScDropdownComponent,
  ScEmptyStateComponent,
  ScFlatPickerComponent,
  ScIconButtonComponent,
  ScIconComponent,
  ScInputComponent,
  ScInsightComponent,
  ScListItemComponent,
  ScLoadingPlaceholderComponent,
  ScMultiSelectComponent,
  ScPageHeaderComponent,
  ScPaginatorComponent,
  ScPanelComponent,
  ScRatingComponent,
  ScRatingScaleComponent,
  ScSearchInputComponent,
  ScSearchableSelectComponent,
  ScSegmentedComponent,
  ScSelectComponent,
  ScStatComponent,
  ScTabsComponent,
  ScTextareaComponent,
  ScTimePickerComponent,
  ScYearPickerComponent,
} from 'seacotools';
import { CATALOG, GROUPS } from '../docs/catalog';
import { FlagComponent } from '../docs/ui/flag.component';

@Component({
  selector: 'app-home',
  imports: [
    FlagComponent,
    RouterLink,
    ScBadgeComponent,
    ScButtonComponent,
    ScCheckboxComponent,
    ScChipComponent,
    ScDialogCardComponent,
    ScDialogHeaderComponent,
    ScDropdownComponent,
    ScEmptyStateComponent,
    ScFlatPickerComponent,
    ScIconButtonComponent,
    ScIconComponent,
    ScInputComponent,
    ScInsightComponent,
    ScListItemComponent,
    ScLoadingPlaceholderComponent,
    ScMultiSelectComponent,
    ScPageHeaderComponent,
    ScPaginatorComponent,
    ScPanelComponent,
    ScRatingComponent,
    ScRatingScaleComponent,
    ScSearchInputComponent,
    ScSearchableSelectComponent,
    ScSegmentedComponent,
    ScSelectComponent,
    ScStatComponent,
    ScTabsComponent,
    ScTextareaComponent,
    ScTimePickerComponent,
    ScYearPickerComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
})
export class HomeComponent {
  protected readonly groups = GROUPS.map((group) => ({
    ...group,
    entries: CATALOG.filter((entry) => entry.group === group.id),
  }));
  protected readonly days = [
    { value: 7, label: '7 days' },
    { value: 14, label: '14 days' },
  ];
  protected readonly tabs = [
    { value: 1, label: 'Documents', count: 12 },
    { value: 2, label: 'Surveys' },
  ];
  protected readonly facts = [{ label: 'IMO', value: 9234567 }];
}
