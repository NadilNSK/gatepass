# Git & Code Quality Policy — Gate Pass Management System

This document defines the mandatory Git workflow, security hygiene, file relevance rules, and development quality standards for the Gate Pass Management System.

---

## 1. Scope & File Relevance

Only files directly required for the Gate Pass Management System may be created, modified, or committed:

- Frontend source code
- Backend source code
- Database migrations and seeders
- API implementations
- Authentication and authorization modules
- Required UI assets
- Application configuration (non-secret templates/defaults only)
- Relevant automated tests
- Project documentation (`PROJECT_ROADMAP.md`, `DEVELOPMENT_PROGRESS.md`, `DAILY_LOG.md`, `TODO.md`, `TECHNICAL_DOCUMENTATION.md`, `GIT_QUALITY_POLICY.md`, and `.agent/rules/`)

Unrelated files must never be created or committed.

---

## 2. Mandatory Pre-Commit Verification Checklist

Every commit **must** follow these 9 steps in order:

1. Run `git status` to review repository state.
2. Inspect every modified file (`git diff`).
3. Inspect every untracked file.
4. Verify every candidate file is directly relevant to the project.
5. Scan all candidate changes for secrets, credentials, tokens, or sensitive data.
6. Stage approved files **explicitly by path** (`git add <file1> <file2> ...`).
7. Inspect staged changes with `git diff --cached`.
8. Run all relevant tests and verify they actually pass.
9. Commit only verified changes with a clear, meaningful commit message.

> **Prohibited Commands:** Never blindly use `git add .` or `git add -A`.

---

## 3. Forbidden Files & Secret Prevention

The following must **never** be committed to the repository and must be excluded via `.gitignore`:

- Environment files (`.env`, `.env.local`, `.env.*.local`, etc.)
- API keys, secrets, certificates, private keys, and credentials
- Passwords and access/refresh tokens
- Dependency directories (`node_modules/`, `vendor/`, virtual environments)
- Temporary files (`*.tmp`, `*.swp`, `~*`)
- Debug and runtime logs (`*.log`, `logs/`)
- Cache files and directories (`.cache/`, `__pycache__/`, `.eslintcache`, etc.)
- Unnecessary build outputs (`dist/`, `build/`, `.next/`, `out/`, etc.)
- Personal documents and unrelated screenshots
- Backup files (`*.bak`, `*.old`, `*.orig`, `*.zip`, `*.tar.gz`)
- Unrelated project files

**Incident Rule:** If suspicious files, hardcoded secrets, or exposed credentials are detected at any point, **stop immediately and report** them before committing or pushing.

---

## 4. GitHub & Commit History Standards

- **Meaningful Commits:** Every commit must represent real, verifiable development progress.
- **Cadence:** Targeting roughly 4–5 meaningful commits per active development day is a guideline, not a quota.
- **No Artificial Commits:** Never create empty, padding, or artificial commits.
- **History Integrity:**
  - Never backdate commits.
  - Never rewrite existing Git history (`git rebase` on pushed branches, `git commit --amend` on pushed commits, `git filter-branch`, etc.).
  - Never force push (`git push --force` or `git push -f`).
- **Push Policy:** Push only after local verification and tests succeed.

---

## 5. Development & Testing Quality Gates

All code contributions must adhere to:

- **Architecture & Design Compliance:** Follow the approved project proposal, architecture, and supplied UI designs.
- **Maintainability:** Keep UI components consistent and write clean, modular, reusable code.
- **Validation & Error Handling:** Validate all inputs (client and server) and handle errors gracefully without leaking internal stack traces or secrets.
- **Security:** Apply secure authentication, role-based authorization, and least-privilege access controls.
- **Dependency Hygiene:** Avoid adding unnecessary third-party dependencies.
- **Honest Verification:** Never bypass failed checks and never report a test as passing unless it was actually executed and succeeded.

---

## 6. Session Continuity & Safety Guardrails

### Start of Session
1. Review `PROJECT_ROADMAP.md` and `DEVELOPMENT_PROGRESS.md`.
2. Inspect `git status` and recent commit history.
3. Identify the next incomplete task and continue from the last verified state.

### End of Session
1. Run relevant tests and inspect all changed files.
2. Commit approved changes following Section 2.
3. Push verified commits (when a remote is configured and changes are verified).
4. Update persistent project documentation (`PROJECT_ROADMAP.md`, `DEVELOPMENT_PROGRESS.md`, `DAILY_LOG.md`, `TODO.md`, `TECHNICAL_DOCUMENTATION.md`).
5. Report completed and pending work clearly.

### Safety Rules
- Never delete user files without explicit authorization.
- Never overwrite unrelated work.
- Never expose credentials in code, logs, documentation, or commits.
- Never deploy to production without explicit user approval.
