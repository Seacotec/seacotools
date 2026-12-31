import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Options } from 'flatpickr/dist/types/options';
import { ScFlatPickerComponent } from './sc-flat-picker.component';

const START = '2026-03-14T09:30:00.000Z';

@Component({
  imports: [ReactiveFormsModule, ScFlatPickerComponent],
  template: `
    <h1>Outside</h1>
    <sc-flatpicker
      [formControl]="control"
      [options]="options"
      [timezone]="timezone"
      [minDate]="minDate"
      [errors]="errors"
      [showAllErrors]="showAllErrors"
    />
  `,
})
class HostComponent {
  control = new FormControl<string | null>(START);
  options: Partial<Options> = {};
  timezone: 'local' | 'utc' = 'utc';
  minDate = '';
  errors: Record<string, boolean> | null = null;
  showAllErrors = false;
}

describe('ScFlatPickerComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let input: HTMLInputElement;
  let emitted: (string | null)[];

  function setup(values: Partial<HostComponent> = {}): void {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    update(values);
    input = fixture.nativeElement.querySelector('input');
    emitted = [];
    host.control.valueChanges.subscribe((value) => emitted.push(value));
  }

  function update(values: Partial<HostComponent>): void {
    Object.assign(host, values);
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
  }

  const calendar = () => document.querySelector<HTMLElement>('.flatpickr-calendar.open');
  const wait = (milliseconds = 0) => new Promise((resolve) => setTimeout(resolve, milliseconds));

  function open(): void {
    input.dispatchEvent(new FocusEvent('focus'));
    input.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(calendar()).withContext('calendar is open').not.toBeNull();
  }

  function leave(): void {
    input.dispatchEvent(new FocusEvent('blur'));
  }

  async function clickOutside(): Promise<void> {
    fixture.nativeElement.querySelector('h1').dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await wait();
    leave();
  }

  afterEach(() => fixture.destroy());

  describe('typed text', () => {
    it('reaches the form on a click outside', async () => {
      setup();
      open();
      input.value = '2026-05-05';
      await clickOutside();
      expect(emitted).toEqual(['2026-05-05T00:00:00.000Z']);
    });

    it('reaches the form when the field is left with the keyboard', () => {
      setup();
      open();
      input.value = '2026-05-05';
      leave();
      expect(emitted).toEqual(['2026-05-05T00:00:00.000Z']);
    });

    it('sets the form to null when the field was cleared', async () => {
      setup();
      open();
      input.value = '';
      await clickOutside();
      expect(host.control.value).toBeNull();
    });

    it('includes the time', async () => {
      setup({ options: { enableTime: true } });
      open();
      input.value = '2026-05-05 17:45';
      await clickOutside();
      expect(host.control.value).toBe('2026-05-05T17:45:00.000Z');
    });

    it('is read in the local time zone by default', async () => {
      setup({ timezone: 'local' });
      open();
      input.value = '2026-05-05';
      await clickOutside();
      expect(host.control.value).toBe(new Date(2026, 4, 5).toISOString());
    });

    it('that is not a date empties both the field and the form', async () => {
      setup();
      open();
      input.value = 'abc';
      await clickOutside();
      expect(input.value).toBe('');
      expect(host.control.value).toBeNull();
    });

    it('is not sent after the component was destroyed', async () => {
      setup();
      open();
      input.value = '2026-05-05';
      fixture.destroy();
      await wait();
      expect(host.control.value).toBe(START);
    });

    it('survives a later change of the range after an earlier date was refused', async () => {
      setup({ minDate: '2026-04-01' });
      open();
      input.value = '2026-05-05';
      await clickOutside();
      update({ minDate: '2026-01-01' });
      expect(input.value).toBe('2026-05-05');
      expect(host.control.value).toBe('2026-05-05T00:00:00.000Z');
    });
  });

  describe('opening and closing without a change', () => {
    it('keeps the value with its time and the form pristine', async () => {
      setup();
      open();
      await clickOutside();
      expect(host.control.value).toBe(START);
      expect(emitted).toEqual([]);
      expect(host.control.pristine).toBeTrue();
    });

    it('keeps a value outside the range', async () => {
      setup({ minDate: '2026-04-01' });
      expect(input.value).toBe('');
      open();
      await clickOutside();
      expect(host.control.value).toBe(START);
      expect(emitted).toEqual([]);
    });

    it('keeps the value after the range has moved', async () => {
      setup();
      update({ minDate: '2026-04-01' });
      open();
      await clickOutside();
      expect(host.control.value).toBe(START);
    });

    it('keeps a value set from code', async () => {
      setup();
      host.control.setValue('2026-06-01T08:00:00.000Z');
      emitted = [];
      open();
      await clickOutside();
      expect(host.control.value).toBe('2026-06-01T08:00:00.000Z');
      expect(emitted).toEqual([]);
    });
  });

  describe('calendar', () => {
    it('sends a picked day once', async () => {
      setup();
      open();
      const days = Array.from(calendar()!.querySelectorAll<HTMLElement>('.flatpickr-day:not(.prevMonthDay)'));
      days.find((day) => day.textContent === '20')!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await wait();
      expect(input.value).toBe('2026-03-20');
      expect(emitted).toEqual(['2026-03-20T00:00:00.000Z']);
    });

    it('sends a time changed with the arrows', async () => {
      setup({ options: { enableTime: true } });
      open();
      calendar()!
        .querySelector('.flatpickr-time .arrowUp')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await clickOutside();
      expect(input.value).toBe('2026-03-14 10:30');
      expect(host.control.value).toBe('2026-03-14T10:30:00.000Z');
    });

    it('still calls onClose from the options', async () => {
      const onClose = jasmine.createSpy('onClose');
      setup({ options: { onClose: [onClose] } });
      open();
      await clickOutside();
      expect(onClose).toHaveBeenCalled();
    });
  });

  it('shows a red border right away with showAllErrors', () => {
    setup({ errors: { required: true } });
    expect(input.className).not.toContain('border-red-500');
    update({ showAllErrors: true });
    expect(input.className).toContain('border-red-500');
    expect(fixture.nativeElement.textContent).toContain('Required!');
  });
});
