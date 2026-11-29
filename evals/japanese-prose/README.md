# japanese-prose の評価

`cases.json` の各ケースを、スキルあり・なしの2条件で被験モデルに解かせ、出力を `<case_id>.md` として保存する。`lint.py` が機械判定できる部分を判定し、残りは `rubric` に沿って人か別モデルが読む。

```bash
python3 evals/japanese-prose/lint.py outputs/with-skill     # 指摘がないことを期待
python3 evals/japanese-prose/lint.py outputs/baseline       # 比較用
python3 evals/japanese-prose/lint.py fixtures/bad --expect-fail   # 検出器の確認（全件検出を期待）
```

- `fixtures/bad` は、課題の型（指示のメタ露出、言い換えの繰り返し、直訳調、定型の応答）を再現するために手で書いた出力で、モデルの出力ではない。lint が悪い出力を見逃さないことの確認に使う。
- `lint.py` は文字列と2-gramの類似度で判定する。英語構文の直訳で主張がぼやけているかどうかは判定できないので、`en-*` ケースは `rubric` の目視が主になる。
- `outputs/with-skill` は、スキルを読んだ状態の Claude が手元で書いた出力で、独立した被験条件ではない。スキルなしの出力は含めていない。
