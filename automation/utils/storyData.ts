/**
 * Typed, validated access to the per-story data files (data/{JIRA-ID}.json).
 *
 * Data files hold non-secret inputs only. Credentials are referenced by env var NAME and resolved
 * at runtime through config/env.ts. The JSON is validated when it is loaded, so a malformed row
 * fails test collection with a clear message instead of silently producing fewer tests.
 */
import scrum4Json from '../data/SCRUM-4.json';
import scrum18Json from '../data/SCRUM-18.json';
import type { LoginField } from '../pages/BaseLoginPage';
import type { Trace } from './annotations';

// ------------------------------------------------------------------ generic validation helpers

function fail(story: string, path: string, problem: string): never {
  throw new Error(`data/${story}.json: ${path} ${problem}`);
}

function requireString(story: string, path: string, value: unknown): string {
  if (typeof value !== 'string') fail(story, path, 'must be a string');
  return value;
}

function requireObject(story: string, path: string, value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) fail(story, path, 'must be an object');
  return value as Record<string, unknown>;
}

function requireArray(story: string, path: string, value: unknown): unknown[] {
  if (!Array.isArray(value)) fail(story, path, 'must be an array');
  return value;
}

function requireStringMap(story: string, path: string, value: unknown): Record<string, string> {
  const obj = requireObject(story, path, value);
  for (const [k, v] of Object.entries(obj)) requireString(story, `${path}.${k}`, v);
  return obj as Record<string, string>;
}

/** Jira key, TC-ID, AC, scenario and TBC list of one data row. */
function parseTrace(story: string, path: string, row: Record<string, unknown>): Trace & { scenario: string } {
  const jira = requireString(story, `${path}.jira`, row.jira);
  if (!/^[A-Z][A-Z0-9]+-\d+$/.test(jira)) fail(story, `${path}.jira`, `"${jira}" is not a Jira key`);
  const tbc = requireArray(story, `${path}.tbc`, row.tbc ?? []).map((t, i) => requireString(story, `${path}.tbc[${i}]`, t));
  return {
    jira,
    testcase: requireString(story, `${path}.testcase`, row.testcase),
    ac: requireString(story, `${path}.ac`, row.ac),
    scenario: requireString(story, `${path}.scenario`, row.scenario),
    tbc,
  };
}

// ------------------------------------------------------------------ SCRUM-4

export interface Scrum4Data {
  story: 'SCRUM-4';
  env: {
    loginPath: string;
    userEmail: string;
    userPassword: string;
    unregisteredEmail: string;
    dashboardUrlPattern: string;
  };
  values: {
    wrongPassword: string;
    anyPassword: string;
    maskingPassword: string;
    threeSpaces: string;
    emailWithoutAt: string;
  };
}

function parseScrum4(raw: unknown): Scrum4Data {
  const story = 'SCRUM-4';
  const root = requireObject(story, '(root)', raw);
  const env = requireStringMap(story, 'env', root.env);
  const values = requireStringMap(story, 'values', root.values);
  for (const key of ['loginPath', 'userEmail', 'userPassword', 'unregisteredEmail', 'dashboardUrlPattern']) {
    if (!(key in env)) fail(story, `env.${key}`, 'is missing');
  }
  for (const key of ['wrongPassword', 'anyPassword', 'maskingPassword', 'threeSpaces', 'emailWithoutAt']) {
    if (!(key in values)) fail(story, `values.${key}`, 'is missing');
  }
  return { story, env: env as Scrum4Data['env'], values: values as Scrum4Data['values'] };
}

// ------------------------------------------------------------------ SCRUM-18

type Scrum18ValueKey = 'empty' | 'invalidUsername' | 'invalidPassword' | 'sqlInjection' | 'threeSpaces';
const SCRUM18_VALUE_KEYS: readonly Scrum18ValueKey[] = ['empty', 'invalidUsername', 'invalidPassword', 'sqlInjection', 'threeSpaces'];

/** A field input: one of the env credentials, or a named non-secret value from `values`. */
export type InputRef = { credential: 'username' | 'password' } | { value: Scrum18ValueKey };

