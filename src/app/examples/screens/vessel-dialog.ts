import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogRef } from '@ngneat/dialog';
import {
  CustomValidators,
  ScButtonComponent,
  ScDialogCardComponent,
  ScDialogHeaderComponent,
  ScInputComponent,
  ScSearchableSelectComponent,
  ScSelectComponent,
} from 'seacotools';
import { FLAGS, VESSEL_TYPES, Vessel } from './fleet.data';

@Component({
  selector: 'example-vessel-dialog',
  imports: [
    ReactiveFormsModule,
    ScButtonComponent,
    ScDialogCardComponent,
    ScDialogHeaderComponent,
    ScInputComponent,
    ScSearchableSelectComponent,
    ScSelectComponent,
  ],
  template: `
    <form class="p-5" [formGroup]="form" (ngSubmit)="save()">
      <sc-dialog-header
        icon="lifebuoy"
        [title]="vessel ? 'Edit vessel' : 'Add vessel'"
        [subtitle]="vessel?.name ?? ''"
        (closeClick)="ref.close()"
      />
      <sc-dialog-card class="mt-3 block" cssClass="grid gap-4 sm:grid-cols-2">
        <sc-input
          label="Name"
          formControlName="name"
          [required]="true"
          [errors]="form.controls.name.errors"
          [showAllErrors]="submitted()"
        />
        <sc-input
          label="IMO number"
          formControlName="imo"
          [required]="true"
          [errors]="form.controls.imo.errors"
          [showAllErrors]="submitted()"
        />
        <sc-select
          label="Type"
          formControlName="type"
          [options]="types"
          [required]="true"
          [errors]="form.controls.type.errors"
          [showAllErrors]="submitted()"
        />
        <sc-searchable-select
          label="Flag"
          formControlName="flag"
          [options]="flags"
          [required]="true"
          [errors]="form.controls.flag.errors"
          [showAllErrors]="submitted()"
        />
        <sc-input
          label="Gross tonnage"
          formControlName="gt"
          [required]="true"
          [errors]="form.controls.gt.errors"
          [showAllErrors]="submitted()"
        />
        <sc-input
          label="Built"
          formControlName="built"
          [required]="true"
          [errors]="form.controls.built.errors"
          [showAllErrors]="submitted()"
        />
      </sc-dialog-card>
      <div class="mt-4 flex justify-end gap-2">
        <sc-button appearance="outline" color="gray" (buttonClick)="ref.close()">Cancel</sc-button>
        <sc-button type="submit">{{ vessel ? 'Save vessel' : 'Add vessel' }}</sc-button>
      </div>
    </form>
  `,
})
export class VesselDialogComponent {
  protected readonly ref: DialogRef<Vessel | undefined, Partial<Vessel>> = inject(DialogRef);
  protected readonly vessel = this.ref.data;
  protected readonly types = VESSEL_TYPES;
  protected readonly flags = FLAGS;
  protected readonly submitted = signal(false);
  protected readonly form = new FormGroup({
    name: new FormControl(this.vessel?.name ?? '', { nonNullable: true, validators: Validators.required }),
    imo: new FormControl(String(this.vessel?.imo ?? ''), {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{7}$/)],
    }),
    type: new FormControl<string | null>(this.vessel?.type ?? null, Validators.required),
    // The searchable select reports the typed text too, so only accept values from the list.
    flag: new FormControl<string | null>(this.vessel?.flag ?? null, [
      Validators.required,
      (control) =>
        !control.value || FLAGS.includes(control.value)
          ? null
          : { flag: { message: 'Select a flag from the list' } },
    ]),
    gt: new FormControl(String(this.vessel?.gt ?? ''), {
      nonNullable: true,
      validators: [Validators.required, CustomValidators.numeric()],
    }),
    built: new FormControl(String(this.vessel?.built ?? ''), {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1950), Validators.max(2030)],
    }),
  });

  protected save(): void {
    this.submitted.set(true);
    if (this.form.invalid) return;
    const { name, imo, type, flag, gt, built } = this.form.getRawValue();
    this.ref.close({
      name,
      imo: Number(imo),
      type: type!,
      flag: flag!,
      gt: Number(gt),
      built: Number(built),
    });
  }
}
