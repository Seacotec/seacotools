import { Component, inject } from '@angular/core';
import { finalize, timer } from 'rxjs';
import { ScButtonComponent, ScHelperService } from 'seacotools';

@Component({
  selector: 'example-dialogs-spinner',
  imports: [ScButtonComponent],
  template: ` <sc-button iconName="arrow-path" (buttonClick)="load()">Load voyages</sc-button> `,
})
export class DialogsSpinnerExample {
  private readonly helper = inject(ScHelperService);

  protected load(): void {
    this.helper.showSpinner();
    timer(1500)
      .pipe(finalize(() => this.helper.hideSpinner()))
      .subscribe();
  }
}