export interface Scrum18Row extends Trace {
  scenario: string;
  username: InputRef;
  password: InputRef;
}

export interface Scrum18EmptyFieldRow extends Scrum18Row {
  /** The field left empty, whose validation message is asserted. */
  validatedField: LoginField;
}

export interface Scrum18Data {
  story: 'SCRUM-18';
  env: { username: string; password: string };
  values: Record<Scrum18ValueKey, string>;
  serverErrorPatterns: RegExp[];
  invalidCredentials: Scrum18Row[];
  emptyField: Scrum18EmptyFieldRow[];
  whitespaceOnly: Scrum18Row[];
}

function parseInputRef(story: string, path: string, value: unknown): InputRef {
  const obj = requireObject(story, path, value);
  if ('credential' in obj) {
    if (obj.credential !== 'username' && obj.credential !== 'password') {
      fail(story, `${path}.credential`, 'must be "username" or "password"');
    }
    return { credential: obj.credential };
  }
  if ('value' in obj) {
    const key = requireString(story, `${path}.value`, obj.value);
    if (!SCRUM18_VALUE_KEYS.includes(key as Scrum18ValueKey)) {
      fail(story, `${path}.value`, `"${key}" is not one of ${SCRUM18_VALUE_KEYS.join(', ')}`);
    }
    return { value: key as Scrum18ValueKey };
  }
  return fail(story, path, 'must have "credential" or "value"');
}

function parseScrum18Rows(story: string, name: string, raw: unknown): Scrum18Row[] {
  return requireArray(story, name, raw).map((item, i) => {
    const path = `${name}[${i}]`;
    const row = requireObject(story, path, item);
    return {
      ...parseTrace(story, path, row),
      username: parseInputRef(story, `${path}.username`, row.username),
      password: parseInputRef(story, `${path}.password`, row.password),
    };
  });
}

function parseScrum18(raw: unknown): Scrum18Data {
  const story = 'SCRUM-18';
  const root = requireObject(story, '(root)', raw);
  const env = requireStringMap(story, 'env', root.env);
  if (!env.username || !env.password) fail(story, 'env', 'must name the username and password env vars');
  const values = requireStringMap(story, 'values', root.values);
  for (const key of SCRUM18_VALUE_KEYS) if (!(key in values)) fail(story, `values.${key}`, 'is missing');
  const serverErrorPatterns = requireArray(story, 'serverErrorPatterns', root.serverErrorPatterns).map((p, i) => {
    const source = requireString(story, `serverErrorPatterns[${i}]`, p);
    try {
      return new RegExp(source, 'i');
    } catch (err) {
      return fail(story, `serverErrorPatterns[${i}]`, `is not a valid regular expression (${String(err)})`);
    }
  });
  const emptyFieldRaw = requireArray(story, 'emptyField', root.emptyField);
  const emptyField = parseScrum18Rows(story, 'emptyField', emptyFieldRaw).map((row, i) => {
    const field = (emptyFieldRaw[i] as Record<string, unknown>).validatedField;
    if (field !== 'identifier' && field !== 'password') {
      fail(story, `emptyField[${i}].validatedField`, 'must be "identifier" or "password"');
    }
    return { ...row, validatedField: field as LoginField };
  });
  const data: Scrum18Data = {
    story,
    env: { username: env.username, password: env.password },
    values: values as Record<Scrum18ValueKey, string>,
    serverErrorPatterns,
    invalidCredentials: parseScrum18Rows(story, 'invalidCredentials', root.invalidCredentials),
    emptyField,
    whitespaceOnly: parseScrum18Rows(story, 'whitespaceOnly', root.whitespaceOnly),
  };
  const keys = [...data.invalidCredentials, ...data.emptyField, ...data.whitespaceOnly].map((r) => r.jira);
  const duplicate = keys.find((k, i) => keys.indexOf(k) !== i);
  if (duplicate) fail(story, '(rows)', `contain Jira key ${duplicate} more than once (one test per key)`);
  return data;
}

export const scrum4Data: Scrum4Data = parseScrum4(scrum4Json);
export const scrum18Data: Scrum18Data = parseScrum18(scrum18Json);
