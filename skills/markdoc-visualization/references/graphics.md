# Graphics version 1

`{% graphics version="1" %}`, `alt`, and one `json` fence. Use this when no `visual` type can express the spatial arrangement. A semantic relationship stays on `visual`.

The object has `viewBox` as `[minX, minY, width, height]` with a positive width and height, and `elements`. Optional `title` and `caption`.

Prefer `row`, `column`, `grid`, and `stack` over hand-placed coordinates. Use local coordinates when automatic placement cannot express the figure. Ids are unique in the scene. An arrow `from` or `to` is an existing id or a numeric point. A path is an array of numeric commands `M`, `L`, `Q`, `C`, and `Z`, and it starts with `M`. There is no raw SVG path string.

| type | Fields that define it |
| --- | --- |
| `rect` | `x`, `y`, `width`, `height`, optional `radius` |
| `circle` | `cx`, `cy`, `r` |
| `line` | `x1`, `y1`, `x2`, `y2` |
| `arrow` | `from`, `to`, optional `label`, optional `route` `straight`, `orthogonal`, or `curve` |
| `path` | `commands` |
| `text` | `x`, `y`, `text`, optional `align`, `size` (`xs`, `sm`, `md`, `lg`), `weight`, `maxWidth` |
| `group` | optional `x`, `y`, `children` |
| `axis` | `x`, `y`, `length`, `orientation`, `domain`, optional `ticks`, `unit` |
| `row`, `column`, `grid`, `stack` | `children`. `grid` also has `columns`. Optional `gap`, `padding`, `align` |

`tone` is only `neutral`, `primary`, `accent`, `success`, `warning`, `danger`, or `muted`. Opacity is from 0 to 1.

Limits: 200 nodes, depth 8, 500 path commands in the scene, 240 characters of text, coordinates within ±100000, 64 KiB of JSON.

Do not emit raw SVG, HTML, `foreignObject`, script, style, event attributes, external images, `href`, `url()`, arbitrary CSS, or animation code. Do not invent a number or a relationship in order to have something to draw. Check that labels stay inside the view and do not cover one another.
