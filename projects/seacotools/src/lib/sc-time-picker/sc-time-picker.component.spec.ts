import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ScTimePickerComponent } from './sc-time-picker.component';

@Component({
  imports: [ReactiveFormsModule, ScTimePickerComponent],
  template: `<sc-time-picker [formControl]="control" />`,
})
class HostComponent {
  control = new FormControl<string | null>(null);
}

describe('ScTimePickerComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let control: FormControl<string | null>;
  let input: HTMLInputElement;
  let emitted: (string | null)[];

  function setup(value: string | null): void {
    fixture = TestBed.createComponent(HostComponent);
    control = fixture.componentInstance.control;
    control.setValue(value);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
    emitted = [];
    control.valueChanges.subscribe((newValue) => emitted.push(newValue));
  }

  function type(text: string): void {
    input.value = text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  const leave = () => input.dispatchEvent(new FocusEvent('blur'));

  afterEach(() => fixture.destroy());

  it('does not change the form when the user passes through an empty field', () => {
    setup(null);
    leave();
    expect(emitted).toEqual([]);
    expect(control.pristine).toBeTrue();
  });

  it('sets the form to null when the time is removed', () => {
    setup('09:30');
    type('');
    leave();
    expect(control.value).toBeNull();
    expect(control.dirty).toBeTrue();
  });

  it('passes a typed time to the form', () => {
    setup('09:30');
    type('0715');
    leave();
    expect(input.value).toBe('07:15');
    expect(control.value).toBe('07:15');
  });

  it('changes only the time of an ISO value', () => {
    setup('2026-03-14T18:45:00.000Z');
    type('0715');
    leave();
    expect(control.value).toBe('2026-03-14T07:15:00.000Z');
  });
});
