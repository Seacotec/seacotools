import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomValidators } from './custom-validators';

describe('CustomValidators', () => {
  describe('numeric', () => {
    const errorOf = (value: unknown, decimalPlaces?: number) =>
      CustomValidators.numeric(decimalPlaces)(new FormControl(value))?.['numeric'] ?? null;

    for (const value of ['12', '-12', '0', 12, 0, ' 7 ']) {
      it(`accepts the whole number ${JSON.stringify(value)}`, () => expect(errorOf(value)).toBeNull());
    }

    for (const value of ['', null, undefined]) {
      it(`leaves the empty value ${JSON.stringify(value)} to Validators.required`, () =>
        expect(errorOf(value)).toBeNull());
    }

    for (const value of ['abc', '12a', '1,5', '1.2.3', '-', '.', '1e5']) {
      it(`refuses ${value}`, () => expect(errorOf(value, 2)).toBe('Must be a valid number'));
    }

    it('limits the decimal places', () => {
      expect(errorOf('7.12', 2)).toBeNull();
      expect(errorOf('7.125', 2)).toBe('Maximum 2 decimal places allowed');
      expect(errorOf('7.12', 1)).toBe('Maximum 1 decimal place allowed');
      expect(errorOf('7.1')).toBe('Maximum 0 decimal places allowed');
    });
  });

  describe('password', () => {
    type PasswordOptions = Parameters<typeof CustomValidators.password>[0];
    const errorOf = (value: string | null, options?: PasswordOptions) =>
      CustomValidators.password(options)(new FormControl(value))?.['password'] ?? null;

    it('accepts a strong password and leaves an empty one to Validators.required', () => {
      expect(errorOf('Harbour2026')).toBeNull();
      expect(errorOf('')).toBeNull();
      expect(errorOf(null)).toBeNull();
    });

    it('lists everything that is missing', () => {
      expect(errorOf('a')).toBe('Password must contain: minimum 8 characters, uppercase letter, number');
      expect(errorOf('HARBOUR2026')).toBe('Password must contain: lowercase letter');
    });

    it('follows the options', () => {
      expect(errorOf('Harbour2026', { requireSpecialChar: true })).toBe('Password must contain: special character');
      expect(errorOf('Harbour2026!', { requireSpecialChar: true })).toBeNull();
      expect(errorOf('Harbour2026', { minLength: 12 })).toBe('Password must contain: minimum 12 characters');
      expect(errorOf('harbour', { minLength: 4, requireUppercase: false, requireNumbers: false })).toBeNull();
    });
  });

  describe('match', () => {
    const createForm = (first: string, second: string) =>
      new FormGroup(
        { password: new FormControl(first), confirmPassword: new FormControl(second, Validators.minLength(3)) },
        { validators: CustomValidators.passwordMatch() },
      );

    it('puts the error on the group and on the second field', () => {
      const form = createForm('harbour', 'harbor');
      expect(form.errors).toEqual({ passwordMismatch: 'Passwords do not match' });
      expect(form.controls.confirmPassword.errors).toEqual({ passwordMismatch: 'Passwords do not match' });
      expect(form.controls.password.errors).toBeNull();
    });

    it('removes the error when the second field is corrected', () => {
      const form = createForm('harbour', 'harbor');
      form.controls.confirmPassword.setValue('harbour');
      expect(form.valid).toBeTrue();
    });

    it('removes the error when the first field is corrected', () => {
      const form = createForm('harbour', 'harbor');
      form.controls.password.setValue('harbor');
      expect(form.controls.confirmPassword.errors).toBeNull();
      expect(form.valid).toBeTrue();
    });

    it('keeps the other errors of the second field', () => {
      const form = createForm('harbour', 'ha');
      expect(Object.keys(form.controls.confirmPassword.errors!)).toEqual(['minlength', 'passwordMismatch']);
      form.controls.password.setValue('ha');
      expect(Object.keys(form.controls.confirmPassword.errors!)).toEqual(['minlength']);
    });

    it('ignores a disabled or missing field', () => {
      const form = createForm('harbour', 'harbor');
      form.controls.confirmPassword.disable();
      expect(form.errors).toBeNull();
      expect(CustomValidators.match('password', 'unknown')(form)).toBeNull();
    });

    it('takes other fields and its own error key', () => {
      const form = new FormGroup({ email: new FormControl('a@b.c'), repeat: new FormControl('x@b.c') });
      expect(CustomValidators.match('email', 'repeat')(form)).toEqual({ mismatch: 'Values do not match' });
      expect(CustomValidators.match('email', 'repeat', 'emailMismatch')(form)).toEqual({
        emailMismatch: 'Values do not match',
      });
    });
  });
});
