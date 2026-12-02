import { inspect } from 'node:util';

/**
 * Wraps a secret value (credential from an env var).
 *
 * Every string conversion (template literals, String(), JSON, console/inspect) yields a
 * placeholder, so a secret cannot end up in annotations, assertion messages or logs by mistake.
 * The real value is only available through reveal(), which is called solely by
 * utils/secretInput.ts when the value is typed into the browser.
 */
export class Secret {
  readonly #value: string;
  /** Name of the env var the value came from. Safe to print. */
  readonly source: string;

  constructor(value: string, source: string) {
    this.#value = value;
    this.source = source;
  }

  /** Number of characters. Safe to print (TC "length N" checks). */
  get length(): number {
    return this.#value.length;
  }

  /** Raw value. Only for typing into the browser (utils/secretInput.ts). */
  reveal(): string {
    return this.#value;
  }

  /** Compares without exposing the value. */
  matches(candidate: string): boolean {
    return candidate === this.#value;
  }

  /** True when the value occurs inside the given text. */
  occursIn(text: string): boolean {
    return this.#value.length > 0 && text.includes(this.#value);
  }

  toString(): string {
    return `[secret ${this.source}]`;
  }

  toJSON(): string {
    return this.toString();
  }

  [inspect.custom](): string {
    return this.toString();
  }
}

/** A value typed into a field: plain (non-secret test data) or a Secret. */
export type InputValue = string | Secret;

export function isSecret(value: InputValue): value is Secret {
  return value instanceof Secret;
}

/**
 * Replaces every occurrence of the given secrets in a text with their placeholder.
 * Used before recording page text (e.g. an observed error message) in annotations.
 */
export function redactSecrets(text: string, values: readonly InputValue[]): string {
  return values.filter(isSecret).reduce((acc, s) => (s.occursIn(acc) ? acc.split(s.reveal()).join(s.toString()) : acc), text);
}

/** Printable description of an input value, used in step titles and annotations. */
export function describeInput(value: InputValue): string {
  if (isSecret(value)) return value.toString();
  if (value === '') return '(empty)';
  if (value.trim() === '') return `(${value.length} spaces)`;
  return `"${value}"`;
}
