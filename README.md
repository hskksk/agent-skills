# agent-skills

AI エージェント向けスキルのカタログ。 [Agent Skills](https://agentskills.io/specification) の `SKILL.md` を `skills/` に置き、[skills.sh](https://skills.sh) と Claude Code のマーケットプレイスからインストールできるようにしてある。スキルの実体は `skills/<name>/` の一つで、配信先ごとに複製しない。

<a href="https://skills.sh/hskksk/agent-skills"><img alt="skills.sh" src="https://skills.sh/b/hskksk/agent-skills?style=for-the-badge" height="28"></a>

## インストール

```bash
npx skills add hskksk/agent-skills
```

一つのスキルだけ入れる場合:

```bash
npx skills add hskksk/agent-skills --skill japanese-prose
```

Claude Code では、同じディレクトリをプラグインとして入れる。マーケットプレイス名は `hskksk-skills` である。

```text
/plugin marketplace add hskksk/agent-skills
/plugin install japanese-prose@hskksk-skills
```

## 入っているスキル

`japanese-prose` 以外のスキル本文は英語である。`description` は各 `SKILL.md` のまま載せる。

| スキル | 説明（`SKILL.md` の `description`） |
| --- | --- |
| `argument-skeleton` | Draw a report's reasoning as a tagged diagram between the opening and the first section, and return that diagram plus one caption naming a chain, parallel supports, or a contrast. Use when two or more claims must be related, including branches that were ruled out. Do not use it for a single claim, a comparison table, or a landscape that is not an argument. |
| `how-to-survey` | Define the survey question and scope, build a search plan, and systematically collect evidence and sources while judging sources on the web. Use when conducting a systematic web-based survey of a topic. |
| `japanese-prose` | 日本語での回答、説明、技術文書、レポート、議事録、翻訳、推敲に使用する。読み手の理解を中心に、情報の選択・補完、論理構造、説明順序、日本語表現を最適化し、自然で明瞭かつ理解しやすい日本語を生成する。簡潔さや形式的な正しさだけでなく、情報の過不足、説明の連続性、読み手の認知負荷まで考慮する。Use for any Japanese output. |
| `survey-report` | Route a research request to Phase 1 (exploratory) or Phase 2 (verification and structuring), choose front, middle, or rear weighting and a reader level, and write the report. Deliver a map plus three questions, or a conclusion tied to its evidence. Use when routing research requests and writing landscape or decision-oriented survey reports. |
| `narrative-report` | Use a business-narrative frame to shape a report in any field so that facts and changes carry context, meaning, a future to aim for, and the roles of the people involved. Use when a report in any field needs to explain why a change matters, what it means, and what future or choices it points toward—not merely prose or fictional storytelling. |
| `skill-orchestration` | Decide how a caller and a callable skill are written when several skills are combined into one job. The boundary is the skill name and the other skill's procedure only; do not point at another skill's files. Use when writing or reviewing a skill that calls other skills, or a skill that other skills should be able to call. |
| `pr-steward` | After a PR is opened, delegate watching and small fixes to a cheaper subagent. Autonomously handle lint, format, and clear CI fixes, and escalate design judgment or scope-expanding comments to the parent as a structured handoff. Use when a parent agent has opened a PR and should delegate babysitting without burning the main context on trivial follow-ups. |
| `duckdb-sql` | Write analytical DuckDB SQL. Choose Friendly SQL, nested types, direct file queries, PIVOT, and macros. Use when writing or reviewing analytical DuckDB SQL. |
| `d2-diagram` | Write a D2 diagram with elk, a d2-legend, fully qualified keys, a markdown title, and ${} substitution. Use when writing or fixing a D2 diagram. |
| `markdoc` | Write Markdoc with its tags, attributes, annotations, variables, functions, conditionals, and partials, and return that source. Use when writing or revising a Markdoc document. Do not use it for a host's custom tag set, a validation command, or the output language. |
| `markdoc-visualization` | Write Markdoc visual, graphics, model, and process tags as versioned JSON inside a standalone tag, and return that tag. Use when a document needs a semantic figure, a custom diagram, an interactive quantitative model, or a business-process document. Do not use it for core Markdoc, a D2 diagram, a section sidecar, or the host's validation command. |

## スキルの置き方

skills.sh の CLI は、リポジトリの `skills/<name>/SKILL.md` を探す。`name` はディレクトリ名と一致させ、小文字・数字・ハイフンだけにする。

```text
.claude-plugin/
  marketplace.json
skills.sh.json
skills/
  japanese-prose/
    SKILL.md
    references/
      reader.md
      information.md
      structure.md
      sentence.md
      explanation.md
      style.md
      genres.md
      from-english.md
      revision.md
    examples/
      before-after.md
      failure-cases.md
    eval/
      benchmark.md
      rubric.md
```

長い規則は `references/` に分ける。改善例と失敗例は `examples/`、スキル自体の評価基準は `eval/` に置く。`SKILL.md` には、いつそのファイルを読むかを書く。

`skills.sh.json` は skills.sh のリポジトリページでのグループ表示を決める。インストール内容は変わらない。新しいスキルは `groupings` に追加する。グループのタイトルは、Claude Code マーケットプレイスの `category` になる。

`.claude-plugin/marketplace.json` は、各スキルを `source: ./skills/<name>` のプラグインとして並べたカタログである。中身は `SKILL.md` と `skills.sh.json` から生成する。スキルを追加したとき、および `description`、`license`、`metadata.author`、グループ分けを変えたときは、次を実行する。

```bash
node scripts/sync-claude-marketplace.mjs
```

手順の詳細は [AGENTS.md](AGENTS.md)。

## CI とリリース

`main` への pull request では、フロントマター、ディレクトリ名、参照ファイル、`skills.sh.json`、`.claude-plugin/marketplace.json` を検証する（Agent Skills Discovery workflow）。

Issue や PR のコメント・本文で `/oc` や `/opencode` を書くと OpenCode workflow（`hskksk/gh-actions` の reusable workflow）が動く。調査用の `/oci`・`/oca` なども同様。リポジトリの **Secrets** に `OPENCODE_API_KEY`（Zen / `opencode/*`）と、必要なら `OPENCODE_GO_API_KEY`（`opencode-go/*`）を登録する。追加でトリガーできる GitHub ログインは **Variables** の `OPENCODE_TRIGGER_ALLOWLIST`（カンマ区切り）で指定する。

`main` への push では [semantic-release](https://github.com/semantic-release/semantic-release) が [Conventional Commits](https://www.conventionalcommits.org/) から **リポジトリの semver**（`v1.2.3` タグ）と GitHub Release を作る。npm パッケージは公開しない。

リリース時の流れ:

1. 前回タグ以降に変更のあった `skills/<name>/` の `SKILL.md` だけ、`metadata.version` をその semver に更新する
2. ワークツリーから discovery index（`dist/`）をビルドし、Release アセットに添付する
3. `CHANGELOG.md` と更新した `SKILL.md` を `[skip ci]` でコミットする

各スキルの版は `SKILL.md` の `metadata.version`（skills.sh 向け）で管理する。リポジトリに `package.json` の version は持たない。

コミットと PR タイトルは [Conventional Commits](https://www.conventionalcommits.org/)（英語・命令形）。squash マージでは PR タイトルがそのままリリース履歴になる。詳細と型ごとの semver は [AGENTS.md](AGENTS.md)。PR タイトルは CI（Conventional Commits workflow）で検証する。

成果物は [Agent Skills discovery 0.2.0](https://schemas.agentskills.io/discovery/0.2.0/schema.json) の `index.json` と、スキルごとのファイルである。単一の `SKILL.md` だけなら `skill-md`、参照ファイルがあるスキルは `tar.gz` になる。URL はリリースのダウンロード先を指す。

```bash
npm ci --ignore-scripts
node scripts/build-discovery-index.mjs https://example.com/skills
```

`dist/index.json` が生成される。生成物はコミットしない。

skills.sh のリーダーボードへの掲載は、このリリースとは別に、`npx skills add` の匿名テレメトリで集計される。リポジトリを push しただけでは掲載されない。

## ライセンス

MIT
