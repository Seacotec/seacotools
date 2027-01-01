let count = 0;

/** Returns an id that is unique on the page, for DOM elements and dialogs. */
export function createId(): string {
  return `sc-${++count}`;
}
