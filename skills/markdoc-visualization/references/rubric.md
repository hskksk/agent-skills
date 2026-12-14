# Review

Score each row from 0 to 2. 0 means the figure fails that row. 1 means it needs a revision. 2 means it is sufficient. A critical failure blocks publication even when the other rows score 2. If a row was not checked in a real preview, record it as unchecked. Do not score it as 2.

| Row | A score of 2 |
| --- | --- |
| Fidelity | Direction and relationships match the prose |
| Data | Source or assumption, unit, and missing values are explicit |
| Form | The smallest form that adds understanding. See `references/choose-form.md` |
| Legibility | Reading order, labels, and overlap work in the language of the prose |
| Access | `alt` carries the point. Meaning does not depend on color alone. The figure is usable at 320px and with a keyboard when it has controls |
| Contract | The version is one this skill defines. No unknown field, no external resource |
| Model | Initial values match a hand calculation. Endpoints and reset behave. Unavailable results stay unavailable. Skip this row when there is no model |

Critical failures:

- A fact, score, or cause the prose does not support
- A misleading axis, a missing value drawn as zero, or an illustrative series presented as a measurement
- A payload the version does not allow, including script, raw SVG, HTML, or an external URL
- A model result that is undefined and displayed as zero

Check light and dark, and the figure at 320px, on the actual preview. JSON that looks right is not that check. The caller names the preview command.
