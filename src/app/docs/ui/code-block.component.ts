import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  input,
  signal,
} from '@angular/core';
import { ScIconComponent } from 'seacotools';

const TOKENS = new RegExp(
  [
    /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)/,
    /(?<string>'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\])*")/,
    /(?<tag><\/?[a-zA-Z][\w-]*|\/?>)/,
    /(?<keyword>@\w+|\b(?:import|from|export|class|const|let|return|if|else|for|of|new|this|readonly|private|implements|interface|type|async|await|true|false|null|npm|install)\b)/,
    /(?<number>\b\d[\d_.]*\b)/,
  ]
    .map((part) => part.source)
    .join('|'),
  'g',
);

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function highlight(code: string): string {
  let html = '';
  let last = 0;
  for (const match of code.matchAll(TOKENS)) {
    const kind = Object.entries(match.groups ?? {}).find(([, value]) => value !== undefined)?.[0];
    html += `${escapeHtml(code.slice(last, match.index))}<span class="tok-${kind}">${escapeHtml(match[0])}</span>`;
    last = match.index + match[0].length;
  }
  return html + escapeHtml(code.slice(last));
}

@Component({
  selector: 'app-code-block',
  imports: [ScIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="group relative bg-[#0f2236] text-[#d5e0ea]">
      <button
        type="button"
        class="absolute right-2 top-2 z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#1c3550] px-2 py-1 text-xs font-medium text-[#d5e0ea] transition-colors hover:bg-[#28486a] focus-visible:outline-2 focus-visible:outline-[#7cc4ff]"
        (click)="copy()"
      >
        <sc-icon [name]="copied() ? 'check' : 'clipboard'" class="h-3.5 w-3.5" />
        {{ copied() ? 'Copied' : 'Copy' }}
      </button>
      <pre
        class="overflow-auto p-4 pr-20 font-mono text-[13px] leading-relaxed"
        tabindex="0"
        [style.max-height]="maxHeight()"
      ><code [innerHTML]="html()"></code></pre>
    </div>
  `,
  styles: `
    .tok-comment {
      color: #8098ae;
      font-style: italic;
    }
    .tok-string {
      color: #a5dba0;
    }
    .tok-tag {
      color: #7cc4ff;
    }
    .tok-keyword {
      color: #f2b880;
    }
    .tok-number {
      color: #e8a0b4;
    }
  `,
})
export class CodeBlockComponent {
  readonly code = input.required<string>();
  readonly maxHeight = input('26rem');
  protected readonly html = computed(() => highlight(this.code()));
  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await navigator.clipboard.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }
}
