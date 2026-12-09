# UiCardTestParts

Returned by `ui.card(card)`. Scope the mapping to the supplied card so a
nested card cannot supply its parent’s region. The DOM form accepts live or
parsed server markup.

## API

### Import

```ts
import type { UiCardTestParts } from '@uninterface/testing/playwright'
```

### Declaration

```ts
export interface UiCardTestParts<Part = Locator> {
  header: Part
  body: Part
  footer: Part
  topEnd: Part
}
```

### Type parameters

| Type parameter | Default | Meaning |
| --- | --- | --- |
| `Part` | `Locator` | Representation of a rendered part in the test runner. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `header` | `Part` | Locate the rendered header region, when present. |
| `body` | `Part` | Locate the content region. |
| `footer` | `Part` | Locate the rendered footer region, when present. |
| `topEnd` | `Part` | Locate the surface hosting top-end content, when present. |

## Usage

See [presentation mappings](presentation-parts.md).
