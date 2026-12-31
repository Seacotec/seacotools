import { JsonPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ScHelperService, ScInputComponent } from 'seacotools';

@Component({
  selector: 'example-forms-changes',
  imports: [JsonPipe, ReactiveFormsModule, ScInputComponent],
  template: `
    <form class="grid max-w-lg gap-4 sm:grid-cols-2" [formGroup]="form">
      <sc-input label="Name" formControlName="name" />
      <sc-input label="Flag" formControlName="flag" />
    </form>
    <pre class="mt-4 text-xs text-sc-subtle">PATCH {{ changes() | json }}</pre>
  `,
})
export class FormsChangesExample {
  private readonly helper = inject(ScHelperService);
  private readonly original = { name: 'MV Baltic Star', flag: 'Cyprus' };
  protected readonly form = inject(NonNullableFormBuilder).group({ ...this.original });
  private readonly value = toSignal(this.form.valueChanges, { initialValue: this.original });
  protected readonly changes = computed(() => this.helper.getChangedProperties(this.value(), this.original));
}
