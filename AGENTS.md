# AGENTS.md

Catalog of [Agent Skills](https://agentskills.io/specification) under `skills/`, installable via [skills.sh](https://skills.sh) and the Claude Code marketplace (`.claude-plugin/marketplace.json`). Discovery artifacts are built in CI; releases are automated on `main` (see [README.md](README.md)).

Skill prose and references are English, except skills about Japanese (`japanese-prose`). **Commit messages, PR titles, PR bodies, CI workflow text, and other repo automation must use English** and [Conventional Commits](https://www.conventionalcommits.org/) so [semantic-release](https://semantic-release.gitbook.io/) can semver the catalog.

## Development

```bash
npm ci --ignore-scripts
node scripts/sync-claude-marketplace.mjs --check
node scripts/build-discovery-index.mjs https://example.com/skills
```

Do not commit `dist/`; release workflow attaches it to GitHub Releases.

## Distribution

Each skill lives once, at `skills/<name>/`. [skills.sh](https://skills.sh) installs that `SKILL.md`. The Claude Code marketplace in [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) publishes the same directory: the plugin `source` is `./skills/<name>`, and Claude Code loads the root `SKILL.md` as the skill. Keep the skill directory free of `.claude-plugin/plugin.json`. The marketplace entry is the manifest, and a manifest inside the skill would ship in the skills.sh archive.

The marketplace name is `hskksk-skills`. Claude Code reserves the marketplace name `agent-skills`. Point `source` at the real skill directory. Claude Code skips a marketplace path that is a symlink.

```text
/plugin marketplace add hskksk/agent-skills
/plugin install <skill>@hskksk-skills
```

Plugin entries omit `version`. Claude Code then versions a relative-path plugin from the commit of that directory, so a later commit updates the installed copy. A `version` string pins the cached copy until the string itself changes.

[`scripts/sync-claude-marketplace.mjs`](scripts/sync-claude-marketplace.mjs) writes `marketplace.json` from `skills/*/SKILL.md` and [`skills.sh.json`](skills.sh.json). `description`, `license`, and `metadata.author` come from the skill frontmatter. The `skills.sh.json` group title becomes the plugin `category`. `forceRemoveDeletedPlugins` is set, so a skill removed from this catalog is uninstalled for users of the marketplace.

When you add a skill, change that frontmatter, or change a `skills.sh.json` group:

1. Add `skills/<name>/SKILL.md`, with `name` equal to the directory name.
2. Add `<name>` to one group in `skills.sh.json`.
3. Run `node scripts/sync-claude-marketplace.mjs`.

CI runs `node scripts/sync-claude-marketplace.mjs --check` and fails when the catalog and the skill directories disagree.

## Commits and PR titles

Releases use semantic-release with [@semantic-release/commit-analyzer](https://github.com/semantic-release/commit-analyzer). Config matches [hskksk/gh-actions](https://github.com/hskksk/gh-actions) (see [`.releaserc.json`](.releaserc.json)).

**Merging to `main`:** use **merge commit** or **rebase and merge**, not squash. semantic-release reads each commit on `main`; squash titles hide `feat` / `fix` commits that lived only in the PR body.

Pull requests are checked by the [Conventional Commits](.github/workflows/conventional-commits.yml) workflow: the **PR title** and every authored commit must follow Conventional Commits. GitHub-generated `Merge pull request #... from ...` commits are ignored by the repository's `commitlint.config.mjs`.

### Format

```
<type>[optional scope][optional !]: <description>

[optional body]

[optional footer(s)]
```

Examples:

```
feat: add japanese-prose skill
fix(japanese-prose): align SKILL.md with references
docs: document metadata.version release flow
ci: validate PR titles for conventional commits
chore: bump yaml dependency
```

Rules:

- Use the imperative mood (`add`, not `added` / `adds`).
- Keep the subject line ≤ 72 characters; no trailing period.
- Scope is optional; use a skill id (`japanese-prose`) or area (`ci`, `discovery`, `release`) when it helps.
- Reference issues in the footer when useful: `Fixes #123`.

### Version bump mapping (this repo)

Configured in [`.releaserc.json`](.releaserc.json). Repo tag `v*.*.*` drives GitHub Release and, for changed skills, `metadata.version` in `SKILL.md`.

| Prefix / signal | Release |
| --- | --- |
| `feat:` | **minor** |
| Any other conventional commit (`fix:`, `perf:`, `refactor:`, `docs:`, `chore:`, `ci:`, `test:`, …) | **patch** (catch-all rule) |
| `BREAKING CHANGE:` in footer, or `!` after type/scope (e.g. `feat!:`) | **major** |

Use `feat:` for new skills or user-visible skill behavior changes. Use `fix:` for corrections to skill content or packaging. Non-feature work still triggers at least a patch release here.

### Breaking changes

Prefer an explicit footer:

```
feat!: remove deprecated skill layout

BREAKING CHANGE: skills must live only under skills/<name>/SKILL.md
```

Or the shorthand form: `feat!: remove deprecated skill layout`.

### What to avoid

- Vague subjects: `update`, `fix stuff`, `WIP`.
- PR titles that do not start with a recognized type when the change should ship in the next release.
- Mixing unrelated changes under one `feat:` / `fix:` — split PRs when release notes would be misleading.
- Editing `metadata.version` by hand in `SKILL.md` for release purposes — release bumps it for skills changed since the last tag.
