import { Component, ElementRef, ViewEncapsulation, computed, inject, signal, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NgxSpinnerComponent } from 'ngx-spinner';
import { filter } from 'rxjs';
import { ScIconComponent, ScSearchInputComponent } from 'seacotools';
import { CATALOG, GROUPS } from './docs/catalog';
import { ThemeService } from './docs/theme.service';
import { FlagComponent } from './docs/ui/flag.component';

@Component({
  selector: 'app-root',
  imports: [
    FlagComponent,
    NgxSpinnerComponent,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    ScIconComponent,
    ScSearchInputComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  encapsulation: ViewEncapsulation.None,
  host: { '(document:keydown)': 'onKeydown($event)' },
})
export class AppComponent {
  protected readonly theme = inject(ThemeService);
  private readonly search = viewChild.required('search', { read: ElementRef<HTMLElement> });
  protected readonly menuOpen = signal(false);
  protected readonly term = signal('');

  protected readonly navigation = computed(() => {
    const words = this.term().trim().toLowerCase().split(/\s+/);
    return GROUPS.map((group) => ({
      ...group,
      entries: CATALOG.filter((entry) => {
        const text = [entry.title, entry.keywords, ...(entry.selectors ?? []), ...(entry.imports ?? [])]
          .join(' ')
          .toLowerCase();
        return entry.group === group.id && words.every((word) => text.includes(word));
      }),
    })).filter((group) => group.entries.length);
  });

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.menuOpen.set(false));
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') this.menuOpen.set(false);
    const typing = (event.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]');
    if (event.key !== '/' || typing) return;
    event.preventDefault();
    this.menuOpen.set(true);
    // The drawer is invisible until the next frame on narrow screens.
    setTimeout(() => this.search().nativeElement.querySelector('input')?.focus());
  }
}
