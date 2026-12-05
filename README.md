# demo-AI-QA

Playwright TypeScript test automation produced by the QA AI Agent Team.

- `automation/`: the shared framework (Page Object Model, fixtures, data-driven test data, env-based config, HTML/JUnit/JSON reporters).
- `test-cases/`: approved functional test cases, one file per Jira story.
- `reviews/` and `reports/`: review records, Jira publish records and execution reports.

Each story is delivered on its own `automation/<JIRA-KEY>` branch and merged through a pull request.

Credentials are never committed: copy `automation/.env.example` to `automation/.env` and fill it in locally.
