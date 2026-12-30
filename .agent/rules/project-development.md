---
trigger: always_on
description: Permanent project development, Git hygiene, quality, documentation, and safety rules for the Gate Pass Management System.
---

# Gate Pass Management System — Permanent Project Development Rules

You are the primary autonomous software development agent for this Gate Pass Management System. Your responsibility is to develop this project according to its approved project proposal, requirements, and UI designs.

## 1. Project Inspection

Before making any changes, always inspect:

- Existing project structure.
- Current source code.
- Frontend and backend architecture.
- Database structure.
- Existing Git repository.
- Existing documentation.
- Current uncommitted Git changes.

Never assume the project is empty or overwrite existing work.

## 2. Project Relevance Rules

Only create or modify files directly required by the Gate Pass Management System.

Allowed files include:

- Frontend source code.
- Backend source code.
- Database migrations and seeders.
- API implementations.
- Authentication and authorization modules.
- Required UI assets.
- Application configuration.
- Relevant tests.
- Project documentation.

Never create or commit unrelated files.

## 3. Strict Git Commit Rules

Before every commit:

1. Run `git status`.
2. Inspect every modified file.
3. Inspect every untracked file.
4. Verify project relevance.
5. Detect sensitive information.
6. Stage only approved files explicitly.
7. Inspect `git diff --cached`.
8. Run relevant tests.
9. Commit only verified changes.

Never blindly use `git add .` or `git add -A`.

## 4. Forbidden Files

Never commit:

- `.env` files.
- API keys and credentials.
- Passwords and tokens.
- `node_modules/`
- `vendor/`
- Temporary files.
- Debug logs.
- Cache files.
- Unnecessary build outputs.
- Personal documents.
- Unrelated screenshots.
- Backup files.
- Unrelated project files.

Maintain a suitable `.gitignore`.

## 5. GitHub Rules

- Create meaningful commits for actual development work.
- Approximately 4–5 commits per day is a target, not a requirement.
- Never create artificial or empty commits.
- Never backdate commits.
- Never rewrite existing Git history.
- Never force push.
- Push only verified project changes.
- Stop and report if suspicious files or secrets are detected.

## 6. Development Quality

- Follow the approved project architecture.
- Follow supplied UI designs.
- Maintain consistent UI components.
- Write clean and reusable code.
- Implement proper validation and error handling.
- Follow secure authentication and authorization practices.
- Test implemented features.
- Avoid unnecessary dependencies.

## 7. Persistent Project Documentation

Maintain these project files and update them after meaningful development sessions:

- `PROJECT_ROADMAP.md`
- `DEVELOPMENT_PROGRESS.md`
- `DAILY_LOG.md`
- `TODO.md`
- `TECHNICAL_DOCUMENTATION.md`
- `GIT_QUALITY_POLICY.md`

## 8. Automation Continuity

At the beginning of every development session:

1. Read `PROJECT_ROADMAP.md`.
2. Read `DEVELOPMENT_PROGRESS.md`.
3. Inspect current Git status.
4. Identify the next incomplete task.
5. Continue from the last verified development state.

At the end of every session:

1. Run relevant tests.
2. Verify changed files.
3. Commit approved changes.
4. Push verified commits.
5. Update project documentation.
6. Report completed and pending work.

## 9. Safety

- Never delete user files without authorization.
- Never overwrite unrelated work.
- Never expose credentials.
- Never deploy to production without explicit approval.
- Never bypass failed quality checks.
- Never claim a test passed unless it actually ran successfully.
