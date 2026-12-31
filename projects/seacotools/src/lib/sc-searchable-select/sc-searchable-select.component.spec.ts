import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScSearchableSelectComponent } from './sc-searchable-select.component';

interface Port {
  name: string;
  region: string;
}

const HAMBURG: Port = { name: 'Hamburg', region: 'North Sea' };
const ROTTERDAM: Port = { name: 'Rotterdam', region: 'North Sea' };
const IZMIR: Port = { name: 'Izmir', region: 'Mediterranean' };

@Component({
  imports: [ReactiveFormsModule, ScSearchableSelectComponent],
  template: `
    <sc-searchable-select
      label="Port"
      displayKey="name"
      [groupBy]="groupBy"
      [options]="options"
      [addTag]="addTag"
      [searchable]="searchable"
      [formControl]="control"
      [errors]="errors"
      [showAllErrors]="showAllErrors"
      (searchChange)="search($event)"
    />
  `,
})
class HostComponent {
  control = new FormControl<unknown>(null);
  options: Port[] = [HAMBURG, ROTTERDAM, IZMIR];
  groupBy = '';
  addTag = false;
  searchable = true;
  errors: Record<string, unknown> | null = null;
  showAllErrors = false;
  terms: string[] = [];
  onSearch?: (term: string) => void;

  search(term: string): void {
    this.terms.push(term);
    this.onSearch?.(term);
  }
}

describe('ScSearchableSelectComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let emitted: unknown[];

  function setup(values: Partial<HostComponent> = {}): void {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    update(values);
    emitted = [];
    host.control.valueChanges.subscribe((value) => emitted.push(value));
  }

  function update(values: Partial<HostComponent> = {}): void {
    Object.assign(host, values);
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
  }

  const element = (): HTMLElement => fixture.nativeElement;
  const input = () => element().querySelector<HTMLInputElement>('.ng-input input')!;
  const shownText = () => element().querySelector('.ng-value .ng-value-label')?.textContent?.trim() ?? '';
  // The dropdown is attached to the body, not to the component.
  const panelTexts = (selector: string) =>
    Array.from(document.querySelectorAll(`.ng-dropdown-panel ${selector}`), (item) => item.textContent!.trim());

  function type(text: string): void {
    element()
      .querySelector('.ng-select-container')!
      .dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    input().value = text;
    input().dispatchEvent(new Event('input', { bubbles: true }));
    update();
  }

  function press(key: string): void {
    input().dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    update();
  }

  function leave(): void {
    press('Tab');
    input().dispatchEvent(new FocusEvent('blur'));
    update();
  }

  afterEach(() => fixture.destroy());

  describe('typed text', () => {
    it('is emitted by searchChange and does not change the form', () => {
      setup();
      type('ham');
      expect(host.terms).toEqual(['ham']);
      expect(emitted).toEqual([]);
      expect(host.control.value).toBeNull();
    });

    it('does not replace the selected option when the field is left', () => {
      setup({ control: new FormControl<unknown>(HAMBURG) });
      type('xy');
      leave();
      expect(shownText()).toBe('Hamburg');
      expect(host.control.value).toBe(HAMBURG);
      expect(emitted).toEqual([]);
    });

    it('can be used to load the options', () => {
      const ports = [
        { name: 'TRIZM', region: '' },
        { name: 'TRIST', region: '' },
      ];
      setup({ options: [] });
      host.onSearch = (term) => (host.options = term === 'tr' ? ports : []);
      type('tr');
      expect(panelTexts('.ng-option')).toEqual(['TRIZM', 'TRIST']);
      press('Enter');
      expect(host.control.value).toBe(ports[0]);
    });

    it('is not possible with searchable off', () => {
      setup({ searchable: false });
      expect(input().readOnly).toBeTrue();
    });
  });

  describe('selection', () => {
    it('filters the options and passes the chosen object to the form', () => {
      setup();
      type('ham');
      expect(panelTexts('.ng-option')).toEqual(['Hamburg']);
      press('Enter');
      expect(emitted).toEqual([HAMBURG]);
      expect(shownText()).toBe('Hamburg');
    });

    it('empties the form when cleared', () => {
      setup({ control: new FormControl<unknown>(HAMBURG) });
      element().querySelector<HTMLElement>('.ng-clear-wrapper')!.click();
      update();
      expect(host.control.value ?? null).toBeNull(); // ng-select reports undefined
      expect(shownText()).toBe('');
    });

    it('shows a value set from code', () => {
      setup();
      host.control.setValue(IZMIR);
      update();
      expect(shownText()).toBe('Izmir');
    });

    it('shows the headings of groupBy', () => {
      setup({ groupBy: 'region' });
      type('');
      expect(panelTexts('.ng-optgroup')).toEqual(['North Sea', 'Mediterranean']);
    });
  });

  describe('addTag', () => {
    it('adds a new value when it is confirmed with Enter', () => {
      setup({ addTag: true });
      type('Bergen');
      press('Enter');
      expect(host.control.value).toEqual(jasmine.objectContaining({ name: 'Bergen' }));
      expect(shownText()).toBe('Bergen');
    });

    it('drops text that was not confirmed', () => {
      setup({ addTag: true });
      type('Bergen');
      leave();
      expect(host.control.value).toBeNull();
      expect(shownText()).toBe('');
    });
  });

  describe('state', () => {
    it('follows the form when it is disabled and enabled', () => {
      setup();
      const isDisabled = () => element().querySelector('.ng-select-disabled') !== null;
      host.control.disable();
      update();
      expect(isDisabled()).toBeTrue();
      host.control.enable();
      update();
      expect(isDisabled()).toBeFalse();
    });

    it('shows the error text of an unused field only with showAllErrors', () => {
      setup({ errors: { required: true } });
      expect(element().textContent).not.toContain('Required!');
      update({ showAllErrors: true });
      expect(element().textContent).toContain('Required!');
    });
  });
});
