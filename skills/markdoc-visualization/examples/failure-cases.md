# Failure cases

The rule being broken is in the reference named in the first column.

| Failure | Correction | Reference |
| --- | --- | --- |
| A figure that only repeats headings | Draw the relationship, or omit the figure | `references/choose-form.md` |
| A causal arrow on a correlation | Keep the arrow only when the prose supports the cause. Otherwise remove it | `references/choose-form.md` |
| A loop drawn as version 1 `flow` | Use version 2 `cycle`. Do not drop the return edge | `references/visual.md` |
| A missing observation stored as 0 | Use `null` and say what is missing | `references/visual.md` |
| An illustrative distribution presented as a population count | Set `basis` to `illustrative` and say so in `caption` | `references/visual.md` |
| Quantitative parts that do not sum to the total | Add an explicit residual part, or fix the values | `references/visual.md` |
| Coordinates or a raw color on `visual` | Move the spatial drawing to `graphics`, or delete the field | `references/visual.md` |
| A raw SVG path, CSS, or an external image | Use numeric path commands and `tone` only | `references/graphics.md` |
| A model expression written as JavaScript | Use the arithmetic grammar in `references/model.md` | `references/model.md` |
| An undefined model result shown as 0 | Show unavailable and the reason | `references/model.md` |
| A default that is not on the step grid | Move `default` onto `min + n * step` | `references/model.md` |
| A business process forced into `visual` `flow` | Use `process`, or keep `visual` only for a general dependency | `references/process.md` |
| A private record or a fetchable URL inside `process` | Keep an opaque evidence reference. Leave the record in the host | `references/process.md` |
| Two independent claims in one figure | Split them, or keep the one the paragraph is about | `references/choose-form.md` |
