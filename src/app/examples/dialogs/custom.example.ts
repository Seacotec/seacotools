import { Component, inject, signal } from '@angular/core';
import { ScButtonComponent, ScHelperService } from 'seacotools';
import { Agent, AgentDialogComponent } from './agent-dialog';

@Component({
  selector: 'example-dialogs-custom',
  imports: [ScButtonComponent],
  template: `
    <div class="flex items-center gap-3">
      <sc-button iconName="pencil-square" (buttonClick)="edit()">Edit agent</sc-button>
      <span class="text-sm text-sc-subtle">{{ agent().name }}, {{ agent().phone }}</span>
    </div>
  `,
})
export class DialogsCustomExample {
  private readonly helper = inject(ScHelperService);
  protected readonly agent = signal<Agent>({ name: 'Jens Lindgren', phone: '+46 35 17 22 50' });

  protected edit(): void {
    this.helper
      .dialogCommon(AgentDialogComponent, { data: this.agent(), width: '28rem', closeButton: false })
      .subscribe((agent?: Agent) => {
        if (agent) this.agent.set(agent);
      });
  }
}
