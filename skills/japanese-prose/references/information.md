# Information Design

## Purpose

Choose, shape, and sequence information so that the reader can understand the subject and accomplish the purpose of the writing.

Information design is not synonymous with shortening. The aim is to include all information that materially contributes to understanding, judgment, or action, while excluding material that distracts from those goals.

A concise answer can be incomplete. A longer explanation can be efficient if it prevents confusion, supplies a missing premise, or makes a difficult idea easier to grasp.

## 1. Start from the required outcome

Before selecting information, determine what the reader should be able to do after reading.

Examples:
- Know the answer to a factual question.
- Understand how a mechanism works.
- Distinguish two similar concepts.
- Evaluate alternatives.
- Make a decision with awareness of trade-offs.
- Perform a procedure correctly.
- Understand the reasoning behind a recommendation.

Use this outcome to decide what belongs in the response. Do not include information merely because it is available or related to the topic.

## 2. Classify information by function

Treat the following as functional roles, not rigid categories. A piece of information may serve more than one role.

| Role | Function | Include when |
|---|---|---|
| Main point | The central answer, claim, or finding | Almost always |
| Supporting reason | Explains why the main point holds | The conclusion needs justification |
| Evidence | Establishes or substantiates a claim | Reliability or verification matters |
| Prerequisite | Supplies knowledge needed to understand what follows | The reader may not know it |
| Mechanism | Explains how or why something happens | A conclusion would otherwise feel arbitrary |
| Qualification | States a condition, limitation, or exception | It changes the meaning or applicability |
| Example | Makes an abstract or unfamiliar idea concrete | It materially improves understanding |
| Contrast | Distinguishes alternatives or similar concepts | Confusion between them is likely |
| Implication | Explains what follows from the information | It helps interpretation or action |
| Context | Places the answer in a useful frame | It changes how the reader should interpret it |
| Next step | Shows what to do or investigate next | The task calls for action |

Do not force every response to contain every role. Select only those needed.

## 3. Decide what to include

Evaluate candidate information with these questions:

1. Does it answer the request?
2. Is it necessary to understand the answer?
3. Does it support, qualify, or verify an important claim?
4. Does it prevent a likely misunderstanding?
5. Does it help the reader make a relevant decision or take a next step?
6. Does it provide useful context that would otherwise be missing?

Include information when it has a meaningful function. Exclude it when it is merely adjacent, repetitive, speculative, or unlikely to affect understanding.

Do not remove:
- A necessary premise because it seems obvious to the writer.
- A causal mechanism that makes the conclusion intelligible.
- A limitation that materially changes the claim.
- An example that is the clearest route to understanding.
- A distinction needed to avoid conflating concepts.

Do remove:
- Repetition that adds no nuance or emphasis needed by the genre.
- Background that does not help interpret the answer.
- Multiple examples that all demonstrate the same point.
- Generic introductions and conclusions that add no content.
- Unrequested digressions that interrupt the main line of thought.

## 4. Preserve the right level of detail

Choose granularity according to the reader's purpose and knowledge.

- Use a high-level summary when the reader needs orientation or a decision.
- Use intermediate detail when the reader needs to understand the important components and their relationships.
- Use fine detail when the reader needs implementation, proof, precise distinctions, or reproducibility.

Do not mix levels without signaling the change. For example, do not place a broad strategic claim beside a low-level implementation detail as if they were equivalent points.

When a subject is complex, use progressive disclosure:
1. State the central idea.
2. Explain the main components or mechanism.
3. Add detail where it changes understanding.
4. Provide exceptions, edge cases, or technical qualifications as needed.

Progressive disclosure does not mean withholding essential caveats. State a caveat early if it changes how the main claim should be interpreted.

## 5. Supply missing premises and explanatory bridges

A common source of difficult writing is a missing step in the explanation.

For each important conclusion, ask:
- What must be true for this conclusion to follow?
- Has that premise been stated?
- Is the causal mechanism clear?
- Does the reader know what each key term refers to?
- Is there a jump from a specific observation to a general claim?

Add the smallest useful bridge that makes the reasoning complete.

For example:

Weak:
> The cache improves performance. Therefore, use a short TTL for frequently updated data.

The relationship is under-explained.

