---
name: markdoc-visualization
description: Write Markdoc visual, graphics, model, and process tags as versioned JSON inside a standalone tag, and return that tag. Use when a document needs a semantic figure, a custom diagram, an interactive quantitative model, or a business-process document. Do not use it for core Markdoc, a D2 diagram, a section sidecar, or the host's validation command.
license: MIT
metadata:
  author: hskksk
  version: 1.13.0
---


# Write a visualization tag

The prose states the claim. The tag helps a reader see one relationship, comparison, cause, or quantitative assumption next to that prose. One tag answers one question. Do not add a fact, number, rank, or causal link that the prose does not already support.

Each tag is a standalone Markdoc block. It has `version`, a non-empty `alt` of at most 240 characters, and exactly one `json` fence. `visual` also requires `engine="article-visual"`. `title` is the takeaway a reader gets from the figure alone. `alt` states that point for a reader who cannot see the figure. Put assumptions, units, and scope in the prose or in `caption`.

This skill is what to write. The package parser accepts or rejects the JSON. This skill does not name a validation command, a preview command, or a path in a host repository.

## When to use

- Add or revise `{% visual %}`, `{% graphics %}`, `{% model %}`, or `{% process %}`
- Choose among those forms for one relationship in a Markdoc document

Do not use it for:

- CommonMark, built-in Markdoc tags, variables, or functions. That is `markdoc`.
- A D2 diagram. That is `d2-diagram`.
- A section sidecar or a map of the whole article.
- The host command that validates or previews the file.

## Procedure

1. Read `references/choose-form.md` and pick one form. If the prose or a Markdown table already answers the question, add no tag.
2. Read only the reference for that form.
3. Write the tag immediately after the paragraph it explains.
4. Read `references/rubric.md` and `examples/failure-cases.md`. Revise until a critical failure is gone.
5. Return the tag. The caller decides where to save the file and how to validate it.

## Reference files

| File | Contents | When to read |
| --- | --- | --- |
| `references/choose-form.md` | Which form answers which question | Before writing |
| `references/visual.md` | `visual` versions 1 and 2 | When writing a semantic figure |
| `references/graphics.md` | `graphics` version 1 | When writing a custom scene |
| `references/model.md` | `model` version 1 | When writing an interactive model |
| `references/process.md` | `process` version 1 | When writing a business process |
| `references/rubric.md` | Review scores and hard failures | After writing |
| `examples/snippets.md` | Synthetic tags | When checking the shape of a tag |
| `examples/failure-cases.md` | Failures and the correction | After writing |
