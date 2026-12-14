# Process version 1

`{% process version="1" %}`, `alt`, and one `json` fence. Use this for one business process with participants, lanes, activities, and named connections. A general dependency or cycle stays on `visual`. Do not split the same model across extra tags.

The fence is a document. The required key is `model`. Optional keys are `metrics`, `traces`, `comparison`, and `view`. Unknown keys are rejected.

## Model

`model` requires `schemaVersion` `1`, `identity`, `title`, `basis`, `scope`, `rootGraphId`, and the arrays `participants`, `lanes`, `graphs`, `nodes`, `edges`, `dataObjects`, `touchpoints`, `rules`, and `evidence`. Empty arrays are valid. Ids are opaque ASCII of at most 64 characters, unique within their collection, and stable across revisions of the same element. Do not derive an id from a display label. Array order is only a tie-break for display. Execution order is the edges.

`identity` is `{ namespace, id, revision }`. `basis` is `observed`, `inferred`, `declared`, `illustrative`, or `proposed`. `scope.description` says what the model covers. `graphs[]` have `id`, `label`, and `completeness` `partial` or `declared-complete`.

A participant `kind` is `organization`, `team`, `role`, `person`, `system`, `external`, or `unknown`. A lane has `participantId`. A node belongs to one `graphId` and one `laneId`.

| Node `kind` | Extra required fields |
| --- | --- |
| `task` | `execution` (`human`, `system`, `ai`, `collaboration`, `unknown`) and `purpose` (`work`, `decision`, `verification`, `wait`) |
| `event` | `phase` (`start`, `end`, `intermediate`, `boundary`) and `trigger` (`none`, `message`, `timer`, `error`, `signal`, `unknown`) |
| `gateway` | `gateway` (`xor`, `and`, `or`, `event`, `unknown`) and `direction` (`split` or `join`) |
| `subprocess` | `childGraphId` and `execution` |
| `unknown` | none beyond the common fields |

A boundary event sets `attachedTo` and `interrupting`, and it has no incoming sequence edge. A start event has no incoming edge. An end event has no outgoing edge.

An edge has `id`, `label`, `graphId`, `from`, `to`, and `kind`. `sequence` is control flow inside one participant. `message` crosses participants and does not mean the sender finished or that the receiver waited. A condition is prose. The document does not evaluate it. A collaboration still has one responsible lane. Other parties are other tasks or messages. If the responsible party is unknown, use an unknown lane. Do not invent a step or an order to fill a gap.

`declared-complete` requires a start and an end for each participant on each graph, and gateways whose counts and pairs match the declared kind. `partial` may warn and still render. A broken reference, a duplicate id, or a value of the wrong type fails the tag. The reader then sees `alt`.

A data touchpoint is not an edge. `create`, `read`, `update`, and `delete` require `dataId`. `none` forbids `dataId` and cannot share its node with another operation. Absence of a touchpoint means unknown, not `none`.

## Evidence and metrics

An evidence `source` is `{ namespace, id, revision }`. It is not a file path and not a URL the renderer fetches. `summary` is safe to show. Private records stay in the host. `kind` is `observation`, `inference`, `testimony`, `external`, or `assumption`. `status` is `supported`, `contradicted`, `untested`, `unavailable`, or `stale`. Confidence on an annotation is separate from that status. Do not raise a contradicted or stale item to high confidence. Show conflicting evidence together. A missing evidence id is an error.

A metric observation names its `unit`, `basis` (`observed`, `estimated`, `illustrative`, or `scenario`), `statistic`, `scope`, and evidence ids. A missing value is `null` plus `unknownReason`, never `0`. A what-if result is another metric set with `basis` `scenario`, appended to `metrics`. The host computes it. This tag does not embed an executable program.

Do not copy a private record, a customer identifier, or an internal path into the document.
