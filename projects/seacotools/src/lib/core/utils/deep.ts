type Dictionary = Record<string, unknown>;

/** Plain objects and class instances; not files, maps and other built-in types. */
function isObject(value: unknown): value is Dictionary {
  return Object.prototype.toString.call(value) === '[object Object]';
}

function prototypeOf(value: object): object {
  return Object.getPrototypeOf(value) ?? Object.prototype;
}

/**
 * Copies arrays, dates and objects, including everything nested in them.
 * Class instances keep their prototype. Other values, such as files and functions, are passed on as they are.
 */
export function cloneDeep<T>(value: T, copies = new Map<unknown, unknown>()): T {
  if (copies.has(value)) return copies.get(value) as T;
  if (value instanceof Date) return new Date(value.getTime()) as T;
  if (!Array.isArray(value) && !isObject(value)) return value;

  const copy = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value));
  copies.set(value, copy);
  for (const key of Object.keys(value)) {
    copy[key] = cloneDeep((value as Dictionary)[key], copies);
  }
  return copy;
}

/**
 * Compares arrays, dates and objects by content.
 * Other values, such as files and functions, are equal only when they are the same one.
 */
export function isEqual(a: unknown, b: unknown, compared = new Map<unknown, unknown>()): boolean {
  if (a === b || (Number.isNaN(a) && Number.isNaN(b))) return true;
  if (a instanceof Date && b instanceof Date) {
    return isEqual(a.getTime(), b.getTime());
  }

  const comparable = (Array.isArray(a) && Array.isArray(b) && a.length === b.length)
    || (isObject(a) && isObject(b) && prototypeOf(a) === prototypeOf(b));
  if (!comparable) return false;

  // Objects that refer to themselves: this pair is already being compared further up.
  if (compared.has(a)) return compared.get(a) === b;
  compared.set(a, b);
  const keys = Object.keys(a as Dictionary);
  const equal = keys.length === Object.keys(b as Dictionary).length && keys.every((key) =>
    Object.prototype.hasOwnProperty.call(b, key) && isEqual((a as Dictionary)[key], (b as Dictionary)[key], compared));
  compared.delete(a);
  return equal;
}
