# Semantic visual

`{% visual engine="article-visual" version="1" %}` or `version="2"`, plus `alt`, plus one `json` fence. Version 2 accepts every version 1 payload and adds six types. A version 1 tag cannot carry a version 2 type. Do not guess a version the tag did not name.

`title` is at most 160 characters. `caption` is optional and at most 240 characters. Unknown keys are rejected. Do not set coordinates, raw colors, CSS, or URLs. At most two items may set `emphasis`. An optional `icon` is one of `person`, `document`, `database`, `shield`, `timer`, `workspace`, `service`, `network`, `chart`.

## Version 1

| type | Shape | Limits |
| --- | --- | --- |
| `cards` | `items[]` of label, optional detail, icon, emphasis | 2–6 items |
| `sequence` | `mode` is `steps`, `timeline`, or `funnel`; `items[]` | 3–7 items |
| `interaction` | `actors[]` with unique ids; `steps[]` of `from`, `to`, `label` | 2–4 actors, 2–8 steps |
| `comparison` | exactly two `sides` with labels; `rows[]` of `axis` and two `cells` | 2–5 rows |
| `pros_cons` | exactly two `sides`, each with `items[]` | 2–5 items per side |
| `hierarchy` | `root` with label and optional `children` | at most 12 nodes |
| `flow` | `nodes[]` with unique ids; `edges[]` of `from`, `to`, optional label | 3–9 nodes, 2–12 edges. A directed acyclic graph. A cycle is version 2 `cycle` |
| `matrix` | `xAxis` and `yAxis` each have `low` and `high`; `items[]` with `quadrant` `low-low`, `low-high`, `high-low`, or `high-high` | 1–8 items |
| `chart` | `variant` is `bar`, `line`, or `donut`; optional `unit`; `values[]` of `label` and a finite `value` | 2–8 values |

`comparison` puts the shared axis on the row, not on the side. `pros_cons` item labels name the criterion, not a feature name copied from a heading.

## Version 2

These types are only valid at version 2. Shared fields are `title` and optional `caption`.

| type | Required shape |
| --- | --- |
| `cycle` | `nodes` (2–40) with unique `id` and `label`. `edges` (1–80) of `from`, `to`, optional `label`, optional `polarity` `+`, `-`, or `unknown`. Endpoints must exist |
| `distribution` | `axisLabel`, `basis` `illustrative`, `observed`, or `modeled`, `series` (1–6). Each series has `points` (2–300) of `value` and `density`. Density is non-negative. Values strictly increase. One shared axis |
| `bottleneck` | `unit`, `stages` (1–20) with unique `id`, `label`, `capacity` ≥ 0, `required` > 0 |
| `layers` | `layers` (1–12) in stack order. Each has `label` and `items`. Color does not encode rank |
| `heatmap` | `rows` (1–40), `columns` (1–20), `cells`, and `scale`. Numeric scale has `min` and `max` with max greater than min. Ordinal scale has 2–10 unique `values`. A missing cell is `null`, never `0`. Cell ids must exist. One cell per row and column |
| `decomposition` | `mode` `structure` or `quantitative`, `total`, `parts` (1–12). Structure mode has no numbers. Quantitative mode uses non-negative numbers, and each parent's children sum to the parent. Parts sum to `total`. A remainder is an explicit part |

Do not draw a causal arrow for an association. Do not present an illustrative distribution as a count of people.
