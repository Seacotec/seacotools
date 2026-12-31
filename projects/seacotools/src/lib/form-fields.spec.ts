import { Component, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScCheckboxComponent } from './sc-checkbox/sc-checkbox.component';
import { ScFlatPickerComponent } from './sc-flatpicker/sc-flat-picker.component';
import { ScInputComponent } from './sc-input/sc-input.component';
import { ScMultiSelectComponent } from './sc-multi-select/sc-multi-select.component';
import { ScSearchInputComponent } from './sc-search-input/sc-search-input.component';
import { ScSearchableSelectComponent } from './sc-searchable-select/sc-searchable-select.component';
import { ScSelectComponent } from './sc-select/sc-select.component';
import { ScTextareaComponent } from './sc-textarea/sc-textarea.component';
import { ScTimePickerComponent } from './sc-time-picker/sc-time-picker.component';

const FIELDS: [selector: string, component: Type<unknown>, nativeField: string][] = [
  ['sc-input', ScInputComponent, 'input'],
  ['sc-textarea', ScTextareaComponent, 'textarea'],
  ['sc-select', ScSelectComponent, 'select'],
  ['sc-searchable-select', ScSearchableSelectComponent, '.ng-input input'],
  ['sc-multi-select', ScMultiSelectComponent, '.ng-input input'],
  ['sc-checkbox', ScCheckboxComponent, 'input'],
  ['sc-flatpicker', ScFlatPickerComponent, 'input'],
  ['sc-time-picker', ScTimePickerComponent, 'input'],
  ['sc-search-input', ScSearchInputComponent, 'input'],
];

function createHost(selector: string, component: Type<unknown>): Type<{ control: FormControl<unknown> }> {
  @Component({
    imports: [ReactiveFormsModule, component],
    template: `<${selector} [formControl]="control" />`,
  })
  class HostComponent {
    control = new FormControl<unknown>(null);
  }
  return HostComponent;
}

describe('Form fields', () => {
  for (const [selector, component, nativeField] of FIELDS) {
    it(`${selector} is touched once the user leaves it, and not before`, () => {
      const fixture = TestBed.createComponent(createHost(selector, component));
      const { control } = fixture.componentInstance;
      fixture.detectChanges();
      const field = fixture.nativeElement.querySelector(nativeField) as HTMLElement;

      field.dispatchEvent(new FocusEvent('focus'));
      expect(control.touched).withContext('after entering').toBeFalse();
      field.dispatchEvent(new FocusEvent('blur'));
      expect(control.touched).withContext('after leaving').toBeTrue();
      expect(control.pristine).withContext('value unchanged').toBeTrue();
      fixture.destroy();
    });
  }
});