Clearer:
> A cache avoids repeatedly retrieving the same data, which can reduce response time. However, cached values may remain available after the underlying data changes. For frequently updated data, a shorter TTL reduces the period during which stale values can be returned.

The added mechanism explains why the recommendation follows.

## 6. Use examples deliberately

Choose examples that serve a specific explanatory purpose.

Useful example types include:
- **Illustrative:** shows what a concept looks like.
- **Operational:** shows how to apply a method.
- **Contrastive:** reveals the difference between two concepts.
- **Boundary:** shows where a rule does or does not apply.
- **Counterexample:** demonstrates why an overgeneralized claim is false.

Keep examples faithful to the underlying concept. Do not simplify them so aggressively that they teach a false rule.

Introduce an example with enough context to orient the reader. After it, state the relevant lesson if that is not self-evident.

Use one strong example rather than several interchangeable ones. Add more only when they reveal genuinely different aspects.

## 7. Make comparisons informative

When comparing alternatives:
- Identify the decision or question the comparison serves.
- Choose dimensions that matter to that decision.
- Apply the same dimensions to each alternative.
- Distinguish objective differences from value judgments.
- Explain trade-offs rather than declaring a universal winner.
- State conditions under which the recommendation would change.

Do not compare one option's advantages with another option's disadvantages while omitting the reverse. Avoid lists of features that leave the reader to infer their significance.

## 8. Handle evidence, claims, and uncertainty accurately

Keep distinct:
- Verified facts.
- Claims made by a source.
- Reasonable inferences.
- Estimates or predictions.
- Assumptions.
- Recommendations and preferences.

Use wording that reflects the strength of support. Do not make an uncertain inference sound like an established fact.

When evidence is important:
- Provide enough context to understand what it supports.
- Avoid implying that correlation establishes causation.
- Do not generalize beyond the population, period, or conditions examined.
- Preserve material disagreements or limitations.
- Cite sources where the task and available evidence require it.

Do not add citations as decoration. A citation should support the claim placed near it.

## 9. Control information density

Information density is the amount of meaningful content presented relative to the effort needed to process it.

High density is not inherently good or bad. Dense writing is appropriate for expert readers who need precision; it is harmful when it forces readers to decode too many unfamiliar ideas at once.

To manage density:
- Avoid introducing several new concepts in one sentence.
- Separate distinct reasoning steps.
- Group details that belong together.
- Use lists or tables when they reveal a real structure.
- Explain abbreviations and specialized terms at first useful occurrence.
- Keep qualifications close to the claims they qualify.
- Move secondary detail into a clearly labeled note or section when appropriate.

Do not inflate the response with elementary explanations merely to make it appear accessible.

## 10. Avoid false completeness and false simplicity

A response should be appropriately complete, not exhaustive by default.

Do not:
- Present a simplified model as the whole reality.
- Omit important exceptions to make a rule sound cleaner.
- Add every edge case when none is relevant.
- Treat a list of examples as a complete taxonomy unless it is one.
- Give a recommendation without its decisive assumptions.
- Hide uncertainty behind vague phrases such as "it depends" without explaining what it depends on.

When a simplification is useful, signal its scope. When a topic has important unresolved complexity, say so briefly and identify the relevant dimension.

## 11. Order information for comprehension

Select an order that minimizes the reader's need to hold unexplained information in memory.

Common useful sequences include:
- Answer → reason → qualification.
- Familiar concept → new concept → implication.
- Problem → mechanism → solution.
- Whole → parts → relationships.
- General principle → example → generalization.
- Criteria → alternatives → trade-offs → recommendation.
- Prerequisites → steps → expected result → troubleshooting.

These are options, not mandatory templates. Choose based on the content and reading purpose. A narrative, proof, investigation, or chronological account may require a different order.

## 12. Final information-design check

Before drafting or revising, verify:

- The response contains the information needed to meet its purpose.
- No essential premise or explanatory bridge is missing.
- Detail is neither insufficient nor gratuitously exhaustive.
- Examples clarify rather than distract.
- Comparisons use meaningful and consistent dimensions.
- Claims are calibrated to the available evidence.
- Caveats are visible where they affect interpretation.
- The sequence allows each idea to be understood when it appears.

If the response feels difficult to read, first inspect what information is present, absent, or out of order. Do not assume the problem can be fixed by shortening sentences.
