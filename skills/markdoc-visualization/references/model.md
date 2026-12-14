# Model version 1

`{% model version="1" %}`, `alt`, and one `json` fence. Use this only when changing a parameter changes the conclusion the prose is examining. A static relationship stays on `visual` or in a table.

The object has `title` (at most 160 characters), `parameters`, `computed`, and `outputs`. Optional `caption`. An illustrative model says so in `caption`, including the assumption and that it is not a measurement or a forecast.

## Parameters and computed values

A parameter has `id`, `label`, `default`, `min`, `max`, and `step`. Optional `unit`, `description`, and `control` (`slider` or `number`; the default control is `slider`). `min` < `max`, `step` > 0, and `default` lies on the step grid between `min` and `max`. At most 16 parameters.

`computed` maps an id to an expression of at most 512 characters. At most 32 computed values. Parameter ids and computed ids are unique. An id is an ASCII identifier of at most 64 characters. It is not a reserved word, a function name, or an object-prototype name.

The dependency graph is a DAG. An unknown name or a cycle is an authoring failure.

Expressions use numbers, names, parentheses, unary `+` and `-`, and the operators `+`, `-`, `*`, `/`, and `^`. `^` is power and is right-associative. Functions are `min`, `max`, `abs`, `sqrt`, `log`, `exp`, `pow`, `round`, `floor`, and `ceil`. This is not JavaScript. There is no property access, assignment, array, object, loop, user-defined function, or I/O.

Division by zero, a negative square root, and any non-finite result are unavailable. Show that state and the reason. Do not replace it with 0. Rounding for display does not change the value used in later expressions.

## Outputs

One to 12 outputs. A numeric field is a variable id or a finite constant. `format` may set `decimals` from 0 to 6, `prefix`, `suffix`, and `percent`.

| type | Fields |
| --- | --- |
| `metric` | `label`, `value`, optional `format` |
| `bar` | `values`, `labels` of the same length, optional `unit`, optional `domain` |
| `stackedBar` | `values`, `labels`, optional `unit`, optional `normalize`. Values are non-negative. A total of 0 is unavailable |
| `table` | `columns`, `rows` of `label` and `values` matching the column count |
| `curve` | `parameter` (one parameter id), `series` (1–6) of `label` and `value`, `samples` from 2 to 200. Optional `domain` stays inside that parameter's range. Optional `unit` |

A curve moves only its named parameter and holds the others at their current values. Do not plot different units on one axis. All curves together use at most 600 samples. An undefined sample breaks the line.

Check the initial values by hand, then the endpoints and reset. A model of probability, income, or elasticity states its assumption in `caption`. Version 1 does not simulate time or draw random samples.
