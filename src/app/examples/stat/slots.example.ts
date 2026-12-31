import { Component } from '@angular/core';
import { ScIconButtonComponent, ScIconComponent, ScStatComponent } from 'seacotools';

@Component({
  selector: 'example-stat-slots',
  imports: [ScIconButtonComponent, ScIconComponent, ScStatComponent],
  template: `
    <div class="grid max-w-3xl gap-4 sm:grid-cols-3">
      <sc-stat label="Distance sailed" value="48,210 nm">
        <sc-icon scStatIcon name="map" class="h-5 w-5" />
      </sc-stat>
      <sc-stat label="CO₂ emitted" value="9,870 t" valueClass="text-sc-danger-fg">
        <span scStatHint class="text-xs text-sc-subtle">4% above last year</span>
      </sc-stat>
      <sc-stat label="Open defects" value="7">
        <sc-icon-button scStatAction icon="arrow-right" label="Open the defect list" />
      </sc-stat>
    </div>
  `,
})
export class StatSlotsExample {}
