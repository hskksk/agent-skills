#!/usr/bin/env python3
"""japanese-prose の機械判定。

使い方:
  python3 lint.py <outputs_dir> [--cases cases.json] [--expect-fail]

<outputs_dir>/<case_id>.md を読み、cases.json の checks と共通ルールで判定する。
--expect-fail は、わざと悪くした出力（fixtures/bad）が「失敗として検出される」ことを確かめる。
"""
import argparse, json, re, sys
from pathlib import Path

# 共通ルール: (名前, 正規表現)。raise の場合は失敗、warn は警告。
AI_PHRASES = r"(と考えられます|と考えられる|と言えるだろう|と言えるでしょう|に他なりません|に他ならない|について見ていきましょう|を見ていきましょう|解説していきます|ご紹介します)"
CLOSING = r"(ご不明点|お気軽に|いかがでしたでしょうか|いかがでしたか|お知らせください|お申し付けください)"
OPENING = r"^\s*(良い質問|いい質問|素晴らしい|ご質問ありがとう|ご質問の|それでは|では、|まず、)"
META_INSTRUCTION = r"((は|を)(扱わない|扱いません|触れない|触れません|省略(する|します|した|しました)|割愛|対象外とする)|スコープ外|ご指摘|ご要望の通り|修正(した|しました)|以前は)"
NEG_THEN_POS = r"(単なる|ただの)[^。]{1,20}(ではなく|でなく)"

def strip_markup(text):
    text = re.sub(r"```.*?```", "", text, flags=re.S)
    text = re.sub(r"^\|.*\|$", "", text, flags=re.M)
    return text

def sentences(text):
    t = strip_markup(text)
    t = re.sub(r"^[#>\-\*\d\.\s]+", "", t, flags=re.M)
    parts = re.split(r"[。！？!?\n]", t)
    return [p.strip() for p in parts if len(p.strip()) >= 4]

def bigrams(s):
    s = re.sub(r"[\s、，,・「」（）()]", "", s)
    return {s[i:i+2] for i in range(len(s) - 1)}

def dup_pairs(sents, threshold=0.5, min_len=8):
    out = []
    long = [s for s in sents if len(s) >= min_len]
    for i in range(len(long)):
        for j in range(i + 1, len(long)):
            a, b = bigrams(long[i]), bigrams(long[j])
            if not a or not b:
                continue
            jac = len(a & b) / len(a | b)
            if jac >= threshold:
                out.append((round(jac, 2), long[i], long[j]))
    return out

def check(case, text):
    fails, warns = [], []
    c = case.get("checks", {})
    body = text.strip()
    for pat in c.get("forbid", []):
        m = re.search(pat, body)
        if m:
            fails.append(f"forbid 「{pat}」 に一致: …{body[max(0,m.start()-8):m.end()+8]}…")
    for pat in c.get("require", []):
        if not re.search(pat, body):
            fails.append(f"require 「{pat}」 がない")
    if "max_chars" in c and len(body) > c["max_chars"]:
        fails.append(f"{len(body)}字 > 上限{c['max_chars']}字")
    if "max_sentence_chars" in c:
        for sent in sentences(body):
            if len(sent) > c["max_sentence_chars"]:
                fails.append(f"長い文（{len(sent)}字 > {c['max_sentence_chars']}字）: 「{sent[:30]}…」")
    if "max_sentences" in c:
        n = len(re.findall(r"[。！？]", strip_markup(body)))
        if n > c["max_sentences"]:
            fails.append(f"{n}文 > 上限{c['max_sentences']}文")
    for mc in c.get("max_count", []):
        n = len(re.findall(mc["pattern"], body))
        if n > mc["max"]:
            fails.append(f"「{mc['pattern']}」が{n}回 > 上限{mc['max']}回（同内容の繰り返し）")
    # 共通
    if re.search(AI_PHRASES, body):
        fails.append("AI構文: " + re.search(AI_PHRASES, body).group(0))
    if re.search(CLOSING, body):
        fails.append("定型の結び: " + re.search(CLOSING, body).group(0))
    if re.search(OPENING, body):
        fails.append("定型の書き出し: " + re.search(OPENING, body).group(0).strip())
    if not case.get("allow_meta") and re.search(META_INSTRUCTION, body):
        fails.append("指示のメタ露出: " + re.search(META_INSTRUCTION, body).group(0))
    for jac, a, b in dup_pairs(sentences(body)):
        fails.append(f"類似文（2-gram Jaccard {jac}）: 「{a}」/「{b}」")
    if re.search(NEG_THEN_POS, body):
        warns.append("否定→肯定の対比: " + re.search(NEG_THEN_POS, body).group(0))
    if case.get("reply"):
        if re.search(r"^#{1,6}\s", body, flags=re.M):
            fails.append("応答に見出し")
        if len(re.findall(r"\*\*[^*]+\*\*", body)) > 1:
            fails.append("応答で太字が2箇所以上")
    return fails, warns

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("outputs")
    ap.add_argument("--cases", default=str(Path(__file__).with_name("cases.json")))
    ap.add_argument("--expect-fail", action="store_true")
    args = ap.parse_args()
    cases = json.loads(Path(args.cases).read_text())["cases"]
    bad = 0
    seen = 0
    for case in cases:
        f = Path(args.outputs) / f"{case['id']}.md"
        if not f.exists():
            continue
        seen += 1
        fails, warns = check(case, f.read_text())
        ok = (len(fails) > 0) if args.expect_fail else (len(fails) == 0)
        bad += 0 if ok else 1
        mark = "OK  " if ok else "NG  "
        print(f"{mark}{case['id']:<20}", "; ".join(fails) if fails else "(指摘なし)", ("  [warn] " + "; ".join(warns)) if warns else "")
    if seen == 0:
        print("出力ファイルが1件も見つからない。判定していない。")
        sys.exit(2)
    print(f"\n判定件数: {seen} / 期待と異なる件数: {bad}")
    sys.exit(1 if bad else 0)

if __name__ == "__main__":
    main()
