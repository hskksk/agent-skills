# Snippets

These documents are synthetic. They show the tag shape. They are not measurements.

~~~mdoc
{% visual engine="article-visual" version="2" alt="Use and quality reinforce each other" %}
```json
{
  "type": "cycle",
  "title": "Use prompts the next improvement in quality",
  "nodes": [
    { "id": "use", "label": "Use" },
    { "id": "quality", "label": "Quality" }
  ],
  "edges": [
    { "from": "use", "to": "quality", "polarity": "+" },
    { "from": "quality", "to": "use", "polarity": "+" }
  ]
}
```
{% /visual %}
~~~

~~~mdoc
{% graphics version="1" alt="An arrow connects an input box to an output box" %}
```json
{
  "viewBox": [0, 0, 320, 100],
  "elements": [
    { "type": "rect", "id": "a", "x": 10, "y": 20, "width": 120, "height": 60, "tone": "primary" },
    { "type": "text", "x": 70, "y": 50, "align": "center", "text": "Input" },
    { "type": "rect", "id": "b", "x": 190, "y": 20, "width": 120, "height": 60, "tone": "neutral" },
    { "type": "text", "x": 250, "y": 50, "align": "center", "text": "Output" },
    { "type": "arrow", "from": "a", "to": "b" }
  ]
}
```
{% /graphics %}
~~~

~~~mdoc
{% model version="1" alt="Revenue is price times quantity under a stated assumption" %}
```json
{
  "title": "Price and quantity",
  "caption": "An assumption for explanation. Not a market measurement.",
  "parameters": [
    { "id": "price", "label": "Unit price", "default": 10, "min": 1, "max": 20, "step": 1 },
    { "id": "quantity", "label": "Quantity", "default": 100, "min": 0, "max": 200, "step": 10 }
  ],
  "computed": { "revenue": "price * quantity" },
  "outputs": [
    { "type": "metric", "label": "Revenue", "value": "revenue", "format": { "decimals": 0 } }
  ]
}
```
{% /model %}
~~~

A `process` document is larger. Follow `references/process.md` for every required field. Do not shorten it by dropping a required array.
