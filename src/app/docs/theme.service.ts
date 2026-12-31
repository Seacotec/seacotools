import { Injectable, signal } from '@angular/core';

/** The library follows a .dark class on <html>. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly dark = signal(this.initial());

  constructor() {
    this.apply();
  }

  toggle(): void {
    this.dark.update((dark) => !dark);
    localStorage.setItem('theme', this.dark() ? 'dark' : 'light');
    this.apply();
  }

  private initial(): boolean {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }

  private apply(): void {
    document.documentElement.classList.toggle('dark', this.dark());
    document.documentElement.style.colorScheme = this.dark() ? 'dark' : 'light';
  }
}
