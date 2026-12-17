# Git Commit Message Cheat Sheet

A quick reference for writing clean, consistent, and professional Git commit messages using **Conventional Commits**.

## 1. Commit Message Format

```bash
<type>(<scope>): <short description>
```

**Example:**

```bash
feat(auth): add user authentication
```

- **type:** What kind of change is this?
- **scope:** Which part of the project is affected? (optional)
- **description:** What does the commit accomplish?

## 2. Commit Types

| Type       | Purpose                                | Example                                      |
| ---------- | -------------------------------------- | -------------------------------------------- |
| `feat`     | Add a new feature                      | `feat(auth): add login functionality`        |
| `fix`      | Fix a bug                              | `fix(api): handle invalid responses`         |
| `refactor` | Improve code without changing behavior | `refactor(users): simplify validation logic` |
| `style`    | UI styling or code formatting          | `style(header): improve responsive layout`   |
| `docs`     | Documentation changes                  | `docs: update readme`                        |
| `test`     | Add or update tests                    | `test(auth): add login tests`                |
| `chore`    | Maintenance and miscellaneous tasks    | `chore: update dependencies`                 |
| `perf`     | Improve performance                    | `perf(api): optimize database queries`       |
| `build`    | Build configuration changes            | `build: update production configuration`     |
| `ci`       | CI/CD changes                          | `ci: add github actions workflow`            |
| `revert`   | Revert a previous commit               | `revert: undo authentication changes`        |

## 3. Everyday Commit Examples

### New Features

```bash
feat(auth): add login functionality
feat(dashboard): add analytics cards
feat(contacts): implement contact management
feat(ui): add reusable modal component
```

### Bug Fixes

```bash
fix(auth): resolve token expiration issue
fix(form): prevent empty form submission
fix(navbar): fix mobile menu toggle
fix(api): handle missing request parameters
```

### Code Improvements

```bash
refactor(auth): simplify token validation
refactor(users): extract reusable validation logic
refactor(components): extract shared button component
perf(api): optimize database queries
```

### Styling and UI

```bash
style(hero): improve section spacing
style(button): update hover interactions
style(header): improve mobile responsiveness
```

### Documentation and Maintenance

```bash
docs: update installation instructions
docs(api): document authentication endpoints
chore: update dependencies
chore: configure eslint
test(contacts): add contact creation tests
```

## 4. Good vs Bad Commit Messages

| Avoid            | Prefer                                  |
| ---------------- | --------------------------------------- |
| `updated code`   | `refactor(auth): simplify login logic`  |
| `fixed bug`      | `fix(form): prevent invalid submission` |
| `changes`        | `feat(dashboard): add analytics cards`  |
| `final commit`   | `fix(ui): resolve mobile layout issue`  |
| `new update`     | `feat(users): add profile editing`      |
| `working on api` | `feat(api): add contact endpoints`      |

## 5. Commit Message Rules

1. Use lowercase for type, scope, and description.
2. Start descriptions with an imperative verb: add, fix, update, remove, improve.
3. Keep the subject line concise (ideally under 72 characters).
4. Do not add a period at the end.
5. Use scope when it provides useful context.
6. Avoid combining unrelated changes in one commit.
7. Explain why a change was made in the body when necessary.

## 6. Multi-line Commit Messages

For larger changes, use:

```bash
feat(contacts): implement contact management

- Add contact creation and editing
- Implement contact status management
- Integrate contact APIs
- Handle validation errors
```

## 7. Breaking Changes

When a commit introduces a breaking change, use `!`:

```bash
feat(api)!: restructure authentication endpoints
```

Or add a footer:

```text
feat(api): restructure authentication endpoints

BREAKING CHANGE: Replace the existing authentication routes
with a new versioned API structure.
```

## 8. Quick Decision Guide

- Adding something new? → `feat`
- Fixing something broken? → `fix`
- Improving internal code? → `refactor`
- Changing visual appearance or formatting? → `style`
- Updating documentation? → `docs`
- Writing or updating tests? → `test`
- Updating dependencies or project configuration? → `chore`
- Improving speed or resource usage? → `perf`
- Changing build configuration? → `build`
- Updating automated workflows? → `ci`

## 9. Before Every Commit

Ask yourself:

- Does the commit describe the actual changes?
- Is the correct type being used?
- Is the message concise and clear?
- Are unrelated changes separated?

---

**Golden Rule:**

A good commit message should explain what changed without requiring someone to inspect the entire code diff.

**Recommended default format:**

```bash
git commit -m "type(scope): short description"
```
