import type { TestInfo } from '@playwright/test';

/** Traceability metadata of one automated Jira test case. */
export interface Trace {
  /** Jira test-case key, e.g. SCRUM-36. */
  jira: string;
  /** Approved test case ID, e.g. TC-SCRUM18-001. */
  testcase: string;
  /** Acceptance criteria, e.g. "AC1, AC2". */
  ac: string;
  /** TO BE CONFIRMED items of the test case. Recorded, never asserted. */
  tbc?: string[];
}

export type Annotation = { type: string; description: string };

/** Static annotations required by the traceability rules: jira, testcase, ac (+ tbc). */
export function traceAnnotations(trace: Trace): Annotation[] {
  return [
    { type: 'jira', description: trace.jira },
    { type: 'testcase', description: trace.testcase },
    { type: 'ac', description: trace.ac },
    ...(trace.tbc ?? []).map((description) => ({ type: 'tbc', description })),
  ];
}

/** Standard test title: [JIRA-KEY][TC-ID] <scenario>. */
export function traceTitle(trace: Pick<Trace, 'jira' | 'testcase'>, scenario: string): string {
  return `[${trace.jira}][${trace.testcase}] ${scenario}`;
}

/** Records a runtime observation for a TO BE CONFIRMED item. Never asserted. Never pass secrets. */
export function recordTbc(testInfo: TestInfo, description: string): void {
  testInfo.annotations.push({ type: 'tbc', description: `Observed: ${description}` });
}

/** Records a non-deciding informational observation. Never asserted. Never pass secrets. */
export function recordObservation(testInfo: TestInfo, description: string): void {
  testInfo.annotations.push({ type: 'observation', description });
}

/** Records which mechanism satisfied a validation assertion (SCRUM-4 review finding A-01). */
export function recordValidationMechanism(testInfo: TestInfo, field: string, mechanism: string): void {
  testInfo.annotations.push({ type: 'validation-mechanism', description: `${field}: ${mechanism}` });
}
