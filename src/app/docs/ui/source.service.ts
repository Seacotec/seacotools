import { Injectable } from '@angular/core';

/** Loads the real source of the examples; angular.json copies src/app/examples to /example-source. */
@Injectable({ providedIn: 'root' })
export class SourceService {
  private cache = new Map<string, Promise<string>>();

  load(file: string): Promise<string> {
    let source = this.cache.get(file);
    if (!source) {
      source = this.fetchSource(file);
      this.cache.set(file, source);
      source.catch(() => this.cache.delete(file));
    }
    return source;
  }

  /** The inline template of a component, without the surrounding indentation. */
  template(source: string): string {
    const body = source.match(/\n  template: `\n([\s\S]*?)\n  `,/)?.[1];
    if (!body) return '';
    const lines = body.split('\n');
    const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => line.search(/\S/)));
    return lines.map((line) => line.slice(indent)).join('\n');
  }

  private async fetchSource(file: string): Promise<string> {
    const response = await fetch(new URL(`example-source/${file}.ts`, document.baseURI));
    const text = await response.text();
    // A server with an index.html fallback answers 200 for files that do not exist.
    if (!response.ok || /^\s*<!doctype/i.test(text)) throw new Error(`Source not found: ${file}`);
    return text.trimEnd();
  }
}
