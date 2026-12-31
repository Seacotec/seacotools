import { TestBed } from '@angular/core/testing';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ValidatorHelperService } from './validator-helper.service';

describe('ValidatorHelperService', () => {
  let service: ValidatorHelperService;

  beforeEach(() => (service = TestBed.inject(ValidatorHelperService)));

  const createForm = () =>
    new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('agent@', Validators.email),
      port: new FormGroup({ code: new FormControl('', Validators.required) }),
      phones: new FormArray([new FormControl('', Validators.required)]),
      crew: new FormArray([new FormGroup({ rank: new FormControl('', Validators.required) })]),
    });

  it('returns the errors of a control only once it was used', () => {
    const control = new FormControl('', Validators.required);
    expect(service.getControlErrors(control)).toBeNull();
    control.markAsTouched();
    expect(service.getControlErrors(control)).toEqual({ required: true });
    expect(service.getControlErrors(null)).toBeNull();
  });

  it('collects the errors of nested groups and arrays with their path', () => {
    const form = createForm();
    expect(service.getFormErrors(form)).toEqual({});
    form.markAllAsTouched();
    expect(Object.keys(service.getFormErrors(form))).toEqual([
      'name',
      'email',
      'port.code',
      'phones[0]',
      'crew[0].rank',
    ]);
  });

  it('checks a field for one error', () => {
    const form = createForm();
    expect(service.hasFieldError(form, 'name', 'required')).toBeTrue();
    expect(service.hasFieldError(form, 'name', 'email')).toBeFalse();
    expect(service.hasFieldError(form, 'unknown', 'required')).toBeFalse();
  });

  it('returns the text of the first error of a field', () => {
    const form = createForm();
    expect(service.getFieldErrorMessage(form, 'name')).toBe('Required!');
    expect(service.getFieldErrorMessage(form, 'email')).toBe('Must be a valid email.');
    expect(service.getFieldErrorMessage(form, 'unknown')).toBe('');
  });
});
