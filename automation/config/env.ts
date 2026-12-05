/**
 * Typed access to environment variables.
 *
 * - Nothing environment-specific (URLs, credentials, identifiers) is hardcoded or defaulted.
 * - Values are read lazily: a test validates only the variables it actually uses.
 * - A missing required value throws MissingEnvError immediately (fail fast). Tests are never skipped.
 * - Secret values are wrapped in Secret (utils/secret.ts) so they cannot leak into
 *   annotations, failure messages or report step titles by accident.
 */
import { Secret } from '../utils/secret';

/** Timeout for web-first assertions and for waiting on a login submission outcome. */
export const EXPECT_TIMEOUT_MS = 10_000;

export class MissingEnvError extends Error {
  constructor(name: string, purpose: string) {
    super(
      `Required environment variable ${name} is not set (${purpose}). ` +
        `Copy automation/.env.example to automation/.env and provide a value, or export it in the shell.`,
    );
    this.name = 'MissingEnvError';
  }
}

/** Returns the trimmed value or undefined when unset/blank. */
export function optionalEnv(name: string): string | undefined {
  const value = process.env[name];
  return value === undefined || value.trim() === '' ? undefined : value.trim();
}

/** Returns the raw value (not trimmed: credentials may legitimately contain spaces) or throws. */
export function requireEnv(name: string, purpose: string): string {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') {
    throw new MissingEnvError(name, purpose);
  }
  return value;
}

/** Same as requireEnv, but the value is wrapped so it is never printed. */
export function requireSecretEnv(name: string, purpose: string): Secret {
  return new Secret(requireEnv(name, purpose), name);
}

/** A required absolute http(s) URL. */
export function requireHttpUrl(name: string, purpose: string): string {
  const raw = requireEnv(name, purpose).trim();
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`${name} is not a valid absolute URL: "${raw}"`);
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`${name} must use http or https, got "${parsed.protocol}"`);
  }
  return raw;
}

/** An optional regular expression (for example a dashboard URL identifier once a Q-ID is answered). */
export function optionalRegExp(name: string): RegExp | undefined {
  const raw = optionalEnv(name);
  if (raw === undefined) return undefined;
  try {
    return new RegExp(raw);
  } catch (err) {
    throw new Error(`${name} is not a valid regular expression: "${raw}" (${String(err)})`);
  }
}

/** Username/password (or email/password) pair. Both parts are secrets. */
export interface Credentials {
  username: Secret;
  password: Secret;
}

/** Reads a credential pair from the two named variables; both are validated together. */
export function requireCredentials(usernameEnv: string, passwordEnv: string, purpose: string): Credentials {
  const missing = [usernameEnv, passwordEnv].filter((name) => optionalEnv(name) === undefined);
  if (missing.length > 0) {
    throw new MissingEnvError(missing.join(' and '), purpose);
  }
  return {
    username: requireSecretEnv(usernameEnv, purpose),
    password: requireSecretEnv(passwordEnv, purpose),
  };
}
