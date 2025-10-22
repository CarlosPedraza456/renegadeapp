# Commit Message Guidelines

To ensure a consistent and meaningful git history, this project enforces the [Conventional Commits specification](https://www.conventionalcommits.org/en/v1.0.0/). This practice leads to more readable commit messages that are easier to track and can be used for automating changelogs.

All commit messages are linted and validated automatically before being accepted.

## The New Way: Interactive Commit Prompt (Recommended)

To make creating compliant commit messages easier, we have integrated an interactive commit prompt. This is the recommended way to create commits.

### How to Use It

Instead of `git commit`, simply run the following command in your terminal(changes need to be staged!):

```bash
pnpm commit
```

This will launch a step-by-step guide that will ask you for the following information:

1.  **Type**: The type of change you're committing (e.g., `feat`, `fix`, `docs`, `refactor`).
2.  **Scope**: The part of the codebase this change affects (e.g., component name, file name).
3.  **Subject**: A short, imperative description of the change.
4.  **Body**: A longer, more detailed description of the change (optional).
5.  **Breaking Changes**: If your commit introduces any breaking changes.
6.  **Affected Issues**: Any open issues that are affected by this change.

This guided process ensures that your commit message will always meet the required format.

## The Old Way: Manual Commits

If you prefer to write your commit messages manually, you can still use `git commit`. However, your message **must** follow the Conventional Commits format.

### Manual Commit Format

The basic format for a commit message is:

```
<type>(<scope>): <subject>
<BLANK LINE>
<body>
<BLANK LINE>
<footer>
```

-   **`<type>`**: Must be one of the allowed types (e.g., `feat`, `fix`, `chore`, etc.).
-   **`(<scope>)`**: The scope is optional. If included, it should be a noun describing a section of the codebase.
-   **`<subject>`**: A short summary of the code changes. It should not be capitalized and should not end with a period.

### Example of a Manual Commit

```bash
git commit -m "feat(auth): add password reset functionality"
```

### Enforcement

Our CI/CD pipeline and local `husky` pre-commit hooks will automatically check every commit message for compliance. If a message does not meet the format, the commit will be rejected. This ensures that our commit history remains clean and consistent.

By following these guidelines, we can maintain a high-quality, readable, and automated version history for our project.
