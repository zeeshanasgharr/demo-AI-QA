/**
 * Applications under test. Each application is one Playwright project with its own base URL
 * env var, so stories that target different applications never share a BASE_URL by accident.
 *
 * To add a story: add its Jira ID to the `stories` of the application it tests.
 * To add an application: add an entry with a new base URL env var and document it in .env.example.
 */
export interface AppTarget {
  /** Playwright project name. */
  project: string;
  /** Env var holding the application's absolute base URL. */
  baseUrlEnv: string;
  /** Jira story IDs whose specs live in tests/{JIRA-ID}/ and run against this application. */
  stories: string[];
  description: string;
}

export const APP_TARGETS: readonly AppTarget[] = [
  {
    project: 'orangehrm',
    baseUrlEnv: 'BASE_URL',
    stories: ['SCRUM-18'],
    description: 'OrangeHRM demo (application URL from story SCRUM-18)',
  },
  {
    project: 'scrum4-login-app',
    baseUrlEnv: 'SCRUM4_BASE_URL',
    stories: ['SCRUM-4'],
    description: 'SCRUM-4 login application (environment not yet provided, SCRUM-4 Q-02)',
  },
];

/** Regular expression matching the spec files of the given stories (tests/{JIRA-ID}/**.spec.ts). */
export function specPatternFor(stories: readonly string[]): RegExp {
  const ids = stories.map((id) => id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return new RegExp(`[\\\\/]tests[\\\\/](${ids})[\\\\/].*\\.spec\\.ts$`);
}
