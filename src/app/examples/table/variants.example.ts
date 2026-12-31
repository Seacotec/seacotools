import { Component } from '@angular/core';
import { TippyDirective } from '@ngneat/helipopper';
import { ScIconButtonComponent } from 'seacotools';

@Component({
  selector: 'example-table-variants',
  imports: [ScIconButtonComponent, TippyDirective],
  template: `
    <div class="sc-table-wrap">
      <table class="sc-table sc-table--compact sc-table--striped sc-table--sentence">
        <thead>
          <tr>
            <th>Document</th>
            <th><span class="sc-th-hint" tp="Date on which the document expires">Valid until</span></th>
            <th class="actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (document of documents; track document.name) {
            <tr>
              <td class="strong">{{ document.name }}</td>
              <td class="nowrap">{{ document.until }}</td>
              <td class="actions">
                <span class="row-actions">
                  <sc-icon-button icon="arrow-down-tray" label="Download" />
                  <sc-icon-button icon="trash" label="Delete" tone="danger" />
                </span>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableVariantsExample {
  protected readonly documents = [
    { name: 'Load line certificate', until: '2027-04-30' },
    { name: 'Safety equipment', until: '2026-09-12' },
    { name: 'Radio licence', until: '2028-01-01' },
    { name: 'Class certificate', until: '2029-06-15' },
  ];
}
