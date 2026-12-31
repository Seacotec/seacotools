import { Type } from '@angular/core';

export interface ApiInput {
  name: string;
  type: string;
  defaultValue: string;
  required: boolean;
  description: string;
}

export interface ApiOutput {
  name: string;
  type: string;
  description: string;
}

export interface ComponentApi {
  className: string;
  inputs: ApiInput[];
  outputs: ApiOutput[];
  slots: string[];
}

/** One live example. `file` is its path below src/app/examples, without ".ts". */
export interface Example {
  title: string;
  description: string;
  component: Type<unknown>;
  file: string;
  /** Other files the example needs, shown as extra tabs. */
  extraFiles?: string[];
}

export interface PlaygroundControl {
  name: string;
  kind: 'select' | 'boolean' | 'text' | 'number';
  value: unknown;
  options?: string[];
  /** Value passed to the component when a boolean control stands for something else, e.g. an errors object. */
  on?: unknown;
  /** Attribute shown in the code when `on` is used. */
  code?: string;
}

export interface Playground {
  component: Type<unknown>;
  controls: PlaygroundControl[];
  /** Text projected into the component; editable in the playground. */
  content?: string;
  /** Inputs that are always set, with the attributes to show for them. */
  fixed?: Record<string, unknown>;
  fixedCode?: string[];
  /** Two-way pairs, so that clicking inside the component updates it: { value: 'valueChange' }. */
  bindings?: Record<string, string>;
  /** Create the component again on every change, for components that read inputs only once. */
  remount?: boolean;
  /** Tailwind classes of the element around the component. */
  frame?: string;
  /** Puts the controls below the component instead of next to it, for components that need the full width. */
  wide?: boolean;
}

export interface ComponentDoc {
  examples: Example[];
  playground?: Playground;
  notes?: string[];
}

export type GroupId = 'start' | 'actions' | 'forms' | 'data' | 'layout' | 'services' | 'screens';

export interface CatalogEntry {
  slug: string;
  title: string;
  group: GroupId;
  icon: string;
  summary: string;
  /** Route of the page. */
  path: string;
  /** Selectors documented on this page. */
  selectors?: string[];
  /** What to import from 'seacotools'. */
  imports?: string[];
  keywords?: string;
  deprecated?: string;
  load?: () => Promise<{ doc: ComponentDoc }>;
}
