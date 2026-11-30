# スキル比較の実行記録

`japanese-prose`、その前身の `japanese-writing`、スキルなしの3条件に同じ執筆課題を解かせ、出力を比べる。1回の試行なので、スキルの効果を推定するデータではなく、出力の差分を残す記録として扱う。

ケース別の回帰評価（`../cases.json`）とは別で、こちらは同じ課題に対する条件間の比較を扱う。判定には `../lint.py` を使う。

## 条件

| 条件 | 追加で渡した指示 | 参照したスキル |
| --- | --- | --- |
| `baseline` | スキルもスタイルガイドも使わず、自分の判断だけで書く | なし |
| `japanese-writing` | skill ツールで `japanese-writing` を読む | `~/.agents/skills/japanese-writing`（v1.3.2） |
| `japanese-prose` | `skills/japanese-prose/SKILL.md` を読み、参照ファイルも読む | このリポジトリの `skills/japanese-prose`（v1.0.0） |

`japanese-prose` はこの環境でスキルとして登録されていなかったため、パスを渡して読ませた。`japanese-writing` は skill ツール経由である。起動経路が揃っていない点は、結果を読むときに考慮する。

## 課題

全条件に共通で渡したプロンプト。成果物は本文のみとし、前置き・作業報告は書かせていない。

```text
社内エンジニア向けの技術ブログ記事の一節を書いてください。
テーマは「AIコーディングエージェントに任せるタスクと、自分で書くタスクの線引き」です。
条件:
- 600〜800字
- 見出しを1つ付ける
- 判断基準を具体的に示す(抽象論だけで終わらせない)
- 読者は経験3〜5年程度のWebエンジニア
```

条件ごとの追加指示は `cases.json` の `conditions` にある。本文を返させる指示（前置き・作業報告を書かない）は全条件で同じ。

## 実行

2026-11-30 と 2026-12-01 に、サブエージェントを条件ごとに1本ずつ、同じセッションの既定モデルで並列に走らせた。出力は保存したまま手を入れていない。

```text
evals/japanese-prose/runs/
├── cases.json                  # 課題、機械判定の checks、rubric、条件ごとの追加指示
├── README.md                   # このファイル
├── 2026-11-30/
│   ├── baseline/delegation-criteria.md
│   ├── japanese-writing/delegation-criteria.md
│   ├── japanese-prose/delegation-criteria.md
│   └── results.md              # 3本の比較
└── 2026-12-01/
    ├── baseline/delegation-criteria.md
    ├── japanese-writing/delegation-criteria.md
    ├── japanese-prose/delegation-criteria.md
    └── results.md              # 3本の比較
```

## 判定

機械判定は `../lint.py` を `--cases` 付きで使う。共通ルール（AI構文、定型の書き出し・結び、指示のメタ露出、類似文）と `checks` を見る。

```bash
for d in baseline japanese-writing japanese-prose; do
  python3 evals/japanese-prose/lint.py "evals/japanese-prose/runs/2026-12-01/$d" \
    --cases evals/japanese-prose/runs/cases.json
done
```

2026-12-01 の実行では `japanese-prose` だけが指摘なしで、他2条件は `require "ファイル"` を満たさなかった。詳細は各回の `results.md` にある。

差の多くは、箇条書きの詰め込み、見出し直下の重複、末尾での主張の再掲といった、正規表現では拾いにくい水準で出ている。判定は `rubric` の目視が主になる。

文字数の下限（600字）は lint が見ない。字数は `rubric` で確認する。

## 限界

- 各条件1本の試行で、出力のばらつきとスキル由来の差を切り分けていない。
- `japanese-prose` はパスを渡して読ませ、`japanese-writing` は skill ツールで起動した。参照ファイルを読む点は同じだが、起動経路が違う。
- 条件ごとの追加指示の文面が完全には揃っていない（パス指定の有無、スキル名の指定方法）。
- 被験モデルはセッションの既定モデルで、条件間で同一であることは記録していない。
