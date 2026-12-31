import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogRef } from '@ngneat/dialog';
import {
  ScButtonComponent,
  ScDialogCardComponent,
  ScDialogHeaderComponent,
  ScInputComponent,
} from 'seacotools';

export interface Agent {
  name: string;
  phone: string;
}

@Component({
  selector: 'example-agent-dialog',
  imports: [
    ReactiveFormsModule,
    ScButtonComponent,
    ScDialogCardComponent,
    ScDialogHeaderComponent,
    ScInputComponent,
  ],
  template: `
    <form class="p-5" [formGroup]="form" (ngSubmit)="save()">
      <sc-dialog-header icon="user-circle" title="Edit agent" (closeClick)="ref.close()" />
      <sc-dialog-card class="mt-3 block" cssClass="flex flex-col gap-4">
        <sc-input
          label="Name"
          formControlName="name"
          [required]="true"
          [errors]="form.controls.name.errors"
          [showAllErrors]="submitted()"
        />
        <sc-input label="Phone" inputType="tel" formControlName="phone" />
      </sc-dialog-card>
      <div class="mt-4 flex justify-end gap-2">
        <sc-button appearance="outline" color="gray" (buttonClick)="ref.close()">Cancel</sc-button>
        <sc-button type="submit">Save agent</sc-button>
      </div>
    </form>
  `,
})
export class AgentDialogComponent {
  protected readonly ref: DialogRef<Agent, Agent> = inject(DialogRef);
  protected readonly submitted = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: [this.ref.data.name, Validators.required],
    phone: [this.ref.data.phone],
  });

  protected save(): void {
    this.submitted.set(true);
    if (this.form.valid) this.ref.close(this.form.getRawValue());
  }
}
